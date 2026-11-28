function resource(page) {
  return {
    eyebrow: 'Resource',
    crumbs: [
      { name: 'Home', href: '/' },
      { name: 'Resources', href: '/resources' },
      { name: page.crumb, href: page.path },
    ],
    ...page,
  };
}

const library = resource({
  path: '/resources/noc-sop-library',
  title: 'NOC Runbooks and Handover Templates | NOC247',
  description: 'NOC runbooks and handover templates for MSPs: triage, escalation, backup and patch exceptions, and how to review a runbook before it is used.',
  h1: 'NOC runbooks and handover templates for MSPs',
  lede: 'A runbook is the list of actions a technician may take without calling you, and the point at which they must stop. These notes are the ones we ask an MSP to fill in. They are not a claim that your stack already matches them.',
  crumb: 'Runbooks',
  sections: [
    {
      heading: 'Triage',
      paragraphs: [
        'The triage note names the device, the customer, the check, and whether an open ticket already exists. Version date of this note: 28 November 2026. The longer backup example is on the backup monitoring page, and the alert-noise article is the tuning companion.',
      ],
    },
    {
      heading: 'Escalation and approval',
      paragraphs: [
        'Every runbook needs a first contact, a fallback, and the actions that require a person even when the contact is slow to answer. The ConnectWise version of that note is separate because the board and the status names are specific. Other PSAs use the same fields with their own names.',
      ],
    },
    {
      heading: 'Handover',
      paragraphs: [
        'The handover template is a checklist the next engineer can accept. It is not a second copy of the operating story on the managed NOC page. Use the shift handover pack for the fields and the editable file.',
      ],
    },
    {
      heading: 'Backup and patch exceptions',
      paragraphs: [
        'Write the backup jobs that may be retried, how many times, and what "still failed" looks like. Write the patch window and whether a freeze blocks it. An exception that lives only in someone’s head will be missed on the first night.',
      ],
    },
    {
      heading: 'Adapting and reviewing runbooks',
      paragraphs: [
        'Change the names, the actions and the contacts. Do not keep a step you do not want run. Review the runbook when a monitor is retired or a contact leaves. The monthly review is a date on the document, not a meeting we invent for you.',
      ],
      list: [
        '[Shift handover checklist](/resources/msp-shift-handover-checklist), version 28 November 2026',
        '[Holiday change freeze](/resources/msp-holiday-change-freeze-runbook), version 28 November 2026',
        '[ConnectWise P1 escalation](/resources/connectwise-p1-escalation-runbook)',
        '[Backup failure flow](/msp-backup-monitoring)',
        '[Choosing a white-label NOC partner](/blog/how-to-choose-a-white-label-noc-partner)',
      ],
    },
  ],
  faqs: [
    {
      question: 'Are these your internal SOPs?',
      answer: 'They are the templates we ask an MSP to complete. They are not a dump of a private operating manual, and they are not evidence of a client result.',
    },
    {
      question: 'Do we have to use your wording?',
      answer: 'No. Replace the contacts, the actions and the statuses. Leave the stop rule in place: if it is not listed, it is not done.',
    },
  ],
  cta: {
    heading: 'Book a 30-minute scoping call',
    body: 'Bring one runbook, even a rough one. The call is more useful with a real monitor list than with a blank template.',
    label: 'Book a 30-minute scoping call',
    calendly: true,
    secondaryHref: '/resources/msp-shift-handover-checklist',
    secondaryLabel: 'Open the handover checklist',
  },
});

