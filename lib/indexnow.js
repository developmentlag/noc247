const INDEXNOW_HOST = 'www.noc247.io';
const INDEXNOW_ORIGIN = 'https://www.noc247.io';
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
const INDEXNOW_KEY = '55824d6d4744f25d61ddcdbd24fabaa0';
const INDEXNOW_KEY_LOCATION = `${INDEXNOW_ORIGIN}/${INDEXNOW_KEY}.txt`;
const MAX_URLS_PER_REQUEST = 10000;
const MAX_ATTEMPTS = 4;

const CONTENT_FILE_ROUTES = {
  'content/site/services.js': [
    '/managed-noc-services-for-msps',
    '/white-label-noc-services',
    '/outsourced-noc',
    '/247-noc-support',
    '/noc-service-levels',
    '/about',
  ],
  'content/site/tools.js': [
    '/rmm-integrations',
    '/ninjaone-noc',
    '/datto-rmm-noc',
    '/connectwise-noc',
    '/connectwise-psa-noc',
    '/halo-psa-noc',
    '/n-able-noc',
    '/auvik-noc',
    '/kaseya-noc',
    '/servicenow-noc-support',
  ],
  'content/site/regions.js': [
    '/noc-services-for-msps-uk',
    '/noc-services-for-msps-us',
    '/noc-services-for-msps-australia-new-zealand',
    '/noc-services-for-msps-singapore',
    '/enterprise-noc-services',
  ],
  'content/site/resources.js': [
    '/resources',
    '/resources/noc-sop-library',
    '/resources/msp-holiday-change-freeze-runbook',
    '/resources/msp-shift-handover-checklist',
    '/resources/connectwise-p1-escalation-runbook',
    '/msp-engineer-burnout',
  ],
  'content/site/workflow.js': [
    '/managed-noc-services-for-msps',
    '/white-label-noc-services',
    '/noc-services-for-msps-uk',
  ],
  'content/choose-partner.md': ['/blog/how-to-choose-a-white-label-noc-partner'],
  'content/backup-flow.md': ['/msp-backup-monitoring'],
  'content/case-index.md': ['/case-studies'],
  'content/case-us.md': ['/case-studies/us-msp-after-hours-noc'],
  'content/case-uk.md': ['/case-studies/uk-msp-out-of-hours-noc'],
  'content/case-au.md': ['/case-studies/australia-msp-24x7-noc'],
  'content/case-eu.md': ['/case-studies/europe-msp-multi-country-noc'],
};

const CASE_STUDY_PATHS = [
  '/case-studies/us-msp-after-hours-noc',
  '/case-studies/uk-msp-out-of-hours-noc',
  '/case-studies/australia-msp-24x7-noc',
  '/case-studies/europe-msp-multi-country-noc',
];

function isIndexNowKey(value) {
  return typeof value === 'string' && /^[a-f0-9]{32}$/.test(value);
}

function canonicalUrl(input) {
  if (typeof input !== 'string' || !input.trim()) return { ok: false, reason: 'empty' };
  const raw = input.trim();
  const absolute = raw.startsWith('/') ? `${INDEXNOW_ORIGIN}${raw}` : raw;
  let url;
  try {
    url = new URL(absolute);
  } catch {
    return { ok: false, reason: 'unparseable' };
  }
  if (url.protocol !== 'https:') return { ok: false, reason: 'protocol' };
  if (url.username || url.password) return { ok: false, reason: 'userinfo' };
  if (url.hostname !== INDEXNOW_HOST) return { ok: false, reason: 'host' };
  if (url.port) return { ok: false, reason: 'port' };
  if (url.search || url.hash) return { ok: false, reason: 'query-or-hash' };
  const path = url.pathname || '/';
  if (path === '/api' || path.startsWith('/api/')) return { ok: false, reason: 'private' };
  if (path === '/internal' || path.startsWith('/internal/')) return { ok: false, reason: 'private' };
  if (path.includes('..')) return { ok: false, reason: 'path' };
  const normalized = path === '/' ? `${INDEXNOW_ORIGIN}/` : `${INDEXNOW_ORIGIN}${path.replace(/\/+$/, '')}`;
  return { ok: true, url: normalized };
}

