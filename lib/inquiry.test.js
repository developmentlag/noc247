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

test('honeypot fails closed', () => {
  const result = validateInquiry({
    company: 'Northwind MSP',
    email: 'ops@northwind.example',
    requirement: 'Cover',
    website: 'https://spam.example',
  });
  assert.equal(result.ok, false);
});
