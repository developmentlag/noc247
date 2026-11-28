const { fetchAllBlogs } = require('../../lib/github');
const { PUBLIC_ROUTES } = require('../../lib/routes');

const LASTMOD = '2026-11-28';

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

async function generateSitemapXml() {
  const blogs = await fetchAllBlogs();
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

  for (const page of PUBLIC_ROUTES) {
    const loc = page.path ? `https://www.noc247.io/${page.path}` : 'https://www.noc247.io/';
    xml += '  <url>\n';
    xml += `    <loc>${loc}</loc>\n`;
    xml += `    <lastmod>${LASTMOD}</lastmod>\n`;
    xml += `    <priority>${page.priority}</priority>\n`;
    xml += '  </url>\n';
  }

  const staticPaths = new Set(PUBLIC_ROUTES.map((page) => page.path));
  for (const blog of blogs) {
    if (staticPaths.has(`blog/${blog.slug}`)) continue;
    const loc = `https://www.noc247.io/blog/${encodeURIComponent(blog.slug).replace(/%2F/g, '/')}`;
    const lastmod = blog.dateModified || blog.datePublished || LASTMOD;
    xml += '  <url>\n';
    xml += `    <loc>${escapeXml(loc)}</loc>\n`;
    xml += `    <lastmod>${escapeXml(lastmod)}</lastmod>\n`;
    xml += '    <priority>0.6</priority>\n';
    xml += '  </url>\n';
  }

  xml += '</urlset>\n';
  return xml;
}

async function handler(req, res) {
  try {
    const xml = await generateSitemapXml();
    res.setHeader('Content-Type', 'text/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    res.status(200).send(xml);
  } catch (error) {
    console.error('[Sitemap API] Failed to generate sitemap');
    res.status(500).send('Error generating sitemap');
  }
}

module.exports = handler;
module.exports.generateSitemapXml = generateSitemapXml;
