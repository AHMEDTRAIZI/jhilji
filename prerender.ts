import fs from 'fs';
import path from 'path';
import { createServer } from 'vite';
import { ALL_STATIC_PATHS, ALL_INDEXABLE_ROUTES, SITE_URL, generateSitemapXml } from './routes-data';

async function prerender() {
  console.log('🚀 Starting Pre-rendering for all routes...');
  const root = process.cwd();
  const distDir = path.join(root, 'dist');
  const templatePath = path.join(distDir, 'index.html');

  if (!fs.existsSync(templatePath)) {
    console.error('❌ dist/index.html not found. Run "vite build" first.');
    process.exit(1);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');

  // Create a Vite SSR instance to resolve TypeScript & WebP asset imports cleanly without spinning up an HMR WebSocket server
  const vite = await createServer({
    server: { 
      middlewareMode: true,
      hmr: false,
      ws: false,
    },
    appType: 'custom',
    root,
    logLevel: 'warn',
  });

  const { buildPageHtml } = await vite.ssrLoadModule('/entry-server.tsx');

  for (const url of ALL_STATIC_PATHS) {
    try {
      const html = buildPageHtml(template, url);
      
      let filePath: string;
      if (url === '/') {
        filePath = path.join(distDir, 'index.html');
        fs.writeFileSync(filePath, html, 'utf-8');
      } else if (url === '/404') {
        filePath = path.join(distDir, '404.html');
        fs.writeFileSync(filePath, html, 'utf-8');
        // Also save in 404/index.html
        const routeDir = path.join(distDir, '404');
        fs.mkdirSync(routeDir, { recursive: true });
        fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf-8');
      } else {
        const routeSubPath = url.replace(/^\//, '');
        
        // 1. Write directory index.html (e.g. dist/iptv-test/index.html)
        const routeDir = path.join(distDir, routeSubPath);
        fs.mkdirSync(routeDir, { recursive: true });
        filePath = path.join(routeDir, 'index.html');
        fs.writeFileSync(filePath, html, 'utf-8');

        // 2. Also write flat .html file (e.g. dist/iptv-test.html) so web servers serve clean URLs without 301 trailing slash redirects!
        const flatHtmlPath = path.join(distDir, `${routeSubPath}.html`);
        const flatDir = path.dirname(flatHtmlPath);
        if (!fs.existsSync(flatDir)) {
          fs.mkdirSync(flatDir, { recursive: true });
        }
        fs.writeFileSync(flatHtmlPath, html, 'utf-8');

        // If URL has special characters or umlauts, also write percent-encoded and transliterated folders and files
        const encodedSubPath = encodeURI(routeSubPath);
        if (encodedSubPath !== routeSubPath) {
          const encodedDir = path.join(distDir, encodedSubPath);
          fs.mkdirSync(encodedDir, { recursive: true });
          fs.writeFileSync(path.join(encodedDir, 'index.html'), html, 'utf-8');
          fs.writeFileSync(path.join(distDir, `${encodedSubPath}.html`), html, 'utf-8');
        }

        // Handle specific transliterations (e.g., über -> ueber)
        if (routeSubPath.includes('über') || routeSubPath.includes('ü')) {
          const asciiSubPath = routeSubPath.replace(/ü/g, 'ue').replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ß/g, 'ss');
          const asciiDir = path.join(distDir, asciiSubPath);
          fs.mkdirSync(asciiDir, { recursive: true });
          fs.writeFileSync(path.join(asciiDir, 'index.html'), html, 'utf-8');
          fs.writeFileSync(path.join(distDir, `${asciiSubPath}.html`), html, 'utf-8');
        }
      }

      console.log(`✅ Pre-rendered: ${url} -> ${path.relative(distDir, filePath)} & ${url}.html`);
    } catch (err) {
      console.error(`❌ Failed to pre-render route ${url}:`, err);
    }
  }

  await vite.close();

  // Generate public/sitemap.xml and dist/sitemap.xml
  generateSitemap(distDir, path.join(root, 'public'));

  // Generate robots.txt
  generateRobots(distDir, path.join(root, 'public'));

  // Generate .htaccess to eliminate Hostinger 301 trailing slash redirects
  generateHtaccess(distDir, path.join(root, 'public'));

  // Ensure public/images and public/assets are synced to dist
  syncDir(path.join(root, 'public', 'images'), path.join(distDir, 'images'));
  syncDir(path.join(root, 'public', 'assets'), path.join(distDir, 'assets'));

  console.log('🎉 Pre-rendering completed successfully!');
}

function syncDir(src: string, dest: string) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      syncDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function generateSitemap(distDir: string, publicDir: string) {
  const sitemapXml = generateSitemapXml();

  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  }
  if (fs.existsSync(publicDir)) {
    fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  }
  console.log('🗺️ Generated sitemap.xml with', ALL_INDEXABLE_ROUTES.length, 'routes');
}