const holiday = resource({
  path: '/resources/msp-holiday-change-freeze-runbook',
  title: 'Holiday Change Freeze Runbook for MSPs | NOC247',
  description: 'A holiday change freeze runbook: dates, time zones, monitoring that continues, emergency approval, rollback and how the desk reopens.',
  h1: 'A holiday change freeze runbook for MSPs',
  lede: 'A freeze stops changes. It does not stop monitoring, and it does not stop a ticket being written when something fails. This page is the public guidance. The files below are the editable pack.',
  crumb: 'Holiday freeze',
  sections: [
    {
      heading: 'Scope, dates and time zones',
      paragraphs: [
        'Write the start and end as local times for every desk that will read them. A freeze that says "Christmas week" is not a freeze. Name the clients, or say it is the whole estate. Name the time zone on every line.',
      ],
    },
    {
      heading: 'Monitoring that continues',
      paragraphs: [
        'Alerts are still read. Tickets are still updated. A retry that the runbook allows during a freeze can still be run. A change that the freeze forbids is not started because the alert is loud.',
      ],
    },
    {
      heading: 'Emergency approvals',
      paragraphs: [
        'Name the person who may break the freeze, the fallback, and what they must be told: device, impact, the change proposed, and how it will be reversed. Approval is a sentence on the ticket with the name and the time. A chat message that nobody can find in the morning is not the record.',
      ],
    },
    {
      heading: 'Rollback and recovery',
      paragraphs: [
        'Before the emergency change starts, the ticket says how to undo it and what "recovered" means. After it, someone checks the monitor. If the monitor is still failing, the ticket stays open.',
      ],
    },
    {
      heading: 'On-call communications and reopening',
      paragraphs: [
        'The on-call list for the freeze dates replaces the ordinary list if the people are different. Reopening is a time, a person, and a note that the freeze has ended. Until that note exists, the freeze rules still apply.',
      ],
      note: 'Labelled completed example, fictional. Freeze for Northwind MSP, 24 December 17:00 to 27 December 08:00, Europe/London. Monitoring continues for servers FS-01 and FW-02. Emergency approver is Priya Shah, fallback is the duty director. Rollback for a firewall rule change is the previous saved config, checked by the tunnel monitor. Reopening is the 27 December handover, accepted by the named engineer.',
    },
  ],
  faqs: [
    {
      question: 'Does the NOC stop during a freeze?',
      answer: 'No. Monitoring, triage and allowed retries continue. Changes the freeze forbids do not.',
    },
    {
      question: 'Is the example a real client?',
      answer: 'No. Northwind and the names on this page are a worked example so the fields are filled in. They are not a customer of NOC247.',
    },
  ],
  downloads: {
    heading: 'Editable holiday freeze pack',
    body: 'Version 28 November 2026. The PDF is the short read. The CSV files open in a spreadsheet.',
    files: [
      { href: '/downloads/holiday-change-freeze.pdf', label: 'Holiday change freeze (PDF)' },
      { href: '/downloads/holiday-freeze-approval-matrix.csv', label: 'Emergency approval matrix (CSV)' },
      { href: '/downloads/holiday-freeze-coverage-worksheet.csv', label: 'Coverage worksheet (CSV)' },
      { href: '/downloads/holiday-change-freeze.docx', label: 'Holiday change freeze (DOCX)' },
    ],
  },
  cta: {
    heading: 'Get the editable holiday freeze pack',
    body: 'The PDF is the short read. The CSV files are the approval matrix and the coverage worksheet. You can edit them without an account.',
    label: 'Get the editable holiday freeze pack',
    href: '#downloads',
    secondaryHref: '/247-noc-support',
    secondaryLabel: 'See how holiday hours are scoped',
  },
});

