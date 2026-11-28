const CALENDLY_URL = 'https://calendly.com/noc247-scoping-call/30min';
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

function readParams(search) {
  if (!search) return new URLSearchParams();
  const raw = search.startsWith('?') ? search.slice(1) : search;
  return new URLSearchParams(raw);
}

function safeToken(value) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim().toLowerCase();
  if (!/^[a-z0-9._-]{1,80}$/.test(trimmed)) return '';
  return trimmed;
}

function utmFromSearch(search) {
  const params = readParams(search);
  const utm = {};
  for (const key of UTM_KEYS) {
    const value = safeToken(params.get(key) || '');
    if (value) utm[key] = value;
  }
  return utm;
}

function calendlyUrl(search) {
  const url = new URL(CALENDLY_URL);
  const utm = utmFromSearch(search);
  for (const [key, value] of Object.entries(utm)) url.searchParams.set(key, value);
  return url.toString();
}

function pagePathForAnalytics(input) {
  const fallback = '/';
  try {
    const url = new URL(input || fallback, 'https://www.noc247.io');
    const params = new URLSearchParams(url.search);
    for (const key of [...params.keys()]) {
      const value = params.get(key) || '';
      if (value.includes('@') || /email|name|phone|company/i.test(key)) params.delete(key);
    }
    const query = params.toString();
    return `${url.pathname}${query ? `?${query}` : ''}${url.hash || ''}`;
  } catch {
    return fallback;
  }
}

module.exports = {
  CALENDLY_URL,
  UTM_KEYS,
  utmFromSearch,
  calendlyUrl,
  pagePathForAnalytics,
  safeToken,
};
