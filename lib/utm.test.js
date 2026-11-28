const test = require('node:test');
const assert = require('node:assert/strict');
const { calendlyUrl, utmFromSearch, pagePathForAnalytics } = require('./utm');

test('carries lowercase campaign parameters into Calendly', () => {
  const url = calendlyUrl('?utm_source=Apollo&utm_medium=email&utm_campaign=UK-Datto&utm_content=Sheenal_A');
  const parsed = new URL(url);
  assert.equal(parsed.searchParams.get('utm_source'), 'apollo');
  assert.equal(parsed.searchParams.get('utm_medium'), 'email');
  assert.equal(parsed.searchParams.get('utm_campaign'), 'uk-datto');
  assert.equal(parsed.searchParams.get('utm_content'), 'sheenal_a');
  assert.equal(parsed.origin + parsed.pathname, 'https://calendly.com/noc247-scoping-call/30min');
});

test('drops email-like and internal parameters', () => {
  const utm = utmFromSearch('?utm_source=linkedin&utm_medium=social&email=a@b.com&utm_campaign=holiday');
  assert.deepEqual(utm, { utm_source: 'linkedin', utm_medium: 'social', utm_campaign: 'holiday' });
});

test('analytics path strips personal parameters', () => {
  assert.equal(
    pagePathForAnalytics('/contact?utm_source=apollo&email=a@b.com&utm_medium=email'),
    '/contact?utm_source=apollo&utm_medium=email'
  );
});