const handover = resource({
  path: '/resources/msp-shift-handover-checklist',
  title: 'MSP Shift Handover Checklist | NOC247',
  description: 'A shift handover checklist the next MSP engineer can use: open work, evidence, owner, deadline and a written acceptance.',
  h1: 'An MSP shift handover checklist the next engineer can use',
  lede: 'The next engineer should not have to read the whole night to find the one item that still needs a person. The checklist is the short list. The tickets remain the evidence.',
  crumb: 'Shift handover',
  sections: [
    {
      heading: 'Open work and impact',
      paragraphs: [
        'Each open item names the customer, the asset, the ticket, the impact and the priority you assigned. Impact is a sentence about who is affected now, not a copy of the alert text.',
      ],
    },
    {
      heading: 'Actions and evidence',
      paragraphs: [
        'Record the checks and the result. Link or quote the evidence that is already on the ticket: a job result, a script output, a monitor state. Do not describe a fix you did not make.',
      ],
    },
    {
      heading: 'Owner and deadline',
      paragraphs: [
        'One owner. One next action. One deadline, with the time zone written next to it. "The team" is not an owner. "ASAP" is not a deadline.',
      ],
    },
    {
      heading: 'Escalation acknowledgement',
      paragraphs: [
        'If someone was called, the checklist says who, when, and whether they answered. The receiving engineer accepts the handover in writing. Until they do, the sender is still the owner.',
      ],
    },
    {
      heading: 'Completed example',
      paragraphs: [
        'Labelled fictional example. Asset FW-02, customer Northwind, ticket 18421, impact is the branch VPN down, priority is the MSP’s P1 name, owner is the night technician until 08:00 Europe/London. Actions: tunnel checked, vendor status page checked, no change made because of the freeze. Evidence: monitor still critical. Next action: duty engineer confirms the circuit at 08:15 Europe/London. Escalation: Priya Shah called at 02:10, no answer; fallback director answered at 02:18 and approved waiting for the carrier. Receiving acceptance is blank until the morning engineer writes their name.',
      ],
      note: 'Fields in the pack: asset or customer reference, ticket, impact, priority, owner, actions, evidence, current state, next action and deadline, escalation contact, time zone, receiving acceptance.',
    },
  ],
  faqs: [
    {
      question: 'Is this a client handover from a real night?',
      answer: 'No. The filled example is fictional so you can see every field in use.',
    },
    {
      question: 'Where does this sit beside the runbook?',
      answer: 'The runbook says what may be done. The handover says what was done and what is left. They are different documents.',
    },
  ],
  downloads: {
    heading: 'Editable shift handover pack',
    body: 'Version 28 November 2026. The example CSV is the fictional Northwind night. The template CSV is blank.',
    files: [
      { href: '/downloads/shift-handover.pdf', label: 'Shift handover (PDF)' },
      { href: '/downloads/shift-handover-template.csv', label: 'Blank handover template (CSV)' },
      { href: '/downloads/shift-handover-example.csv', label: 'Completed fictional example (CSV)' },
      { href: '/downloads/shift-handover.docx', label: 'Shift handover (DOCX)' },
    ],
  },
  cta: {
    heading: 'Get the editable handover checklist',
    body: 'Download the PDF for the short version and the CSV or document for the fields you will edit.',
    label: 'Get the editable handover checklist',
    href: '#downloads',
    secondaryHref: '/resources/noc-sop-library',
    secondaryLabel: 'See the runbook notes',
  },
});

