const { PUBLIC_ROUTES } = require('./routes');
const { CONTENT_DATES } = require('./content-dates');

const ORIGIN = 'https://www.noc247.io';
const DATE = /^\d{4}-\d{2}-\d{2}$/;

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function locForPath(path) {
  if (!path) return `${ORIGIN}/`;
  return `${ORIGIN}/${path}`;
}

function lastmodForRoute(path, dates = CONTENT_DATES) {
  const date = dates[path];
  if (!DATE.test(date || '')) {
    throw new Error(`Missing content date for /${path}`);
  }
  return date;
}

function blogLoc(slug) {
  if (typeof slug !== 'string' || !/^[a-z0-9-]+$/i.test(slug)) return '';
  return `${ORIGIN}/blog/${slug}`;
}

function blogLastmod(blog) {
  const raw = (blog && (blog.dateModified || blog.datePublished)) || '';
  const match = String(raw).match(/^(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : '';
}

function buildSitemapXml({ routes = PUBLIC_ROUTES, blogs = [], dates = CONTENT_DATES } = {}) {
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  const seen = new Set();

  for (const page of routes) {
    const loc = locForPath(page.path);
    if (seen.has(loc)) continue;
    seen.add(loc);
    xml += '  <url>\n';
    xml += `    <loc>${escapeXml(loc)}</loc>\n`;
    xml += `    <lastmod>${lastmodForRoute(page.path, dates)}</lastmod>\n`;
    xml += `    <priority>${page.priority}</priority>\n`;
    xml += '  </url>\n';
  }

  for (const blog of blogs) {
    const loc = blogLoc(blog && blog.slug);
    if (!loc || seen.has(loc)) continue;
    seen.add(loc);
    const lastmod = blogLastmod(blog);
    xml += '  <url>\n';
    xml += `    <loc>${escapeXml(loc)}</loc>\n`;
    if (lastmod) xml += `    <lastmod>${lastmod}</lastmod>\n`;
    xml += '    <priority>0.6</priority>\n';
    xml += '  </url>\n';
  }

  xml += '</urlset>\n';
  return xml;
}

module.exports = {
  ORIGIN,
  locForPath,
  lastmodForRoute,
  blogLoc,
  blogLastmod,
  buildSitemapXml,
};
