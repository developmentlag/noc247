import ContentPage from '../components/ContentPage';

const page = {
  path: '/free-alert-audit',
  title: 'After-Hours Alert Audit for MSPs | NOC247',
  description: 'Send one week of exported after-hours alerts. We return findings and examples from that file. It is not live coverage and not a trial.',
  eyebrow: 'Alert audit',
  h1: 'An audit of one week of after-hours alerts',
  lede: 'Export the alerts from the hours your desk was off. We read that file and tell you which items needed a person, with examples taken from the export. We do not connect to the RMM, and we do not cover the queue while we read it.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'Alert audit', href: '/free-alert-audit' },
  ],
  sections: [
    {
      heading: 'What to export',
      paragraphs: [
        'One week is enough. Include the time, the device or site, the check, and whether a ticket was opened. Remove client personal data you do not need us to see. Say which RMM the file came from so the columns make sense.',
      ],
    },
    {
      heading: 'How the file is used',
      paragraphs: [
        'The export is used to prepare the findings for the company that sent it. It is not used as a public case study. We do not sell the file. If you want it deleted after the findings are delivered, say so in the request and we will confirm when that is done.',
      ],
    },
    {
      heading: 'What you get back, and what the next step is',
      paragraphs: [
        'You get a short note: counts from that week, examples of alerts that needed a person, and examples that look like repeats. The next step is optional. You can stop there, or book a scoping call if you want those hours covered. There is no four-week trial and no live cutover hiding inside this offer.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Is this live NOC coverage?',
      answer: 'No. It is a review of a file you export. Nothing is actioned in the RMM as part of the audit.',
    },
    {
      question: 'Is it a trial of the service?',
      answer: 'No. A trial policy is not published because one is not being offered on this page.',
    },
  ],
  form: {
    heading: 'Request the audit',
    body: 'Work email, company and what you want read. Mark a test as QA in the company name so it is not treated as a prospect.',
    variant: 'full',
    leadType: 'audit',
    intent: 'alert_audit',
    submitLabel: 'Request the alert audit',
    successText: 'Received. We will reply to the work email you entered with how to send the export. This is not a confirmation that coverage has started.',
  },
  cta: {
    heading: 'Book a 30-minute scoping call',
    body: 'Use the call if you already know the hours you want covered and do not need the file reviewed first.',
    label: 'Book a 30-minute scoping call',
    calendly: true,
  },
};

export default function FreeAlertAuditPage() {
  return <ContentPage {...page} />;
}
