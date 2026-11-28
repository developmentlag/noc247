(function () {
  var KEY = 'noc247_ft';
  var UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

  function token(value) {
    if (typeof value !== 'string') return '';
    var trimmed = value.trim().toLowerCase();
    return /^[a-z0-9._-]{1,80}$/.test(trimmed) ? trimmed : '';
  }

  function clickId(value) {
    if (typeof value !== 'string') return '';
    var trimmed = value.trim();
    return /^[A-Za-z0-9._-]{1,120}$/.test(trimmed) ? trimmed : '';
  }

  function read(store) {
    try {
      return JSON.parse(store.getItem(KEY) || '{}') || {};
    } catch (error) {
      return {};
    }
  }

  function writeMissing(store, incoming) {
    if (!store) return;
    var current = read(store);
    var changed = false;
    Object.keys(incoming).forEach(function (key) {
      if (!current[key] && incoming[key]) {
        current[key] = incoming[key];
        changed = true;
      }
    });
    if (!changed) return;
    try {
      store.setItem(KEY, JSON.stringify(current));
    } catch (error) {
      /* storage can be blocked */
    }
  }

  function readAll() {
    var session = {};
    var local = {};
    try { session = read(window.sessionStorage); } catch (error) { session = {}; }
    try { local = read(window.localStorage); } catch (error) { local = {}; }
    var merged = {};
    UTM.concat(['gclid']).forEach(function (key) {
      var value = key === 'gclid' ? clickId(local[key] || session[key] || '') : token(local[key] || session[key] || '');
      if (value) merged[key] = value;
    });
    return merged;
  }

  try {
    var params = new URLSearchParams(window.location.search || '');
    var incoming = {};
    UTM.forEach(function (key) {
      var value = token(params.get(key) || '');
      if (value) incoming[key] = value;
    });
    var gclid = clickId(params.get('gclid') || '');
    if (gclid) incoming.gclid = gclid;
    writeMissing(window.localStorage, incoming);
    writeMissing(window.sessionStorage, incoming);
  } catch (error) {
    /* ignore */
  }

  window.noc247ReadAttribution = readAll;

  window.addEventListener('message', function (event) {
    if (!event || event.origin !== 'https://calendly.com') return;
    var data = event.data || {};
    if (data.event !== 'calendly.date_and_time_selected' || typeof window.gtag !== 'function') return;
    window.gtag('event', 'calendly_date_and_time_selected', Object.assign({
      link_location: window.location.pathname || '/',
      send_to: 'G-M3NEZ1VLBH',
    }, readAll()));
  });
})();
