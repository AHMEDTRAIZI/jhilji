import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { generateSitemapXml } from './routes-data';

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
  const isProd = process.env.NODE_ENV === 'production';
  const root = process.cwd();

  // Trust proxy headers from Google Cloud Run, Cloudflare, and reverse proxies
  app.set('trust proxy', true);

  // 1. Host normalization without any 301 redirects (direct HTTP 200 response)
  app.use((req, res, next) => {
    next();
  });

  // API / Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', environment: isProd ? 'production' : 'development' });
  });

  // Dedicated Static Asset Handlers (Favicons, Logos, Manifest, Sitemap, Robots)
  const serveStaticFile = (filePath: string, contentType: string) => {
    return (req: express.Request, res: express.Response) => {
      const distFile = path.join(root, 'dist', filePath);
      const pubFile = path.join(root, 'public', filePath);
      const target = fs.existsSync(distFile) ? distFile : (fs.existsSync(pubFile) ? pubFile : null);
      if (target) {
        res.setHeader('Content-Type', contentType);
        res.setHeader('Cache-Control', 'public, max-age=86400');
        return res.sendFile(target);
      }
      res.status(404).send('Not found');
    };
  };

  app.get('/sitemap.xml', (req, res) => {
    try {
      const xml = generateSitemapXml();
      res.set({
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600, s-maxage=86400',
      }).send(xml);
    } catch (err) {
      serveStaticFile('sitemap.xml', 'application/xml; charset=utf-8')(req, res);
    }
  });
  app.get('/robots.txt', serveStaticFile('robots.txt', 'text/plain; charset=utf-8'));
  app.get('/favicon.ico', serveStaticFile('favicon.ico', 'image/x-icon'));
  app.get('/favicon.svg', serveStaticFile('favicon.svg', 'image/svg+xml'));
  app.get('/favicon-48x48.png', serveStaticFile('favicon-48x48.png', 'image/png'));
  app.get('/favicon-96x96.png', serveStaticFile('favicon-96x96.png', 'image/png'));
  app.get('/favicon-144x144.png', serveStaticFile('favicon-144x144.png', 'image/png'));
  app.get('/favicon-48x48.webp', serveStaticFile('favicon-48x48.webp', 'image/webp'));
  app.get('/favicon-32x32.png', serveStaticFile('favicon-32x32.png', 'image/png'));
  app.get('/favicon-16x16.png', serveStaticFile('favicon-16x16.png', 'image/png'));
  app.get('/apple-touch-icon.png', serveStaticFile('apple-touch-icon.png', 'image/png'));
  app.get('/icon-192.png', serveStaticFile('icon-192.png', 'image/png'));
  app.get('/icon-512.png', serveStaticFile('icon-512.png', 'image/png'));
  app.get('/logo.png', serveStaticFile('logo.png', 'image/png'));
  app.get('/logo.svg', serveStaticFile('logo.svg', 'image/svg+xml'));
  app.get('/logo.webp', serveStaticFile('logo.webp', 'image/webp'));
  app.get('/site.webmanifest', serveStaticFile('site.webmanifest', 'application/manifest+json; charset=utf-8'));
  app.get('/manifest.json', serveStaticFile('site.webmanifest', 'application/manifest+json; charset=utf-8'));

  if (!isProd) {
    // Development mode with Vite SPA middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
      root,
    });
    app.use(vite.middlewares);
  } else {
    // Production mode
    const distPath = path.join(root, 'dist');

    // Serve static compiled assets from /assets with 1-year cache
    app.use('/assets', express.static(path.join(distPath, 'assets'), { maxAge: '1y', immutable: true }));
    app.use('/images', express.static(path.join(distPath, 'images'), { maxAge: '30d' }));

    // Legacy shortcut / alias mappings
    const LEGACY_ALIASES: Record<string, string> = {
      '/about': '/über-uns',
      '/about-us': '/über-uns',
      '/test': '/iptv-test',
      '/testzugang': '/iptv-test',
      '/probe': '/iptv-test',
      '/gratis-test': '/iptv-test',
      '/probeabo': '/iptv-test',
      '/smarters-pro': '/blog/iptv-smarters-pro-anleitung',
      '/bundesliga': '/blog/iptv-bundesliga-sport-streaming',
      '/pricing': '/preise',
      '/prices': '/preise',
      '/plans': '/preise',
      '/channels': '/senderliste',
      '/channel-list': '/senderliste',
      '/sender': '/senderliste',
      '/features': '/funktionen',
      '/reviews': '/bewertungen',
      '/erfahrungen': '/bewertungen',
      '/compatibility': '/kompatibilitaet',
      '/kompatibilität': '/kompatibilitaet',
      '/install': '/installation',
      '/anleitung': '/installation',
      '/einrichtung': '/installation',
      '/privacy': '/privacy-policy',
      '/datenschutz': '/privacy-policy',
      '/datenschutzerklaerung': '/privacy-policy',
      '/refund': '/refund-policy',
      '/widerruf': '/refund-policy',
      '/rueckerstattung': '/refund-policy',
    };

    // Helper function to find pre-rendered HTML file for any route, path, or encoding
    const findPreRenderedFile = (reqPath: string): string | null => {
      let decodedPath = reqPath;
      try {
        decodedPath = decodeURIComponent(reqPath);
      } catch {
        decodedPath = reqPath;
      }

      const cleanPath = decodedPath.length > 1 ? decodedPath.replace(/\/+$/, '') : decodedPath;
      const subPath = cleanPath.replace(/^\//, '');

      // Root homepage
      if (cleanPath === '' || cleanPath === '/') {
        const homeFile = path.join(distPath, 'index.html');
        if (fs.existsSync(homeFile) && fs.statSync(homeFile).isFile()) return homeFile;
      }

      // Candidate file paths (directory index.html or html file or percent-encoded variants)
      const candidatePaths = [
        path.join(distPath, subPath, 'index.html'),
        path.join(distPath, `${subPath}.html`),
        path.join(distPath, reqPath.replace(/^\//, '').replace(/\/+$/, ''), 'index.html'),
        path.join(distPath, encodeURI(subPath), 'index.html'),
      ];

      // Handle German umlaut transliteration variations (ueber-uns <-> über-uns)
      const transliteratedSubPath = subPath
        .replace(/ue/g, 'ü')
        .replace(/ae/g, 'ä')
        .replace(/oe/g, 'ö')
        .replace(/ss/g, 'ß');
      
      const asciiSubPath = subPath
        .replace(/ü/g, 'ue')
        .replace(/ä/g, 'ae')
        .replace(/ö/g, 'oe')
        .replace(/ß/g, 'ss');

      candidatePaths.push(
        path.join(distPath, transliteratedSubPath, 'index.html'),
        path.join(distPath, asciiSubPath, 'index.html')
      );

      for (const cand of candidatePaths) {
        if (fs.existsSync(cand) && fs.statSync(cand).isFile()) {
          return cand;
        }
      }

      return null;
    };

    // Main route handler for pre-rendered pages & SSR
    app.get('*all', (req, res) => {
      const rawUrl = req.originalUrl.split('?')[0];

      let decodedUrl = rawUrl;
      try {
        decodedUrl = decodeURIComponent(rawUrl);
      } catch {
        decodedUrl = rawUrl;
      }

      // Check alias mapping - serve directly with 200 OK without any 301 redirect
      const aliasTarget = LEGACY_ALIASES[decodedUrl] || LEGACY_ALIASES[rawUrl];
      const targetPath = aliasTarget || rawUrl;

      // Serve pre-rendered HTML page DIRECTLY with HTTP 200 OK (no 301 redirection)
      const htmlFile = findPreRenderedFile(targetPath);
      if (htmlFile) {
        return res.status(200).set({
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'public, max-age=3600, s-maxage=86400',
        }).sendFile(htmlFile);
      }

      // 404 Not Found Page
      const notFoundHtml = path.join(distPath, '404.html');
      if (fs.existsSync(notFoundHtml) && fs.statSync(notFoundHtml).isFile()) {
        return res.status(404).set({ 'Content-Type': 'text/html; charset=utf-8' }).sendFile(notFoundHtml);
      }

      const fallbackHtml = path.join(distPath, 'index.html');
      if (fs.existsSync(fallbackHtml) && fs.statSync(fallbackHtml).isFile()) {
        return res.status(404).set({ 'Content-Type': 'text/html; charset=utf-8' }).sendFile(fallbackHtml);
      }

      res.status(404).set({ 'Content-Type': 'text/html; charset=utf-8' }).send('<!DOCTYPE html><html><head><title>404 - Nicht gefunden</title></head><body><h1>404 - Seite nicht gefunden</h1></body></html>');
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${PORT} [${isProd ? 'production' : 'development'}]`);
  });
}

startServer();
