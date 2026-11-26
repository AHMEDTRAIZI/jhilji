import React from 'react';
import ReactDOMServer from 'react-dom/server';
import App from './App';
import { getRouteMeta, RouteMeta, SITE_URL } from './routes-data';
import { ensureRouteSchemas } from './utils/seo';

export interface RenderResult {
  appHtml: string;
  meta: RouteMeta;
}

export function render(url: string): RenderResult {
  const meta = getRouteMeta(url);
  const appHtml = ReactDOMServer.renderToString(<App initialPath={url} />);
  
  return {
    appHtml,
    meta
  };
}

export function buildPageHtml(template: string, url: string): string {
  const { appHtml, meta } = render(url);
  
  let html = template;

  // 1. Replace Title
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`);

  // 2. Replace or inject Meta Description
  if (/<meta\s+name=["']description["'][\s\S]*?>/i.test(html)) {
    html = html.replace(/<meta\s+name=["']description["'][\s\S]*?>/i, `<meta name="description" content="${escapeAttr(meta.description)}" />`);
  } else {
    html = html.replace('</head>', `  <meta name="description" content="${escapeAttr(meta.description)}" />\n</head>`);
  }

  // 3. Replace or inject Meta Keywords
  if (/<meta\s+name=["']keywords["'][\s\S]*?>/i.test(html)) {
    html = html.replace(/<meta\s+name=["']keywords["'][\s\S]*?>/i, `<meta name="keywords" content="${escapeAttr(meta.keywords)}" />`);
  } else {
    html = html.replace('</head>', `  <meta name="keywords" content="${escapeAttr(meta.keywords)}" />\n</head>`);
  }

  // 4. Replace or inject Canonical Link & Hreflang
  if (/<link\s+rel=["']canonical["'][\s\S]*?>/i.test(html)) {
    html = html.replace(/<link\s+rel=["']canonical["'][\s\S]*?>/i, `<link rel="canonical" href="${escapeAttr(meta.canonicalUrl)}" />`);
  } else {
    html = html.replace('</head>', `  <link rel="canonical" href="${escapeAttr(meta.canonicalUrl)}" />\n</head>`);
  }

  // Remove existing hreflang tags if any, then insert standardized DACH hreflang tags
  html = html.replace(/<link\s+rel=["']alternate["']\s+hreflang=["'][^"']*["'][\s\S]*?>\n?/gi, '');
  const hreflangBlock = [
    `  <link rel="alternate" hreflang="de-DE" href="${escapeAttr(meta.canonicalUrl)}" />`,
    `  <link rel="alternate" hreflang="de-AT" href="${escapeAttr(meta.canonicalUrl)}" />`,
    `  <link rel="alternate" hreflang="de-CH" href="${escapeAttr(meta.canonicalUrl)}" />`,
    `  <link rel="alternate" hreflang="de" href="${escapeAttr(meta.canonicalUrl)}" />`,
    `  <link rel="alternate" hreflang="x-default" href="${escapeAttr(meta.canonicalUrl)}" />`
  ].join('\n');
  html = html.replace('</head>', `${hreflangBlock}\n</head>`);

  // 5. Robots meta tag conforming to Google Search Central indexing norms
  const robotsContent = meta.noIndex 
    ? 'noindex, nofollow, noarchive' 
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  html = replaceOrInsertMeta(html, 'robots', robotsContent, 'name');
  html = replaceOrInsertMeta(html, 'googlebot', robotsContent, 'name');
  html = replaceOrInsertMeta(html, 'bingbot', robotsContent, 'name');

  // Geographic & Regional Targeting
  html = replaceOrInsertMeta(html, 'geo.region', 'DE', 'name');
  html = replaceOrInsertMeta(html, 'geo.placename', 'Deutschland', 'name');
  html = replaceOrInsertMeta(html, 'language', 'German', 'name');
  html = replaceOrInsertMeta(html, 'content-language', 'de', 'name');

  // 6. Open Graph tags
  const ogType = meta.ogType || (url.startsWith('/blog/') && url !== '/blog' ? 'article' : 'website');
  const ogImage = meta.ogImage || `${SITE_URL}/og-image.jpg`;
  const imageAlt = meta.imageAlt || `${meta.title} - IPTV Kaufen Deutsch`;
  html = replaceOrInsertMeta(html, 'og:title', meta.title, 'property');
  html = replaceOrInsertMeta(html, 'og:description', meta.description, 'property');
  html = replaceOrInsertMeta(html, 'og:url', meta.canonicalUrl, 'property');
  html = replaceOrInsertMeta(html, 'og:type', ogType, 'property');
  html = replaceOrInsertMeta(html, 'og:image', ogImage, 'property');
  html = replaceOrInsertMeta(html, 'og:image:width', '1200', 'property');
  html = replaceOrInsertMeta(html, 'og:image:height', '630', 'property');
  html = replaceOrInsertMeta(html, 'og:image:alt', imageAlt, 'property');
  html = replaceOrInsertMeta(html, 'og:site_name', 'IPTV Kaufen Deutsch', 'property');
  html = replaceOrInsertMeta(html, 'og:locale', 'de_DE', 'property');
  html = replaceOrInsertMeta(html, 'og:locale:alternate', 'de_AT', 'property');

  // 7. Twitter tags
  html = replaceOrInsertMeta(html, 'twitter:card', 'summary_large_image', 'name');
  html = replaceOrInsertMeta(html, 'twitter:title', meta.title, 'property');
  html = replaceOrInsertMeta(html, 'twitter:description', meta.description, 'property');
  html = replaceOrInsertMeta(html, 'twitter:url', meta.canonicalUrl, 'property');
  html = replaceOrInsertMeta(html, 'twitter:image', ogImage, 'name');
  html = replaceOrInsertMeta(html, 'twitter:image:alt', imageAlt, 'name');

  // 8. Structured Data (JSON-LD)
  const enrichedSchemas = ensureRouteSchemas(url, meta.schemas || []);
  const jsonLdString = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': enrichedSchemas
  }, null, 2);

  if (/<script\s+type=["']application\/ld\+json["'][\s\S]*?<\/script>/i.test(html)) {
    html = html.replace(/<script\s+type=["']application\/ld\+json["'][\s\S]*?<\/script>/i, `<script type="application/ld+json">\n${jsonLdString}\n</script>`);
  } else {
    html = html.replace('</head>', `  <script type="application/ld+json">\n${jsonLdString}\n</script>\n</head>`);
  }

  // 9. Inject React SSR HTML into <div id="root"></div>
  html = html.replace(/<div\s+id=["']root["']>[\s\S]*?<\/div>/i, `<div id="root">${appHtml}</div>`);

  return html;
}

function escapeHtml(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function escapeAttr(str: string): string {
  return str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function replaceOrInsertMeta(html: string, nameOrProp: string, content: string, type: 'name' | 'property'): string {
  const regex = new RegExp(`<meta\\s+${type}=["']${nameOrProp}["'][\\s\\S]*?>`, 'i');
  const replacement = `<meta ${type}="${nameOrProp}" content="${escapeAttr(content)}" />`;
  if (regex.test(html)) {
    return html.replace(regex, replacement);
  }
  return html.replace('</head>', `  ${replacement}\n</head>`);
}
