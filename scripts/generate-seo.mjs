import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildLocalBusinessSchema, SEO_ROUTES } from '../src/data/seoRoutes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');

const siteUrl = (process.env.VITE_SITE_URL || 'https://piscinaswilde.vercel.app').replace(/\/+$/, '');
const today = new Date().toISOString().split('T')[0];

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildHeadTags(route) {
  const cleanPath = route.path === '/' ? '' : route.path;
  const canonicalUrl = `${siteUrl}${cleanPath}`;
  const robots = route.noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const imageUrl =
    route.path === '/piscinas-hormigon'
      ? `${siteUrl}/images/hormigon-pool.jpg`
      : `${siteUrl}/images/hero-pool.jpg`;

  const schema = buildLocalBusinessSchema(siteUrl);

  return `
    <title>${escapeHtml(route.title)}</title>
    <meta name="description" content="${escapeHtml(route.description)}" />
    ${route.keywords ? `<meta name="keywords" content="${escapeHtml(route.keywords)}" />` : ''}
    <meta name="robots" content="${robots}" />
    <meta name="geo.region" content="AR-B" />
    <meta name="geo.placename" content="Wilde, Buenos Aires" />
    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="es_AR" />
    <meta property="og:site_name" content="Piscinas Wilde" />
    <meta property="og:title" content="${escapeHtml(route.title)}" />
    <meta property="og:description" content="${escapeHtml(route.description)}" />
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
    <meta property="og:image" content="${escapeHtml(imageUrl)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(route.title)}" />
    <meta name="twitter:description" content="${escapeHtml(route.description)}" />
    <meta name="twitter:image" content="${escapeHtml(imageUrl)}" />
    <script id="pw-jsonld-schema" type="application/ld+json">${JSON.stringify([schema])}</script>`;
}

function buildSemanticRootFallback(route) {
  if (route.noindex) {
    return '<div id="root"></div>';
  }
  const navLinks = SEO_ROUTES.filter((r) => !r.noindex)
    .map((r) => `<a href="${escapeHtml(r.path)}">${escapeHtml(r.h1)}</a>`)
    .join(' | ');

  return `<div id="root">
      <main style="font-family:sans-serif;max-width:960px;margin:40px auto;padding:0 16px;color:#0B2447">
        <h1>${escapeHtml(route.h1)}</h1>
        <p>${escapeHtml(route.description)}</p>
        <p>WhatsApp: <a href="https://wa.me/5491169764506">11 6976-4506</a> · Wilde, Avellaneda, Buenos Aires.</p>
        <nav aria-label="Enlaces principales">${navLinks}</nav>
      </main>
    </div>`;
}

function injectRouteHtml(templateHtml, route) {
  let html = templateHtml;

  // Remove default title/description/og tags from base index.html so there are no duplicates
  html = html.replace(/<title>[\s\S]*?<\/title>/i, '');
  html = html.replace(/<meta\s+name="description"[\s\S]*?\/>/gi, '');
  html = html.replace(/<meta\s+property="og:[^"]+"[\s\S]*?\/>/gi, '');

  html = html.replace('</head>', `${buildHeadTags(route)}\n  </head>`);
  html = html.replace('<div id="root"></div>', buildSemanticRootFallback(route));
  return html;
}

function run() {
  const baseIndexPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(baseIndexPath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }

  const templateHtml = fs.readFileSync(baseIndexPath, 'utf8');

  for (const route of SEO_ROUTES) {
    const outHtml = injectRouteHtml(templateHtml, route);
    const outPath =
      route.path === '/'
        ? baseIndexPath
        : path.join(distDir, `${route.path.replace(/^\/+/, '')}.html`);

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, outHtml, 'utf8');
  }

  const indexableRoutes = SEO_ROUTES.filter((r) => !r.noindex);
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexableRoutes
  .map((r) => {
    const loc = `${siteUrl}${r.path === '/' ? '' : r.path}`;
    return `  <url>
    <loc>${escapeHtml(loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq || 'monthly'}</changefreq>
    <priority>${r.priority || '0.7'}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>
`;

  const robotsTxt = `User-agent: *
Allow: /
Disallow: /admin

Sitemap: ${siteUrl}/sitemap.xml
`;

  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');

  console.log(
    `[SEO] Generated ${SEO_ROUTES.length} route HTML snapshots, sitemap.xml (${indexableRoutes.length} URLs), and robots.txt for ${siteUrl}`
  );
}

run();
