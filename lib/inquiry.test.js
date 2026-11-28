const test = require('node:test');
const assert = require('node:assert/strict');
const { validateInquiry } = require('./inquiry');

test('short enquiry with work email, company and requirement is valid', () => {
  const result = validateInquiry({
    company: 'Northwind MSP',
    email: 'ops@northwind.example',
    requirement: 'Out-of-hours cover for critical servers',
    leadType: 'enquiry',
  });
  assert.equal(result.ok, true);
  assert.equal(result.value.leadType, 'enquiry');
  assert.equal(result.value.qa, false);
});

test('QA company is flagged and still valid', () => {
  const result = validateInquiry({
    company: 'QA Test MSP',
    email: 'qa@noc247.io',
    requirement: '[QA] form test, do not treat as a prospect',
    leadType: 'audit',
  });
  assert.equal(result.ok, true);
  assert.equal(result.value.qa, true);
  assert.equal(result.value.leadType, 'audit');
});

test('missing email fails validation', () => {
  const result = validateInquiry({ company: 'Northwind MSP', requirement: 'Cover' });
  assert.equal(result.ok, false);
  assert.ok(result.errors.email);
});

test('asset download requires a name and keeps the file off the lead type check', () => {
  const missing = validateInquiry({
    company: 'Northwind MSP',
    email: 'ops@northwind.example',
    requirement: 'Handover pack',
    leadType: 'asset',
    asset: 'shift-handover.pdf',
    page: '/resources/msp-shift-handover-checklist',
  });
  assert.equal(missing.ok, false);
  assert.ok(missing.errors.name);
  const ok = validateInquiry({
    name: 'Alex',
    company: 'Northwind MSP',
    email: 'ops@northwind.example',
    requirement: 'Handover pack',
    leadType: 'asset',
    asset: 'shift-handover.pdf',
    page: '/resources/msp-shift-handover-checklist',
  });
  assert.equal(ok.ok, true);
  assert.equal(ok.value.asset, 'shift-handover.pdf');
});

test('attribution on a lead keeps campaign tokens and drops an email', () => {
  const result = validateInquiry({
    company: 'Northwind MSP',
    email: 'ops@northwind.example',
    requirement: 'Cover',
    leadType: 'enquiry',
    attribution: { utm_source: 'Apollo', utm_medium: 'email', gclid: 'AbC_123', utm_campaign: 'a@b.com' },
  });
  assert.equal(result.ok, true);
  assert.equal(result.value.attribution.utm_source, 'apollo');
  assert.equal(result.value.attribution.gclid, 'AbC_123');
  assert.equal(result.value.attribution.utm_campaign, undefined);
});

test('honeypot fails closed', () => {
  const result = validateInquiry({
    company: 'Northwind MSP',
    email: 'ops@northwind.example',
    requirement: 'Cover',
    website: 'https://spam.example',
  });
  assert.equal(result.ok, false);
});
