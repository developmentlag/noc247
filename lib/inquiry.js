const { sanitizeAttribution, ATTRIBUTION_KEYS } = require('./utm');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function clean(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function validateInquiry(body) {
  const input = body && typeof body === 'object' ? body : {};
  const name = clean(input.name);
  const company = clean(input.company);
  const email = clean(input.email);
  const requirement = clean(input.requirement || input.message);
  const rmm = clean(input.rmm);
  const endpoints = clean(input.endpoints);
  const intent = clean(input.intent);
  const leadType = clean(input.leadType || input.lead_type);
  const asset = clean(input.asset);
  const page = clean(input.page);
  const errors = {};

  if (!company || company.length > 200) errors.company = 'Enter the company name.';
  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) errors.email = 'Enter a work email address.';
  if (!requirement || requirement.length > 5000) errors.requirement = 'Enter the main requirement.';
  if (leadType === 'asset' && !name) errors.name = 'Enter your name.';
  if (name.length > 120) errors.name = 'Name is too long.';
  if (asset.length > 200) errors.asset = 'Asset name is too long.';
  if (page.length > 200) errors.page = 'Page is too long.';
  if (rmm.length > 100) errors.rmm = 'RMM name is too long.';
  if (endpoints.length > 100) errors.endpoints = 'Endpoint note is too long.';
  if (intent && intent.length > 80) errors.intent = 'Intent is too long.';
  if (leadType && !['enquiry', 'audit', 'asset'].includes(leadType)) errors.leadType = 'Unknown request type.';
  if (input.company !== undefined && typeof input.company !== 'string') errors.company = 'Enter the company name.';
  if (input.email !== undefined && typeof input.email !== 'string') errors.email = 'Enter a work email address.';

  const website = clean(input.website);
  if (website) errors.form = 'This request could not be accepted.';

  return {
    ok: Object.keys(errors).length === 0,
    errors,
    value: {
      name,
      company,
      email,
      requirement,
      rmm,
      endpoints,
      intent,
      asset,
      page,
      leadType: leadType || 'enquiry',
      attribution: sanitizeAttribution(input.attribution),
      qa: /^qa\b/i.test(company) || /\[QA\]/i.test(requirement) || /^qa(\+[^@]+)?@noc247\.io$/i.test(email),
    },
  };
}

module.exports = { validateInquiry, EMAIL_PATTERN, ATTRIBUTION_KEYS };
