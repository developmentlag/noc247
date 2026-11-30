const test = require('node:test');
const assert = require('node:assert/strict');
const {
  INDEXNOW_HOST,
  INDEXNOW_KEY,
  canonicalUrl,
  chunkList,
  dedupeUrlChanges,
  mapDiffToUrls,
  postIndexNow,
  shouldRetryStatus,
  backoffMs,
  keyFileIsLive,
  urlIsLive,
  buildIndexNowBody,
} = require('./indexnow');

test('canonical URLs stay on www.noc247.io', () => {
  assert.deepEqual(canonicalUrl('/about'), { ok: true, url: 'https://www.noc247.io/about' });
  assert.equal(canonicalUrl('/').url, 'https://www.noc247.io/');
  assert.equal(canonicalUrl('https://www.noc247.io/about/').url, 'https://www.noc247.io/about');
  assert.equal(canonicalUrl('https://noc247.io/about').reason, 'host');
  assert.equal(canonicalUrl('http://www.noc247.io/about').reason, 'protocol');
  assert.equal(canonicalUrl('https://www.noc247.io.evil.com/about').reason, 'host');
  assert.equal(canonicalUrl('https://user:pass@www.noc247.io/about').reason, 'userinfo');
  assert.equal(canonicalUrl('https://www.noc247.io:8443/about').reason, 'port');
  assert.equal(canonicalUrl('https://www.noc247.io/about?q=1').reason, 'query-or-hash');
  assert.equal(canonicalUrl('https://www.noc247.io/api/send-inquiry').reason, 'private');
  assert.equal(canonicalUrl('https://www.noc247.io/internal/notes').reason, 'private');
  assert.equal(INDEXNOW_HOST, 'www.noc247.io');
});

test('a diff maps added, modified and deleted public routes and ignores everything else', () => {
  const diff = [
    'A\tpages/enterprise-noc-services.jsx',
    'M\tcontent/site/workflow.js',
    'D\tpages/old-offer.jsx',
    'R100\tpages/from-page.jsx\tpages/to-page.jsx',
    'M\tinternal/KEYWORD-MAP.md',
    'M\tpublic/robots.txt',
    'M\tlib/analytics.js',
    'M\tcomponents/Header.jsx',
    'M\tpackage-lock.json',
    'M\tpages/blog/[slug].jsx',
  ].join('\n');
  const { submissions, skipped } = mapDiffToUrls(diff);
  const byUrl = Object.fromEntries(submissions.map((item) => [item.url, item.changeType]));
  assert.equal(byUrl['https://www.noc247.io/enterprise-noc-services'], 'added');
  assert.equal(byUrl['https://www.noc247.io/managed-noc-services-for-msps'], 'modified');
  assert.equal(byUrl['https://www.noc247.io/white-label-noc-services'], 'modified');
  assert.equal(byUrl['https://www.noc247.io/noc-services-for-msps-uk'], 'modified');
  assert.equal(byUrl['https://www.noc247.io/old-offer'], 'deleted');
  assert.equal(byUrl['https://www.noc247.io/from-page'], 'deleted');
  assert.equal(byUrl['https://www.noc247.io/to-page'], 'added');
  assert.equal(byUrl['https://www.noc247.io/internal/KEYWORD-MAP.md'], undefined);
  assert.equal(submissions.some((item) => item.url.includes('robots.txt')), false);
  assert.equal(skipped.some((item) => item.reason.includes('dynamic blog template')), true);
  assert.equal(submissions.length < 20, true);
});

test('an empty or non-page diff submits nothing', () => {
  assert.deepEqual(mapDiffToUrls('').submissions, []);
  assert.deepEqual(mapDiffToUrls('M\tinternal/GA4-AND-LEADS.md\nM\tREADME.md\n').submissions, []);
});

test('duplicate URLs keep the strongest change and batches stay bounded', () => {
  const deduped = dedupeUrlChanges([
    { url: 'https://www.noc247.io/about', changeType: 'modified' },
    { url: 'https://www.noc247.io/about', changeType: 'added' },
    { url: 'https://www.noc247.io/about', changeType: 'modified' },
    { url: 'https://www.noc247.io/old', changeType: 'added' },
    { url: 'https://www.noc247.io/old', changeType: 'deleted' },
  ]);
  const byUrl = Object.fromEntries(deduped.map((item) => [item.url, item.changeType]));
  assert.equal(byUrl['https://www.noc247.io/about'], 'added');
  assert.equal(byUrl['https://www.noc247.io/old'], 'deleted');
  assert.equal(chunkList([1, 2, 3, 4, 5], 2).length, 3);
  assert.equal(chunkList([1, 2, 3, 4, 5], 2)[2].length, 1);
});

test('live checks accept the key file and deleted URLs that 404', () => {
  assert.equal(keyFileIsLive({ status: 200, body: INDEXNOW_KEY, expectedCommit: 'abc', commitHeader: 'ABC' }), true);
  assert.equal(keyFileIsLive({ status: 200, body: `${INDEXNOW_KEY}\n`, expectedCommit: 'abc', commitHeader: 'nope' }), false);
  assert.equal(keyFileIsLive({ status: 404, body: INDEXNOW_KEY }), false);
  assert.equal(urlIsLive({ status: 404, changeType: 'deleted', expectedCommit: 'abc' }), true);
  assert.equal(urlIsLive({ status: 410, changeType: 'deleted' }), true);
  assert.equal(urlIsLive({ status: 200, changeType: 'deleted' }), false);
  assert.equal(urlIsLive({ status: 200, changeType: 'modified', expectedCommit: 'abc', commitHeader: 'abc' }), true);
  assert.equal(urlIsLive({ status: 200, changeType: 'added', expectedCommit: 'abc', commitHeader: '' }), false);
});

test('retries back off for 429 and 5xx and stop for a client error', async () => {
  assert.equal(shouldRetryStatus(429), true);
  assert.equal(shouldRetryStatus(503), true);
  assert.equal(shouldRetryStatus(0), true);
  assert.equal(shouldRetryStatus(400), false);
  assert.equal(shouldRetryStatus(403), false);
  assert.equal(shouldRetryStatus(422), false);
  assert.equal(backoffMs(1), 1000);
  assert.equal(backoffMs(2), 2000);
  assert.equal(backoffMs(10, { capMs: 30000 }), 30000);

  const sleeps = [];
  const statuses = [429, 200];
  const result = await postIndexNow({
    urlList: ['https://www.noc247.io/about'],
    fetchImpl: async () => ({ status: statuses.shift() }),
    sleep: async (ms) => {
      sleeps.push(ms);
    },
    now: () => new Date('2026-11-30T00:00:00.000Z'),
  });
  assert.equal(result.ok, true);
  assert.equal(result.status, 200);
  assert.deepEqual(sleeps, [1000]);
  assert.equal(result.attempts[0].result, 'retry');
  assert.equal(result.attempts[1].result, 'accepted');

  const rejected = await postIndexNow({
    urlList: ['https://www.noc247.io/about'],
    fetchImpl: async () => ({ status: 400 }),
    sleep: async () => {
      throw new Error('should not retry');
    },
  });
  assert.equal(rejected.ok, false);
  assert.equal(rejected.attempts.length, 1);

  const body = buildIndexNowBody(['https://www.noc247.io/about']);
  assert.equal(body.host, 'www.noc247.io');
  assert.equal(body.keyLocation, `https://www.noc247.io/${INDEXNOW_KEY}.txt`);
  assert.deepEqual(body.urlList, ['https://www.noc247.io/about']);
});
