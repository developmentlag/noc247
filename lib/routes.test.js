const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { PUBLIC_ROUTES } = require('./routes');

const CASE_SLUGS = new Set([
  'case-studies/us-msp-after-hours-noc',
  'case-studies/uk-msp-out-of-hours-noc',
  'case-studies/australia-msp-24x7-noc',
  'case-studies/europe-msp-multi-country-noc',
]);

test('every public route has a page and is not the internal folder', () => {
  for (const route of PUBLIC_ROUTES) {
    assert.equal(route.path.includes('internal'), false);
    if (!route.path) continue;
    if (route.path === 'msp-lead-generation') {
      assert.equal(fs.existsSync(path.join(process.cwd(), 'public/msp-lead-generation/index.html')), true);
      continue;
    }
    if (CASE_SLUGS.has(route.path)) {
      assert.equal(fs.existsSync(path.join(process.cwd(), 'pages/case-studies/[slug].jsx')), true);
      continue;
    }
    const page = path.join(process.cwd(), 'pages', `${route.path}.jsx`);
    const index = path.join(process.cwd(), 'pages', route.path, 'index.jsx');
    assert.equal(fs.existsSync(page) || fs.existsSync(index), true, route.path);
  }
});
