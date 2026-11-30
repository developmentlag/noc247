import { fetchAllBlogs } from '../../lib/github';
import { buildSitemapXml } from '../../lib/sitemap';

export default async function handler(req, res) {
  let blogs = [];
  try {
    blogs = await fetchAllBlogs();
  } catch (error) {
    console.error('[Sitemap API] Blog list unavailable');
  }
  try {
    const xml = buildSitemapXml({ blogs });
    res.setHeader('Content-Type', 'text/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    res.status(200).send(xml);
  } catch (error) {
    console.error('[Sitemap API] Failed to generate sitemap');
    res.status(500).send('Error generating sitemap');
  }
}
