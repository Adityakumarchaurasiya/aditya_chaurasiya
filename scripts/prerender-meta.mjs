import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { seoRoutes } from '../src/data/seoRoutes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const baseHtmlPath = path.join(distDir, 'index.html');

if (!fs.existsSync(baseHtmlPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const siteUrl = (process.env.VITE_SITE_URL || 'https://adityachaurasiya.cv').replace(
  /\/$/,
  ''
);
const templateHtml = fs.readFileSync(baseHtmlPath, 'utf8');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildRouteHtml(html, routePath, meta) {
  const safeTitle = escapeHtml(meta.title);
  const safeDesc = escapeHtml(meta.description);
  const safeKeywords = escapeHtml(meta.keywords);
  const canonicalPath = meta.canonicalPath || routePath;
  const canonicalUrl = siteUrl ? `${siteUrl}${canonicalPath}` : '';

  let out = html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="keywords"[\s\S]*?\/>/,
      `<meta name="keywords" content="${safeKeywords}" />`
    )
    .replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );

  if (canonicalUrl) {
    if (/<link\s+rel="canonical"[\s\S]*?\/>/.test(out)) {
      out = out.replace(
        /<link\s+rel="canonical"[\s\S]*?\/>/,
        `<link rel="canonical" href="${canonicalUrl}" />`
      );
    } else {
      out = out.replace(
        '</head>',
        `    <link rel="canonical" href="${canonicalUrl}" />\n  </head>`
      );
    }

    if (/<meta\s+property="og:url"[\s\S]*?\/>/.test(out)) {
      out = out.replace(
        /<meta\s+property="og:url"[\s\S]*?\/>/,
        `<meta property="og:url" content="${canonicalUrl}" />`
      );
    } else {
      out = out.replace(
        '</head>',
        `    <meta property="og:url" content="${canonicalUrl}" />\n  </head>`
      );
    }
  }

  return out;
}

for (const [routePath, meta] of Object.entries(seoRoutes)) {
  const routeHtml = buildRouteHtml(templateHtml, routePath, meta);
  if (routePath === '/') {
    fs.writeFileSync(baseHtmlPath, routeHtml, 'utf8');
  } else {
    const cleanSlug = routePath.replace(/^\//, '');
    const targetDir = path.join(distDir, cleanSlug);
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, 'index.html'), routeHtml, 'utf8');
  }
}

if (siteUrl) {
  for (const fileName of ['sitemap.xml', 'robots.txt']) {
    const filePath = path.join(distDir, fileName);
    if (fs.existsSync(filePath)) {
      const updated = fs
        .readFileSync(filePath, 'utf8')
        .replace(/https:\/\/YOUR_VERIFIED_DOMAIN\.com/g, siteUrl);
      fs.writeFileSync(filePath, updated, 'utf8');
    }
  }
}

console.log(
  `Prerendered static SEO metadata for ${Object.keys(seoRoutes).length} routes.`
);