function changeRank(changeType) {
  if (changeType === 'deleted') return 3;
  if (changeType === 'added') return 2;
  return 1;
}

function dedupeUrlChanges(items) {
  const byUrl = new Map();
  for (const item of items) {
    const current = byUrl.get(item.url);
    if (!current || changeRank(item.changeType) >= changeRank(current.changeType)) {
      byUrl.set(item.url, { url: item.url, changeType: item.changeType });
    }
  }
  return Array.from(byUrl.values());
}

function chunkList(items, size = MAX_URLS_PER_REQUEST) {
  const width = size > 0 ? size : MAX_URLS_PER_REQUEST;
  const chunks = [];
  for (let index = 0; index < items.length; index += width) {
    chunks.push(items.slice(index, index + width));
  }
  return chunks;
}

function parseNameStatus(diffText) {
  const entries = [];
  const lines = String(diffText || '').split(/\r?\n/);
  for (const line of lines) {
    if (!line.trim()) continue;
    const parts = line.split('\t');
    const code = parts[0] || '';
    if (code.startsWith('R') && parts.length >= 3) {
      entries.push({ status: 'rename', path: parts[2], oldPath: parts[1] });
    } else if (code.startsWith('C') && parts.length >= 3) {
      entries.push({ status: 'copy', path: parts[2], oldPath: parts[1] });
    } else if (code === 'A') {
      entries.push({ status: 'add', path: parts[1] });
    } else if (code === 'D') {
      entries.push({ status: 'delete', path: parts[1] });
    } else if (code === 'M' || code === 'T') {
      entries.push({ status: 'modify', path: parts[1] });
    } else if (parts[1]) {
      entries.push({ status: 'other', path: parts[1] });
    }
  }
  return entries;
}

function pagePathsForFile(file) {
  const path = String(file || '').replace(/\\/g, '/');
  if (path === 'public/index.html' || path === 'public/assets/lead-attribution.js') return { paths: ['/'] };
  if (/^public\/assets\/index-.*\.(js|css)$/.test(path)) return { paths: ['/'] };
  if (path === 'public/msp-lead-generation/index.html') return { paths: ['/msp-lead-generation'] };
  if (CONTENT_FILE_ROUTES[path]) return { paths: CONTENT_FILE_ROUTES[path] };
  if (path === 'pages/case-studies/[slug].jsx') return { paths: CASE_STUDY_PATHS };
  if (path === 'pages/case-studies/index.jsx') return { paths: ['/case-studies'] };
  if (path === 'pages/blog/[slug].jsx') {
    return { paths: [], skip: 'dynamic blog template; post bodies are not in this repository' };
  }
  if (!path.startsWith('pages/')) return { paths: [], skip: 'not a public page source' };
  if (path.startsWith('pages/api/')) return { paths: [], skip: 'api route' };
  if (path === 'pages/_app.js' || path === 'pages/_document.js' || path === 'pages/404.jsx') {
    return { paths: [], skip: 'shared shell or error page' };
  }
  if (path.includes('[')) return { paths: [], skip: 'dynamic template' };
  let rel = path.slice('pages/'.length).replace(/\.(jsx|js|tsx|ts)$/, '');
  if (rel.endsWith('/index')) rel = rel.slice(0, -'/index'.length);
  if (rel === 'index') return { paths: ['/'] };
  return { paths: [`/${rel}`] };
}

function changeTypeFor(status, fileKind) {
  if (fileKind === 'content') return status === 'delete' ? 'modified' : status === 'add' ? 'added' : 'modified';
  if (status === 'delete') return 'deleted';
  if (status === 'add' || status === 'copy') return 'added';
  return 'modified';
}

