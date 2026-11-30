const { CALENDLY_URL, calendlyUrl, pagePathForAnalytics } = require('./utm');
const { captureLandingAttribution, readAttribution } = require('./attribution');

const GA_MEASUREMENT_ID = 'G-M3NEZ1VLBH';
const DOWNLOAD_DEDUPE_MS = 2000;
const CLICK_DEDUPE_MS = 2000;
const LEAD_DEDUPE_MS = 15000;
const BOOKING_DEDUPE_MS = 24 * 60 * 60 * 1000;
const recentEvents = new Map();

function recentlyFired(key, windowMs) {
  const now = Date.now();
  const previous = recentEvents.get(key);
  if (previous && now - previous < windowMs) return true;
  recentEvents.set(key, now);
  return false;
}

function clearAnalyticsDedupe() {
  recentEvents.clear();
}

function gtagEvent(name, params = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  const safe = {};
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue;
    if (typeof value === 'string' && value.includes('@')) continue;
    safe[key] = value;
  }
  window.gtag('event', name, { ...safe, send_to: GA_MEASUREMENT_ID });
}

function trackPageView(pagePath) {
  if (typeof window === 'undefined') return;
  gtagEvent('page_view', {
    page_title: document.title,
    page_location: window.location.origin + pagePathForAnalytics(pagePath || window.location.pathname + window.location.search),
    page_path: pagePathForAnalytics(pagePath || window.location.pathname + window.location.search),
  });
}

function pageLocation() {
  return window.location.origin + pagePathForAnalytics(window.location.pathname + window.location.search);
}

function pageReferrer() {
  if (typeof document === 'undefined' || !document.referrer) return '';
  try {
    const url = new URL(document.referrer);
    return url.origin + pagePathForAnalytics(url.pathname + url.search);
  } catch {
    return '';
  }
}

function attributionParams() {
  return readAttribution();
}

function scopingClickParams(linkUrl) {
  const href = (linkUrl || CALENDLY_URL).split('#')[0];
  return {
    link_location: pagePathForAnalytics(window.location.pathname),
    link_url: href,
    page_location: pageLocation(),
    page_referrer: pageReferrer(),
    ...attributionParams(),
  };
}

function trackScopingCallClick(linkUrl) {
  const params = scopingClickParams(linkUrl);
  if (recentlyFired(`click:${params.link_url}`, CLICK_DEDUPE_MS)) return;
  gtagEvent('scoping_call_click', params);
  gtagEvent('book_call_click', params);
}

function trackBookCallClick(linkUrl) {
  trackScopingCallClick(linkUrl);
}

function trackGenerateLead(leadType) {
  const path = pagePathForAnalytics(window.location.pathname);
  if (leadType === 'asset') {
    if (recentlyFired(`lead:asset:${path}`, LEAD_DEDUPE_MS)) return;
    gtagEvent('generate_lead', { lead_type: 'asset' });
    return;
  }
  if (leadType === 'audit') {
    if (recentlyFired(`lead:audit:${path}`, LEAD_DEDUPE_MS)) return;
    gtagEvent('generate_lead', {
      lead_type: 'audit',
      form_location: path,
      page_location: pageLocation(),
      page_referrer: pageReferrer(),
      ...attributionParams(),
    });
  }
}

function trackContactLead() {
  const path = pagePathForAnalytics(window.location.pathname);
  if (recentlyFired(`lead:contact:${path}`, LEAD_DEDUPE_MS)) return;
  gtagEvent('generate_lead', {
    lead_type: 'contact',
    form_location: path,
    page_location: pageLocation(),
    page_referrer: pageReferrer(),
    ...attributionParams(),
  });
}

function bookingParams() {
  return {
    lead_type: 'calendly',
    link_location: pagePathForAnalytics(window.location.pathname),
    page_location: pageLocation(),
    page_referrer: pageReferrer(),
    ...attributionParams(),
  };
}

function trackScopingCallBooked(dedupeId) {
  const key = dedupeId ? `booked:${dedupeId}` : 'booked:scheduled';
  if (recentlyFired(key, dedupeId ? BOOKING_DEDUPE_MS : 10000)) return;
  const params = bookingParams();
  gtagEvent('scoping_call_booked', params);
  gtagEvent('schedule_call', params);
}

function trackScheduleCall(dedupeId) {
  trackScopingCallBooked(dedupeId);
}

function trackCalendlyTimeSelected() {
  gtagEvent('calendly_date_and_time_selected', {
    link_location: pagePathForAnalytics(window.location.pathname),
    page_location: pageLocation(),
    ...attributionParams(),
  });
}

function trackFileDownload({ fileName, fileExtension, linkUrl }) {
  if (recentlyFired(`download:${fileName}`, DOWNLOAD_DEDUPE_MS)) return;
  gtagEvent('file_download', {
    file_name: fileName,
    file_extension: fileExtension,
    link_url: linkUrl,
  });
}

function isCalendlyHref(href) {
  return typeof href === 'string' && href.indexOf('https://calendly.com/noc247-scoping-call/30min') === 0;
}

function calendlyPostMessageKind(event) {
  if (!event || event.origin !== 'https://calendly.com') return '';
  const data = event.data;
  const name = data && data.event;
  if (name === 'calendly.event_scheduled') return 'scheduled';
  if (name === 'calendly.date_and_time_selected') return 'time_selected';
  return '';
}

function isCalendlyMessage(event) {
  return calendlyPostMessageKind(event) === 'scheduled';
}

function calendlyDedupeId(event) {
  const payload = event && event.data && event.data.payload;
  const uri = payload && payload.invitee && payload.invitee.uri;
  if (typeof uri !== 'string' || uri.indexOf('https://api.calendly.com/') !== 0) return '';
  return uri;
}

module.exports = {
  GA_MEASUREMENT_ID,
  CALENDLY_URL,
  calendlyUrl,
  gtagEvent,
  trackPageView,
  trackScopingCallClick,
  trackBookCallClick,
  trackGenerateLead,
  trackContactLead,
  trackScopingCallBooked,
  trackScheduleCall,
  trackCalendlyTimeSelected,
  trackFileDownload,
  isCalendlyHref,
  isCalendlyMessage,
  calendlyPostMessageKind,
  calendlyDedupeId,
  clearAnalyticsDedupe,
  captureLandingAttribution,
  readAttribution,
  pagePathForAnalytics,
};
