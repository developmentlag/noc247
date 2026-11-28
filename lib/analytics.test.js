const test = require('node:test');
const assert = require('node:assert/strict');
const { isCalendlyMessage, isCalendlyHref } = require('./analytics');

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
});

test('scoping click matches the scoping calendar only', () => {
  assert.equal(isCalendlyHref('https://calendly.com/noc247-scoping-call/30min?utm_source=apollo'), true);
  assert.equal(isCalendlyHref('https://example.com/calendly.com/noc247-scoping-call/30min'), false);
});
