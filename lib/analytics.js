const { CALENDLY_URL, calendlyUrl, pagePathForAnalytics } = require('./utm');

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

function trackScopingCallClick(linkUrl) {
  gtagEvent('scoping_call_click', {
    link_url: (linkUrl || CALENDLY_URL).split('#')[0],
    page_path: pagePathForAnalytics(window.location.pathname + window.location.search),
  });
}

function trackGenerateLead(leadType) {
  const allowed = leadType === 'audit' || leadType === 'asset' ? leadType : 'enquiry';
  gtagEvent('generate_lead', { lead_type: allowed });
}

function trackScopingCallBooked() {
  gtagEvent('scoping_call_booked', {
    page_path: pagePathForAnalytics(window.location.pathname + window.location.search),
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

function isCalendlyMessage(event) {
  if (!event || event.origin !== 'https://calendly.com') return false;
  const data = event.data;
  return Boolean(data && data.event === 'calendly.event_scheduled');
}

module.exports = {
  GA_MEASUREMENT_ID,
  CALENDLY_URL,
  calendlyUrl,
  gtagEvent,
  trackPageView,
  trackScopingCallClick,
  trackGenerateLead,
  trackScopingCallBooked,
  trackFileDownload,
  isCalendlyHref,
  isCalendlyMessage,
  pagePathForAnalytics,
};
