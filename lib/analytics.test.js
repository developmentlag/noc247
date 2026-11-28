const test = require('node:test');
const assert = require('node:assert/strict');
const { isCalendlyMessage, isCalendlyHref, calendlyPostMessageKind } = require('./analytics');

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