function mapDiffToUrls(diffText) {
  const submissions = [];
  const skipped = [];
  for (const entry of parseNameStatus(diffText)) {
    const targets = [];
    if (entry.status === 'rename') {
      targets.push({ file: entry.oldPath, status: 'delete' });
      targets.push({ file: entry.path, status: 'add' });
    } else {
      targets.push({ file: entry.path, status: entry.status });
    }
    for (const target of targets) {
      const mapped = pagePathsForFile(target.file);
      if (!mapped.paths.length) {
        skipped.push({ file: target.file, reason: mapped.skip || 'unmapped' });
        continue;
      }
      const fileKind = target.file.startsWith('pages/') || target.file.startsWith('public/') ? 'page' : 'content';
      const changeType = changeTypeFor(target.status === 'other' ? 'modify' : target.status, fileKind);
      for (const routePath of mapped.paths) {
        const canonical = canonicalUrl(routePath);
        if (!canonical.ok) {
          skipped.push({ file: target.file, reason: canonical.reason });
          continue;
        }
        submissions.push({ url: canonical.url, changeType, file: target.file });
      }
    }
  }
  return { submissions: dedupeUrlChanges(submissions), skipped };
}

function shouldRetryStatus(status) {
  return status === 0 || status === 429 || (status >= 500 && status <= 599);
}

function backoffMs(attempt, { baseMs = 1000, capMs = 30000 } = {}) {
  const step = Math.max(1, attempt);
  return Math.min(capMs, baseMs * 2 ** (step - 1));
}

function buildIndexNowBody(urlList, key = INDEXNOW_KEY) {
  return {
    host: INDEXNOW_HOST,
    key,
    keyLocation: `${INDEXNOW_ORIGIN}/${key}.txt`,
    urlList,
  };
}

function keyFileIsLive({ status, body, key = INDEXNOW_KEY, commitHeader, expectedCommit }) {
  const text = String(body || '').replace(/^\uFEFF/, '').trim();
  if (status !== 200 || text !== key) return false;
  if (!expectedCommit) return true;
  return String(commitHeader || '').trim().toLowerCase() === String(expectedCommit).trim().toLowerCase();
}

function urlIsLive({ status, changeType, commitHeader, expectedCommit }) {
  if (changeType === 'deleted') return status === 404 || status === 410;
  if (status !== 200) return false;
  if (!expectedCommit) return true;
  return String(commitHeader || '').trim().toLowerCase() === String(expectedCommit).trim().toLowerCase();
}

async function postIndexNow({
  urlList,
  key = INDEXNOW_KEY,
  endpoint = INDEXNOW_ENDPOINT,
  fetchImpl,
  sleep,
  maxAttempts = MAX_ATTEMPTS,
  now = () => new Date(),
}) {
  const body = buildIndexNowBody(urlList, key);
  const attempts = [];
  let status = 0;
  for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
    let error = '';
    try {
      const response = await fetchImpl(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify(body),
      });
      status = response.status;
    } catch {
      status = 0;
      error = 'network';
    }
    const retry = attempt < maxAttempts && shouldRetryStatus(status);
    const entry = {
      ts: now().toISOString(),
      event: 'batch',
      attempt,
      httpStatus: status,
      result: retry ? 'retry' : status === 200 || status === 202 ? 'accepted' : 'rejected',
      urlCount: urlList.length,
    };
    if (error) entry.error = error;
    if (retry) {
      entry.backoffMs = backoffMs(attempt);
      attempts.push(entry);
      await sleep(entry.backoffMs);
      continue;
    }
    attempts.push(entry);
    break;
  }
  return {
    ok: status === 200 || status === 202,
    status,
    attempts,
  };
}

module.exports = {
  INDEXNOW_HOST,
  INDEXNOW_ORIGIN,
  INDEXNOW_ENDPOINT,
  INDEXNOW_KEY,
  INDEXNOW_KEY_LOCATION,
  MAX_URLS_PER_REQUEST,
  MAX_ATTEMPTS,
  CONTENT_FILE_ROUTES,
  isIndexNowKey,
  canonicalUrl,
  dedupeUrlChanges,
  chunkList,
  parseNameStatus,
  mapDiffToUrls,
  shouldRetryStatus,
  backoffMs,
  buildIndexNowBody,
  keyFileIsLive,
  urlIsLive,
  postIndexNow,
};
