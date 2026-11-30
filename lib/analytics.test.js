const test = require('node:test');
const assert = require('node:assert/strict');
const {
  isCalendlyMessage,
  isCalendlyHref,
  calendlyPostMessageKind,
  calendlyDedupeId,
  clearAnalyticsDedupe,
  gtagEvent,
  trackGenerateLead,
  trackScopingCallBooked,
  trackScopingCallClick,
} = require('./analytics');

function installWindow() {
  const events = [];
  global.window = {
    gtag: (type, name, params) => events.push({ type, name, params }),
    location: {
      origin: 'https://www.noc247.io',
      pathname: '/resources/noc-sop-library',
      search: '',
    },
  };
  global.document = { title: 'Runbooks', referrer: '' };
  clearAnalyticsDedupe();
  return events;
}

test('booking event requires the Calendly origin and the scheduled event name', () => {
  assert.equal(
    isCalendlyMessage({ origin: 'https://calendly.com', data: { event: 'calendly.event_scheduled' } }),
    true
  );
  assert.equal(
    isCalendlyMessage({ origin: 'https://calendly.com.evil.example', data: { event: 'calendly.event_scheduled' } }),
    false
  );
  assert.equal(
    isCalendlyMessage({ origin: 'https://calendly.com', data: { event: 'calendly.event_type_viewed' } }),
    false
  );
  assert.equal(
    calendlyPostMessageKind({ origin: 'https://calendly.com', data: { event: 'calendly.date_and_time_selected' } }),
    'time_selected'
  );
  assert.equal(
    calendlyPostMessageKind({ origin: 'https://evil.calendly.com', data: { event: 'calendly.date_and_time_selected' } }),
    ''
  );
});

test('scoping click matches the scoping calendar only', () => {
  assert.equal(isCalendlyHref('https://calendly.com/noc247-scoping-call/30min?utm_source=apollo'), true);
  assert.equal(isCalendlyHref('https://example.com/calendly.com/noc247-scoping-call/30min'), false);
});

test('a scoping click emits both event names once and drops email-like values', () => {
  const events = installWindow();
  trackScopingCallClick('https://calendly.com/noc247-scoping-call/30min');
  trackScopingCallClick('https://calendly.com/noc247-scoping-call/30min');
  assert.deepEqual(events.map((event) => event.name), ['scoping_call_click', 'book_call_click']);
  gtagEvent('generate_lead', { lead_type: 'asset', email: 'person@example.com', company: 'Northwind' });
  const lead = events.find((event) => event.name === 'generate_lead');
  assert.equal(lead.params.lead_type, 'asset');
  assert.equal(lead.params.email, undefined);
  assert.equal(JSON.stringify(lead.params).includes('@'), false);
});

test('generate_lead for an asset download sends lead_type and ignores a duplicate', () => {
  const events = installWindow();
  trackGenerateLead('asset');
  trackGenerateLead('asset');
  assert.equal(events.length, 1);
  assert.equal(events[0].name, 'generate_lead');
  assert.deepEqual(events[0].params.lead_type, 'asset');
  assert.equal(events[0].params.email, undefined);
});

test('a confirmed Calendly booking emits scoping_call_booked once for the same invitee', () => {
  const events = installWindow();
  const id = 'https://api.calendly.com/scheduled_events/abc/invitees/def';
  trackScopingCallBooked(id);
  trackScopingCallBooked(id);
  assert.deepEqual(events.map((event) => event.name), ['scoping_call_booked', 'schedule_call']);
  assert.equal(events[0].params.lead_type, 'calendly');
  assert.equal(JSON.stringify(events[0].params).includes('api.calendly.com'), false);
  assert.equal(
    calendlyDedupeId({
      origin: 'https://calendly.com',
      data: { event: 'calendly.event_scheduled', payload: { invitee: { uri: id } } },
    }),
    id
  );
  assert.equal(calendlyDedupeId({ origin: 'https://calendly.com', data: { event: 'calendly.event_scheduled', payload: { invitee: { uri: 'mailto:a@b.c' } } } }), '');
});