const p1 = resource({
  path: '/resources/connectwise-p1-escalation-runbook',
  title: 'ConnectWise P1 Escalation Runbook | NOC247',
  description: 'A P1 escalation runbook for a ConnectWise PSA workflow: impact, ownership, permitted checks, the fallback contact, and the handover. Status names are examples.',
  h1: 'A P1 escalation runbook for a ConnectWise PSA workflow',
  lede: 'P1 is the priority your board uses for severe business impact. The minutes and the status names below are examples of what an MSP configures. They are not ConnectWise defaults and they are not NOC247’s published targets.',
  crumb: 'ConnectWise P1',
  sections: [
    {
      heading: 'Impact and priority',
      paragraphs: [
        'Set P1 from impact: a service that stops a customer working now, on a device that is in scope. A failed backup on its own is not P1 unless your matrix says that customer and that job are. The priority field on the ticket is the one your SLA uses.',
      ],
    },
    {
      heading: 'Ownership and the clock',
      paragraphs: [
        'The NOC member owns the ticket while the permitted checks are running. Your on-call owns it once they have been reached, or once the fallback has been reached. Example statuses, which you rename to match the board: New, In progress, Waiting on MSP, Handed over. Example timing, which you replace: first contact attempted within the window you configure, fallback if there is no answer. Those numbers are not printed here because they are yours.',
      ],
    },
    {
      heading: 'Checks and permitted actions',
      paragraphs: [
        'Permitted on a P1, if the runbook says so: confirm the monitor, confirm whether a change window is open, run the one named check or script. Not permitted because the priority is high: a reboot, a config change, or a restore. Those need the named approver even on a P1.',
      ],
    },
    {
      heading: 'Named escalation and failed contact',
      paragraphs: [
        'The ticket stores the primary contact and the fallback before the night starts. We try the primary and record the time. No answer moves to the fallback. No answer there stays on the ticket as failed contact, and the item is first on the handover. We do not downgrade the priority because nobody picked up.',
      ],
    },
    {
      heading: 'Recovery and handover',
      paragraphs: [
        'Recovery is the monitor state you defined, written on the ticket. The handover uses the same fields as the shift checklist: asset, ticket, impact, owner, evidence, next action, time zone, and acceptance by the receiving engineer.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Are the status names ConnectWise defaults?',
      answer: 'Treat them as names you configure. Boards differ. Map them on the scoping call rather than assuming this page matches your PSA.',
    },
    {
      question: 'Does this replace the service levels page?',
      answer: 'No. Service levels define the clocks. This runbook is the ConnectWise path for a severe ticket.',
    },
  ],
  cta: {
    heading: 'Download the escalation matrix',
    body: 'The CSV is the matrix with blank contacts. Fill the names before you rely on it.',
    label: 'Download the escalation matrix',
    href: '/downloads/connectwise-p1-escalation-matrix.csv',
    secondaryHref: '/connectwise-psa-noc',
    secondaryLabel: 'Read the PSA workflow',
  },
});

const hub = {
  path: '/resources',
  title: 'NOC Runbooks and Checklists for MSPs | NOC247',
  description: 'Runbooks, a shift handover checklist and a holiday change freeze for MSP NOC operations. Editable files sit on the relevant pages.',
  eyebrow: 'Resources',
  h1: 'NOC runbooks and checklists for MSP teams',
  lede: 'These pages are the operating notes: what may be done, how a freeze works, and what the next engineer must be able to read. They are not case studies.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'Resources', href: '/resources' },
  ],
  sections: [
    {
      heading: 'Start with the document you need this week',
      list: [
        '[Runbooks and SOP notes](/resources/noc-sop-library)',
        '[Holiday change freeze](/resources/msp-holiday-change-freeze-runbook)',
        '[Shift handover checklist](/resources/msp-shift-handover-checklist)',
        '[ConnectWise P1 escalation](/resources/connectwise-p1-escalation-runbook)',
        '[After-hours workload](/msp-engineer-burnout)',
        '[Backup failure flow](/msp-backup-monitoring)',
        '[Articles](/blog)',
      ],
    },
  ],
  faqs: [
    {
      question: 'Do I need an account to read these?',
      answer: 'No. The guidance is on the page. The editable files are direct downloads.',
    },
  ],
  cta: {
    heading: 'Book a 30-minute scoping call',
    body: 'If you want the notes applied to your monitors, bring one week of alerts or a single painful ticket.',
    label: 'Book a 30-minute scoping call',
    calendly: true,
  },
};