function generateRobots(distDir: string, publicDir: string) {
  const robotsTxt = `User-agent: *
Allow: /

User-agent: Googlebot
Allow: /

User-agent: Googlebot-Image
Allow: /

User-agent: Bingbot
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf-8');
  }
  if (fs.existsSync(publicDir)) {
    fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf-8');
  }
  console.log('🤖 Generated robots.txt');
}

function generateHtaccess(distDir: string, publicDir: string) {
  const htaccessContent = `# ==============================================================================
# IPTV Kaufen Deutsch - Apache / LiteSpeed (Hostinger) Configuration
# NO 301 REDIRECTIONS: Serves Clean URLs & Slashed URLs Directly with HTTP 200 OK
# ==============================================================================

# Disable directory browsing and MultiViews
Options -Indexes -MultiViews

<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /

  # CRITICAL: Disable Apache/LiteSpeed automatic directory trailing-slash 301 redirect
  DirectorySlash Off

  # 1. Directly serve existing physical files (.js, .css, .webp, .png, .svg, .ico, sitemap.xml, robots.txt)
  RewriteCond %{REQUEST_FILENAME} -f
  RewriteRule ^ - [L]

  # 2. Explicit direct internal rewrites (HTTP 200 OK - NO 301 REDIRECT) for all core pages
  RewriteRule ^iptv-test/?$ iptv-test.html [L]
  RewriteRule ^preise/?$ preise.html [L]
  RewriteRule ^funktionen/?$ funktionen.html [L]
  RewriteRule ^bewertungen/?$ bewertungen.html [L]
  RewriteRule ^kompatibilitaet/?$ kompatibilitaet.html [L]
  RewriteRule ^faq/?$ faq.html [L]
  RewriteRule ^senderliste/?$ senderliste.html [L]
  RewriteRule ^installation/?$ installation.html [L]
  RewriteRule ^blog/?$ blog.html [L]
  RewriteRule ^ueber-uns/?$ ueber-uns.html [L]
  RewriteRule ^privacy-policy/?$ privacy-policy.html [L]
  RewriteRule ^refund-policy/?$ refund-policy.html [L]
  RewriteRule ^404/?$ 404.html [L]

  # 3. Explicit direct internal rewrites (HTTP 200 OK - NO 301 REDIRECT) for all blog articles
  RewriteRule ^blog/billige-iptv-kaufen/?$ blog/billige-iptv-kaufen.html [L]
  RewriteRule ^blog/iptv-einrichtung-2026/?$ blog/iptv-einrichtung-2026.html [L]
  RewriteRule ^blog/beste-iptv-apps/?$ blog/beste-iptv-apps.html [L]
  RewriteRule ^blog/4k-streaming-voraussetzungen/?$ blog/4k-streaming-voraussetzungen.html [L]
  RewriteRule ^blog/iptv-vorteile-gegenueber-kabel/?$ blog/iptv-vorteile-gegenueber-kabel.html [L]
  RewriteRule ^blog/iptv-firestick-installation/?$ blog/iptv-firestick-installation.html [L]
  RewriteRule ^blog/iptv-smarters-pro-anleitung/?$ blog/iptv-smarters-pro-anleitung.html [L]
  RewriteRule ^blog/iptv-bundesliga-sport-streaming/?$ blog/iptv-bundesliga-sport-streaming.html [L]

  # 4. Common aliases & German transliterations (HTTP 200 OK - NO 301 REDIRECT)
  RewriteRule ^(uber-uns|über-uns|about|about-us)/?$ ueber-uns.html [L]
  RewriteRule ^(test|testzugang|probe|probeabo|gratis-test)/?$ iptv-test.html [L]
  RewriteRule ^(pricing|prices|plans)/?$ preise.html [L]
  RewriteRule ^(channels|channel-list|sender)/?$ senderliste.html [L]
  RewriteRule ^(features)/?$ funktionen.html [L]
  RewriteRule ^(reviews|erfahrungen)/?$ bewertungen.html [L]
  RewriteRule ^(compatibility|kompatibilität)/?$ kompatibilitaet.html [L]
  RewriteRule ^(install|anleitung|einrichtung)/?$ installation.html [L]
  RewriteRule ^(privacy|datenschutz|datenschutzerklaerung)/?$ privacy-policy.html [L]
  RewriteRule ^(refund|widerruf|rueckerstattung)/?$ refund-policy.html [L]
  RewriteRule ^(smarters-pro)/?$ blog/iptv-smarters-pro-anleitung.html [L]
  RewriteRule ^(bundesliga)/?$ blog/iptv-bundesliga-sport-streaming.html [L]

  # 5. Generic clean URL resolver: if {REQUEST}.html exists, serve it (HTTP 200 OK)
  RewriteCond %{DOCUMENT_ROOT}/$1.html -f
  RewriteRule ^(.*[^/])$ $1.html [L]

  # 6. Generic clean URL resolver: if {REQUEST}/index.html exists, serve it (HTTP 200 OK)
  RewriteCond %{DOCUMENT_ROOT}/$1/index.html -f
  RewriteRule ^(.*[^/])$ $1/index.html [L]

  # 7. Slashed URL resolver: if {REQUEST}/index.html exists, serve it (HTTP 200 OK)
  RewriteCond %{DOCUMENT_ROOT}/$1/index.html -f
  RewriteRule ^(.*)/$ $1/index.html [L]

  # 8. Single Page Application (SPA) Fallback to root index.html
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^ index.html [L]
</IfModule>

<IfModule mod_headers.c>
  # Security Headers
  Header always set X-Content-Type-Options "nosniff"
  Header always set X-Frame-Options "SAMEORIGIN"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"

  # Ensure HTML files have immediate revalidation
  <FilesMatch "\\.(html|htm)$">
    Header set Cache-Control "public, max-age=3600, must-revalidate"
  </FilesMatch>

  # Long cache for static assets with content hashes
  <FilesMatch "\\.(js|css|webp|png|jpg|jpeg|svg|woff2|woff|ttf|ico)$">
    Header set Cache-Control "public, max-age=31536000, immutable"
  </FilesMatch>
</IfModule>

# Correct MIME types
<IfModule mod_mime.c>
  AddType application/xml .xml
  AddType text/plain .txt
  AddType image/webp .webp
  AddType image/svg+xml .svg
  AddType font/woff2 .woff2
  AddType application/manifest+json .webmanifest
</IfModule>
`;

  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.join(distDir, '.htaccess'), htaccessContent, 'utf-8');
  }
  if (fs.existsSync(publicDir)) {
    fs.writeFileSync(path.join(publicDir, '.htaccess'), htaccessContent, 'utf-8');
  }
  console.log('🛡️ Generated .htaccess (Hostinger No-301 Trailing Slash Configuration)');
}

prerender().catch(err => {
  console.error('Prerender fatal error:', err);
  process.exit(1);
});
