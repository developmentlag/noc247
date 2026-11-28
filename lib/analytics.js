const { CALENDLY_URL, calendlyUrl, pagePathForAnalytics } = require('./utm');
const { captureLandingAttribution, readAttribution } = require('./attribution');

const GA_MEASUREMENT_ID = 'G-M3NEZ1VLBH';
const DOWNLOAD_DEDUPE_MS = 2000;
const recentDownloads = new Map();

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

function trackScopingCallClick(linkUrl) {
  trackBookCallClick(linkUrl);
}

function trackBookCallClick(linkUrl) {
  const href = (linkUrl || CALENDLY_URL).split('#')[0];
  gtagEvent('book_call_click', {
    link_location: pagePathForAnalytics(window.location.pathname),
    link_url: href,
    page_location: pageLocation(),
    page_referrer: pageReferrer(),
    ...attributionParams(),
  });
}

function trackGenerateLead(leadType) {
  if (leadType === 'asset') {
    gtagEvent('generate_lead', { lead_type: 'asset' });
    return;
  }
  if (leadType === 'audit') {
    gtagEvent('generate_lead', {
      lead_type: 'audit',
      form_location: pagePathForAnalytics(window.location.pathname),
      page_location: pageLocation(),
      page_referrer: pageReferrer(),
      ...attributionParams(),
    });
  }
}

function trackContactLead() {
  gtagEvent('generate_lead', {
    lead_type: 'contact',
    form_location: pagePathForAnalytics(window.location.pathname),
    page_location: pageLocation(),
    page_referrer: pageReferrer(),
    ...attributionParams(),
  });
}

function trackScopingCallBooked() {
  trackScheduleCall();
}

function trackScheduleCall() {
  gtagEvent('schedule_call', {
    lead_type: 'calendly',
    link_location: pagePathForAnalytics(window.location.pathname),
    page_location: pageLocation(),
    page_referrer: pageReferrer(),
    ...attributionParams(),
  });
}

function trackCalendlyTimeSelected() {
  gtagEvent('calendly_date_and_time_selected', {
    link_location: pagePathForAnalytics(window.location.pathname),
    page_location: pageLocation(),
    ...attributionParams(),
  });
}

function trackFileDownload({ fileName, fileExtension, linkUrl }) {
  const key = `${fileName}|${Math.floor(Date.now() / DOWNLOAD_DEDUPE_MS)}`;
  if (recentDownloads.has(key)) return;
  recentDownloads.set(key, Date.now());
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
  captureLandingAttribution,
  readAttribution,
  pagePathForAnalytics,
};