const burnout = {
  path: '/msp-engineer-burnout',
  title: 'Reduce After-Hours Load on MSP Engineers | NOC247',
  description: 'How to measure after-hours interruptions, separate incidents from repeat alerts, and choose tuning, hiring or external cover. Not a medical claim.',
  eyebrow: 'Workload',
  h1: 'Reduce the after-hours workload on your MSP engineers',
  lede: 'This page is about the queue, the rota and the alerts. It is not medical advice, and it does not claim that moving a queue fixes anyone’s health.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'After-hours workload', href: '/msp-engineer-burnout' },
  ],
  sections: [
    {
      heading: 'Measure the interruptions',
      paragraphs: [
        'Count pages and tickets outside the staffed day for one week. Record the hour, the device, and whether a person had to do something. A week is enough to see the shape. It is not a scientific study.',
      ],
    },
    {
      heading: 'Incidents and repeat alerts',
      paragraphs: [
        'Split the list into incidents that needed a decision, and repeats of a monitor you already know. Repeats are a tuning job. Incidents are a cover job. Mixing them makes the night look busier than the work was, or quieter than the real incidents were.',
      ],
    },
    {
      heading: 'Rota resilience',
      paragraphs: [
        'Write down how many people are on the rota and what happens when one of them is ill or on leave. If the answer is "the same person stays on the phone", the rota is the problem to solve, whether or not you later buy cover.',
      ],
    },
    {
      heading: 'Tuning, hiring or external cover',
      paragraphs: [
        'Tune the monitors that repeat and do not need a person. Hire when you want the work on your own payroll and you can staff the leave. External cover is the scoped queue on the managed NOC page, for the hours the rota cannot hold. Those are different decisions. The calculator shows the staffing arithmetic with your rates. It does not tell you which choice to make.',
      ],
    },
    {
      heading: 'Review one week of alerts',
      paragraphs: [
        'Use a simple worksheet: date, hour, customer, device, repeat or new, action taken, whether the morning desk still had to touch it. The after-hours alert audit is that review done on an export you send. It is not live coverage and it is not a trial of the NOC.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Will this stop people burning out?',
      answer: 'We cannot say that. We can take a defined queue in defined hours, which removes those alerts from the people who were holding the phone.',
    },
    {
      question: 'Is the audit a four-week trial?',
      answer: 'No. It is a review of one week of exported after-hours alerts.',
    },
  ],
  cta: {
    heading: 'Request the after-hours alert audit',
    body: 'The audit page explains the export, how the file is used, and what you get back.',
    label: 'Request the after-hours alert audit',
    href: '/free-alert-audit',
    secondaryHref: '/calculator',
    secondaryLabel: 'Compare staffing arithmetic',
  },
};

const leadGen = {
  path: '/msp-lead-generation',
  title: 'MSP Lead Generation | NOC247',
  description: 'A separate NOC247 offer for MSPs that want help reaching in-market buyers and being found for specific services. Scoped on a call. No meeting guarantee.',
  eyebrow: 'Other work',
  h1: 'Lead generation for MSPs, scoped separately from the NOC',
  lede: 'This is not the NOC service. Some MSPs also ask NOC247 to help them reach buyers who are already looking, and to tidy the public descriptions of the services they sell. What is included is agreed on a call. This page does not promise meetings or rankings.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'MSP lead generation', href: '/msp-lead-generation' },
  ],
  sections: [
    {
      heading: 'What the work can include',
      paragraphs: [
        'Two kinds of work show up in these conversations. One is outreach to companies that look as if they are reviewing IT providers, using signals you and we agree are fair to use. The other is making a specific service easier to understand on your own site and in the directories you already occupy. Both need your approval of the message and the list before anything is sent.',
      ],
    },
    {
      heading: 'What you still own',
      paragraphs: [
        'Your brand, your claims, and the decision to contact someone. We do not send outreach in your name without the copy and the audience being agreed. We do not invent reviews. Results from past campaigns are not published here because none have been approved for the page.',
      ],
    },
    {
      heading: 'How a quote starts',
      paragraphs: [
        'Tell us the service you sell, the country you sell it in, and whether you want outreach, site and directory work, or both. The NOC quote is a different conversation. You can book either from the contact page.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Is this included with NOC cover?',
      answer: 'No. It is quoted on its own. The NOC pages describe monitoring and ticket work.',
    },
    {
      question: 'Do you guarantee a number of meetings?',
      answer: 'No number is published, and none should be assumed from this page.',
    },
  ],
  cta: {
    heading: 'Talk through the scope',
    body: 'Use the contact form and say lead generation in the requirement, or book a scoping call and say the same at the start.',
    label: 'Contact the team',
    href: '/contact',
  },
};

module.exports = { library, holiday, handover, p1, hub, burnout, leadGen };
