const { ATTRIBUTION_KEYS, attributionFromSearch, sanitizeAttribution } = require('./utm');

const LOCAL_KEY = 'noc247_ft';
const SESSION_KEY = 'noc247_ft';

function readStore(store, key) {
  if (!store) return {};
  try {
    return sanitizeAttribution(JSON.parse(store.getItem(key) || '{}'));
  } catch {
    return {};
  }
}

function writeMissing(store, key, incoming) {
  if (!store || !incoming || !Object.keys(incoming).length) return readStore(store, key);
  const current = readStore(store, key);
  const next = { ...current };
  let changed = false;
  for (const name of ATTRIBUTION_KEYS) {
    if (!next[name] && incoming[name]) {
      next[name] = incoming[name];
      changed = true;
    }
  }
  if (changed) {
    try {
      store.setItem(key, JSON.stringify(next));
    } catch {
      return current;
    }
  }
  return next;
}

function captureFirstTouch(search, localStore, sessionStore) {
  const incoming = attributionFromSearch(search);
  writeMissing(localStore, LOCAL_KEY, incoming);
  writeMissing(sessionStore, SESSION_KEY, incoming);
  return readFirstTouch(localStore, sessionStore);
}

function readFirstTouch(localStore, sessionStore) {
  const session = readStore(sessionStore, SESSION_KEY);
  const local = readStore(localStore, LOCAL_KEY);
  return sanitizeAttribution({ ...session, ...local });
}

function captureLandingAttribution() {
  if (typeof window === 'undefined') return {};
  try {
    return captureFirstTouch(window.location.search, window.localStorage, window.sessionStorage);
  } catch {
    return {};
  }
}

function readAttribution() {
  if (typeof window === 'undefined') return {};
  try {
    return readFirstTouch(window.localStorage, window.sessionStorage);
  } catch {
    return {};
  }
}

module.exports = {
  LOCAL_KEY,
  SESSION_KEY,
  captureFirstTouch,
  readFirstTouch,
  captureLandingAttribution,
  readAttribution,
};
