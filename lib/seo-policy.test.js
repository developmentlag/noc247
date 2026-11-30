const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { PUBLIC_ROUTES } = require('./routes');
const { CONTENT_DATES } = require('./content-dates');
const { buildSitemapXml } = require('./sitemap');
const { INDEXNOW_KEY } = require('./indexnow');
const { organizationJsonLd } = require('./site');
const { managed, whiteLabel } = require('../content/site/services');
const { overnightWorkflow } = require('../content/site/workflow');

const ROOT = process.cwd();

test('the IndexNow key file is the key and nothing else', () => {
  const file = path.join(ROOT, 'public', `${INDEXNOW_KEY}.txt`);
  const body = fs.readFileSync(file);
  assert.equal(body.toString('utf8'), INDEXNOW_KEY);
  assert.equal(body[0], 0x35);
});

test('robots.txt names search bots and keeps training bots in their own group', () => {
  const robots = fs.readFileSync(path.join(ROOT, 'public/robots.txt'), 'utf8');
  for (const agent of [
    'Bingbot',
    'Googlebot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'Claude-SearchBot',
    'Claude-User',
    'PerplexityBot',
    'Perplexity-User',
    'GPTBot',
    'ClaudeBot',
    'Google-Extended',
  ]) {
    assert.equal(robots.includes(`User-agent: ${agent}`), true, agent);
  }
  assert.equal(robots.includes('Disallow: /api/'), true);
  assert.equal(robots.includes('Disallow: /internal/'), true);
  assert.equal(robots.split('\n').some((line) => line.trim() === 'Disallow: /'), false);
  assert.equal(robots.includes('Sitemap: https://www.noc247.io/sitemap.xml'), true);
  const trainingAt = robots.indexOf('User-agent: GPTBot');
  const searchAt = robots.indexOf('User-agent: Bingbot');
  assert.equal(searchAt > -1 && trainingAt > searchAt, true);
});

test('sitemap lastmod is a content date and every URL is the public host', () => {
  for (const route of PUBLIC_ROUTES) {
    assert.match(CONTENT_DATES[route.path], /^\d{4}-\d{2}-\d{2}$/);
  }
  const xml = buildSitemapXml({
    blogs: [
      { slug: 'reduce-rmm-alert-noise', dateModified: '2026-11-02T10:00:00Z' },
      { slug: '../private', dateModified: '2026-11-02' },
      { slug: 'reduce-rmm-alert-noise', dateModified: '2026-11-02' },
    ],
  });
  assert.equal(xml.includes('<lastmod>2026-11-30</lastmod>'), true);
  assert.equal(xml.includes('<lastmod>2026-11-13</lastmod>'), true);
  assert.equal(xml.includes('T10:00:00'), false);
  assert.equal(xml.includes('/internal'), false);
  assert.equal(xml.includes('/api/'), false);
  assert.equal(xml.includes('white-label-soc'), false);
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.equal(locs.some((loc) => loc.startsWith('http://') || loc.includes('/in/') || loc.includes('/internal')), false);
  assert.equal(locs.every((loc) => loc.startsWith('https://www.noc247.io')), true);
  assert.equal(locs.filter((loc) => loc.endsWith('/')).length, 1);
  assert.equal(locs.includes('https://www.noc247.io/blog/reduce-rmm-alert-noise'), true);
  assert.equal(locs.filter((loc) => loc.endsWith('/blog/reduce-rmm-alert-noise')).length, 1);
});

test('homepage meta description and organization coverage match the public markets', () => {
  const html = fs.readFileSync(path.join(ROOT, 'public/index.html'), 'utf8');
  const description = html.match(/<meta data-rh="true" name="description" content="([^"]+)"/)[1];
  assert.equal(description.length >= 140 && description.length <= 155, true, String(description.length));
  assert.equal(description.includes('Get reliable'), false);
  const graph = html.match(/<script type="application\/ld\+json">(\{"@context":"https:\/\/schema\.org","@graph".*?)<\/script>/)[1];
  const data = JSON.parse(graph);
  const organization = data['@graph'].find((node) => node['@type'] === 'Organization');
  const service = data['@graph'].find((node) => node['@type'] === 'Service');
  const names = organization.areaServed.map((area) => area.name);
  assert.deepEqual(names, ['United States', 'United Kingdom', 'Australia', 'New Zealand', 'Singapore']);
  assert.deepEqual(service.areaServed.map((area) => area.name), names);
  assert.equal(organization.description.includes('exclusively to MSPs in the US and UK'), false);
  assert.equal(service.description.includes('exclusively to MSPs in the US and UK'), false);
  const bundle = fs.readFileSync(path.join(ROOT, 'public/assets/index-m2c7z_lt.js'), 'utf8');
  assert.equal(bundle.includes(description), true);
  assert.equal(bundle.includes('scoping_call_click'), true);
  assert.equal(bundle.includes('scoping_call_booked'), true);
  assert.equal(bundle.includes('exclusively for MSPs in the United States and United Kingdom.'), true);
  const shared = organizationJsonLd();
  assert.deepEqual(shared.areaServed.map((area) => area.name), names);
  assert.equal(shared.url, 'https://www.noc247.io');
  assert.equal(shared.logo.url, 'https://www.noc247.io/logo.png');
});

test('managed and white-label pages state the operational split without example language', () => {
  const labels = ['Monitoring', 'Alert triage', 'Approved remediation', 'Escalation', 'Handover'];
  for (const page of [managed, whiteLabel]) {
    const table = page.sections.find((section) => section.table && section.table.headers[0] === 'Work').table;
    assert.deepEqual(table.rows.map((row) => row[0]), labels);
    const copy = JSON.stringify(page);
    assert.equal(/example|illustration|worked example/i.test(copy), false);
  }
  assert.equal(overnightWorkflow.title, 'Alert to ticket to handover');
  assert.deepEqual(overnightWorkflow.steps.map((step) => step.title), [
    'Alert',
    'Ticket',
    'Approved remediation',
    'Escalation',
    'Handover',
  ]);
  assert.equal(whiteLabel.workflow, overnightWorkflow);
  assert.equal(managed.workflow, overnightWorkflow);
  assert.equal(whiteLabel.sections[0].heading, 'Which white-label NOC providers support MSPs?');
  assert.equal(whiteLabel.sections[0].table.headers[1], 'NOC247');
  const comparison = fs.readFileSync(path.join(ROOT, 'pages/noc-vs-in-house.jsx'), 'utf8');
  assert.equal(comparison.includes('How does an in-house NOC compare with outsourcing?'), true);
  assert.equal(comparison.includes('4.2 full-time equivalents'), true);
  assert.equal(/engineers are based in mumbai/i.test(`${JSON.stringify(whiteLabel)}\n${comparison}`), false);
  assert.equal(/illustrat/i.test(`${JSON.stringify(whiteLabel)}\n${comparison}`), false);
});
