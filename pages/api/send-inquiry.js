const { validateInquiry } = require('../../lib/inquiry');

const recent = new Map();
const DEDUPE_MS = 15000;

function fingerprint(value) {
  return [value.email, value.company, value.intent, value.requirement].join('|').toLowerCase();
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const parsed = validateInquiry(req.body || {});
  if (!parsed.ok) {
    return res.status(400).json({ error: 'Please check the form details and try again.', fields: parsed.errors });
  }

  const { RESEND_API_KEY, RESEND_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !RESEND_FROM_EMAIL) {
    console.error('[Inquiry API] RESEND_API_KEY and RESEND_FROM_EMAIL must be configured');
    return res.status(500).json({ error: 'We could not send your message. Please try again later.' });
  }

  const key = fingerprint(parsed.value);
  const now = Date.now();
  if (recent.get(key) && now - recent.get(key) < DEDUPE_MS) {
    return res.status(200).json({ success: true, duplicate: true });
  }
  recent.set(key, now);

  const { name, company, email, requirement, rmm, endpoints, intent, asset, page, leadType, attribution, qa } = parsed.value;
  const safeCompany = company.replace(/[\r\n]/g, ' ');
  const sourceLines = ['Source attribution:'].concat(
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'].map(
      (key) => `${key}: ${attribution[key] || '(none)'}`
    )
  );
  const emailText = [
    qa ? 'QA: this message was marked as a test. Do not treat it as a prospect.' : '',
    `Lead type: ${leadType}`,
    asset ? `Asset: ${asset}` : '',
    page ? `Page: ${page}` : '',
    intent ? `Intent: ${intent}` : '',
    ...sourceLines,
    `Name: ${name || '(not given)'}`,
    `Company: ${safeCompany}`,
    `Email: ${email}`,
    `RMM or ITSM: ${rmm || '(not given)'}`,
    `Scope note: ${endpoints || '(not given)'}`,
    '',
    'Requirement:',
    requirement,
  ]
    .filter((line) => line !== '')
    .join('\n');

  const subjects = {
    audit: `NOC247 alert audit request - ${safeCompany}`,
    asset: `NOC247 template request - ${asset || 'file'} - ${page || 'site'} - ${safeCompany}`,
    enquiry: `NOC247 website inquiry - ${safeCompany}`,
  };

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: RESEND_FROM_EMAIL,
        to: ['hello@noc247.io'],
        reply_to: email,
        subject: `${qa ? '[QA] ' : ''}${subjects[leadType] || subjects.enquiry}`,
        text: emailText,
      }),
    });

    if (!resendResponse.ok) {
      recent.delete(key);
      console.error(`[Inquiry API] Resend returned status ${resendResponse.status}`);
      return res.status(502).json({ error: 'We could not send your message. Please try again later.' });
    }

    return res.status(200).json({ success: true });
  } catch (error) {
    recent.delete(key);
    console.error('[Inquiry API] Resend request failed');
    return res.status(502).json({ error: 'We could not send your message. Please try again later.' });
  }
}
