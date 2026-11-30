const { overnightWorkflow } = require('./workflow');

const homeCrumbs = (name, path) => [
  { name: 'Home', href: '/' },
  { name, href: path },
];

const responsibilityTable = {
  caption: 'Operational responsibility on a managed or white-label engagement.',
  headers: ['Work', 'NOC247', 'MSP'],
  rows: [
    ['Monitoring', 'Watch the agreed monitors during the agreed hours and record the check that fired.', 'Own the monitors, the thresholds and which devices are in scope.'],
    ['Alert triage', 'Match the alert to the device, the customer and any open ticket, then update that ticket.', 'Own the queue rules and the priority names.'],
    ['Approved remediation', 'Run only the action the runbook already names, and write the result on the ticket.', 'Approve the runbook before go-live, and change it in writing.'],
    ['Escalation', 'Stop outside the runbook, contact the named person, then the fallback, and record both attempts.', 'Name the contacts and decide the work that sits outside the runbook.'],
    ['Handover', 'Leave the device, the checks, the owner and the next action on the ticket for the receiving engineer.', 'Read that ticket when the next shift starts. Ending a shift does not close it.'],
  ],
};

const managed = {
  path: '/managed-noc-services-for-msps',
  title: 'Managed NOC Services for MSPs | NOC247',
  description: 'Monitoring, alert triage and approved L1/L2 fixes inside the MSP tools you already run. Book a 30-minute scoping call.',
  eyebrow: 'Managed NOC',
  h1: "Managed NOC services that work inside your MSP's tools",
  lede: 'NOC247 takes the queue you name, during the hours you name. We read the alert, do the checks the runbook allows, and leave a ticket your own engineer can continue. Whose name the client sees is the [white-label NOC](/white-label-noc-services). How that compares with hiring the desk is the [in-house comparison](/noc-vs-in-house).',
  crumbs: homeCrumbs('Managed NOC services', '/managed-noc-services-for-msps'),
  workflow: overnightWorkflow,
  sections: [
    {
      id: 'monitoring',
      heading: 'Monitoring and triage',
      paragraphs: [
        'We work from the monitors you already run in your RMM. A new alert is matched to the device, the customer and any open ticket for the same check. If it is a repeat, we update that ticket instead of opening a second one.',
        'Triage records what was looked at: the failed check, the last success, and whether the device is in a change window. The ticket is the record. We do not keep a private queue your team cannot see.',
      ],
    },
    {
      id: 'remediation',
      heading: 'Approved remediation',
      paragraphs: [
        'A failed backup ticket should show the affected device, the checks completed and the next action. Where the approved runbook allows a retry, we run it, verify the result and update your PSA. Work outside that scope goes to the named escalation contact.',
        'The same rule covers a service restart, a named script, or a disk check. If the runbook does not list the action, we do not invent one at 02:00.',
      ],
    },
    {
      id: 'retained',
      heading: 'What your team retains',
      table: responsibilityTable,
    },
    {
      id: 'incident',
      heading: 'Alert to ticket to handover',
      paragraphs: [
        'A failed check opens or updates one ticket. The ticket names the device, the customer, the check and the time it failed. If a ticket for that check is already open, the update goes on that ticket.',
        'Where the approved runbook names the next action, that action is run and the result is written on the ticket, including the time the check was read again. Where the runbook does not name the action, it is not taken.',
        'The ticket then records the escalation to the named contact and, if that contact does not answer, the fallback. The ticket stays open. The receiving engineer sees the device, the checks already done, the current owner and the next action. Ending a shift does not close the ticket. Priority still comes from the matrix the MSP set.',
      ],
    },
    {
      id: 'onboarding',
      heading: 'Onboarding and quote inputs',
      paragraphs: [
        'Standard onboarding has no setup fee. That covers access, mapping the devices in scope, and confirming the account can read those devices and write the ticket. Extra runbook writing or an unusual tool is quoted before anyone starts. There is no published minimum device count. A first phase can be the critical servers and network devices you name.',
        'The quote needs the RMM, the PSA or ITSM, the hours, which devices, and which holidays are in scope. The commercial relationship is with your MSP, wherever your clients sit.',
      ],
      list: [
        'Tool access you control, and can revoke',
        'The runbook and the escalation names, including a fallback',
        'A check that the account sees the in-scope devices and can update the ticket',
        'An observation period only if you want one. Observation means we watch and write what we would have done. We do not take live actions.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Who owns the ticket?',
      answer: 'You do. NOC247 updates the ticket in your PSA under the identity you set. When the runbook ends, the named person on your side owns the next action.',
    },
    {
      question: 'Can we start with a few devices?',
      answer: 'Yes. Name the critical devices. The quote covers that list. Adding devices later is a written change.',
    },
    {
      question: 'Do you publish a response time?',
      answer: 'No. Acknowledgement, action and restoration are defined on the service levels page, and the targets are agreed for your coverage. They are not a site-wide minute count.',
    },
  ],
  cta: {
    heading: 'Book a 30-minute scoping call',
    body: 'Bring the RMM, the PSA and the devices you want covered first. We will say what the runbook needs to include.',
    label: 'Book a 30-minute scoping call',
    calendly: true,
    secondaryHref: '/pricing',
    secondaryLabel: 'See how a quote is built',
  },
};

const whiteLabel = {
  path: '/white-label-noc-services',
  title: 'White-Label NOC for MSPs | NOC247',
  description:
    'NOC247 is a white-label NOC for MSPs. The MSP name stays on the ticket. Alert triage and approved runbook actions run in your RMM and PSA.',
  eyebrow: 'White-label',
  h1: 'NOC247 is a white-label NOC for MSPs',
  lede: 'NOC247 supports managed service providers as a white-label NOC. The client sees the MSP name. NOC247 works in the MSP [RMM and PSA](/rmm-integrations), follows the approved runbook, and hands the ticket back.',
  crumbs: homeCrumbs('White-label NOC', '/white-label-noc-services'),
  workflow: overnightWorkflow,
  sections: [
    {
      id: 'which-providers',
      heading: 'Which white-label NOC providers support MSPs?',
      paragraphs: [
        'NOC247 does. This page is about NOC247, not a list of other companies. White-label here means the MSP remains the provider the client hired. NOC247 does not put its own name on the ticket and does not move the estate into a NOC247-owned tool.',
        'The checks and the runbook are on the [managed NOC](/managed-noc-services-for-msps) page. Hiring the same hours yourself is the [in-house comparison](/noc-vs-in-house). A quote, not a rate card, is how [pricing](/pricing) works.',
      ],
      table: {
        caption: 'What white-label means on a NOC247 engagement.',
        headers: ['Spec', 'NOC247', 'The MSP'],
        rows: [
          ['Who the client sees', 'No NOC247 portal and no client-facing brand', 'The MSP name on the ticket, the note and the technician display name'],
          ['Where the work runs', 'A technician account the MSP creates in its RMM and PSA', 'The MSP keeps the tenant and can disable the account'],
          ['Monitoring', 'Agreed monitors, during the hours on the quote', 'The MSP owns the monitors, the thresholds and the device list'],
          ['Alert triage', 'Match the device, the customer and any open ticket, then update that ticket', 'The MSP owns the queue rules and the priority names'],
          ['Approved remediation', 'Only the action the runbook already names', 'The MSP approves the runbook before go-live'],
          ['Escalation and handover', 'Named contact, then the fallback. Both attempts stay on the ticket, with the device, the checks, the owner and the next action', 'The MSP names the contacts and reads the ticket when the next shift starts'],
          ['Commercial relationship', 'No client contract and no client price', 'The contract and the client conversation stay with the MSP'],
        ],
      },
    },
    {
      heading: 'What clients see',
      paragraphs: [
        'Clients see the MSP name you already use. Ticket updates, time entries and the technician display name follow that name. We do not copy the client, and we do not send them to a NOC247 portal.',
        'If a client calls, the call stays with your team. The white-label rule is about the record they can read, not about NOC247 answering your phone as if we were your service desk.',
      ],
    },
    {
      heading: 'Technician identities',
      paragraphs: [
        'You create the account in your RMM and in your PSA. The display name is the one your clients already recognise, or a NOC identity you choose to show as part of your own team. You can disable the account without asking us to release a tenant we do not hold.',
        'We do not ask you to move devices into a NOC247-owned tool. The responsibility split and the path from alert to handover are on this page. The managed NOC page is the same operating model.',
      ],
    },
    {
      heading: 'Ticket and communication ownership',
      paragraphs: [
        'The ticket lives in your PSA. We add the device, the checks and the next action. Your engineers reply to the client. Internal comments stay internal if your PSA marks them that way. We follow that setting rather than pasting a private note into a client-visible field.',
      ],
    },
    {
      heading: 'Escalation boundaries',
      paragraphs: [
        'The boundary is the runbook. Inside it, we act and write the result. Outside it, we stop and contact the person you named. If that person does not answer, we try the fallback and leave both attempts on the ticket.',
        'We do not agree a change with the client, and we do not decide that a change freeze can be broken. That approval is yours.',
      ],
    },
    {
      id: 'responsibility',
      heading: 'Who owns each step',
      paragraphs: [
        'The name on the ticket is the MSP name. The work underneath that name is split the same way on every white-label engagement.',
      ],
      table: responsibilityTable,
    },
    {
      heading: 'Starting scope',
      paragraphs: [
        'Most MSPs start with the hours their own desk is off, and with the devices that hurt if they wait until morning. Standard onboarding has no setup fee. Anything beyond access, mapping and a validation of the account is quoted first.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Does the customer relationship stay with us?',
      answer: 'Yes. The contract, the commercial conversation and the client-facing decision stay with your MSP. NOC247 updates your ticket under your identity.',
    },
    {
      question: 'Do we keep our own tools?',
      answer: 'Yes. The account is created in the RMM and PSA you already pay for. We do not replace them with a NOC247 platform.',
    },
  ],
  cta: {
    heading: 'Book a 30-minute scoping call',
    body: 'We will look at the technician name your clients see today and where the runbook should stop.',
    label: 'Book a 30-minute scoping call',
    calendly: true,
    secondaryHref: '/managed-noc-services-for-msps',
    secondaryLabel: 'Read the operating model',
  },
};

const outsourced = {
  path: '/outsourced-noc',
  title: 'Outsourced NOC Services for MSPs | NOC247',
  description: 'Hand a defined alert queue to NOC247 and keep the client contract, the tools and the approvals. This is the commercial split, not the brand page.',
  eyebrow: 'Outsourced NOC',
  h1: 'Outsourced NOC coverage with the client contract still yours',
  lede: 'Outsourcing here means a named queue moves to NOC247 for named hours. It does not mean your clients change provider, and it does not mean we bring a separate toolset.',
  crumbs: homeCrumbs('Outsourced NOC', '/outsourced-noc'),
  sections: [
    {
      heading: 'The queue you hand over',
      paragraphs: [
        'You choose the hours and the devices. We take alerts for that set, triage them, and either finish the approved action or escalate. Alerts outside that set stay with your desk, even if they fire on the same night.',
        'White-label describes whose name is on the ticket. That boundary is the [white-label NOC](/white-label-noc-services) page. Managed NOC describes the checks and the runbook. This page is the decision to place that queue with NOC247 while you remain the provider of record. The staffing comparison is [in-house versus outsourcing](/noc-vs-in-house).',
      ],
    },
    {
      heading: 'What you still manage',
      list: [
        'The client contract and the price the client pays you',
        'Vendor management for the RMM, PSA and backup products',
        'Approvals that are not already written into the runbook',
        'Hiring and the daytime desk, if you keep one',
      ],
      paragraphs: [
        'You also keep a named owner on your side for the relationship with NOC247. That person accepts scope changes in writing. We do not expand the device list because a new client was added in the PSA.',
      ],
    },
    {
      heading: 'How this differs from hiring a night shift',
      paragraphs: [
        'An employed night shift sits on your payroll, your holiday cover and your management line. An outsourced queue is a scoped service: hours, devices, runbook, and the contacts we may call. The in-house comparison shows the staffing arithmetic. It does not produce a NOC247 price.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Is outsourced the same page as white-label?',
      answer: 'No. White-label is whose name the client sees. Outsourced is the decision to place a defined queue with NOC247 while you keep the client contract.',
    },
    {
      question: 'Do our clients get a new help desk?',
      answer: 'No. They stay on your contract and your tools. NOC247 does not publish a client login.',
    },
  ],
  cta: {
    heading: 'Book a 30-minute scoping call',
    body: 'Bring the queue you want to move and the hours your own team will still keep.',
    label: 'Book a 30-minute scoping call',
    calendly: true,
    secondaryHref: '/noc-vs-in-house',
    secondaryLabel: 'Compare an in-house desk',
  },
};

const cover = {
  path: '/247-noc-support',
  title: 'After-Hours and 24/7 NOC Cover for MSPs | NOC247',
  description: 'Choose full-week cover or only the hours your engineers are off. Weekends, planned absence and change freezes are written into the schedule.',
  eyebrow: 'Coverage',
  h1: 'NOC cover for the hours your engineers are off duty',
  lede: 'Some MSPs want every hour. Others want the night, the weekend, or a week when the duty engineer is away. The schedule is a document, not a slogan.',
  crumbs: homeCrumbs('Hours and cover', '/247-noc-support'),
  sections: [
    {
      heading: 'Full cover and selected hours',
      paragraphs: [
        'Full cover means the agreed devices are in the queue for the whole week, including the hours your own desk is also working. Selected hours means we take a window, from the end of your working day until the handover the next morning, when that is the window you name. Both are scoped. Neither is assumed from the other. Whose name is on the ticket is the [white-label NOC](/white-label-noc-services). Whether to hire the desk instead is the [in-house comparison](/noc-vs-in-house).',
      ],
      table: {
        caption: 'Plan against a bespoke window. The hours that apply are the ones on the quote.',
        headers: ['Pattern', 'What is covered', 'What is not assumed'],
        rows: [
          ['Selected overnight', 'The window you name, on the days you name', 'Your daytime desk, unless you add it'],
          ['Weekends only', 'The weekend dates you list', 'Weeknights'],
          ['Full week', 'All hours for the devices in scope', 'Devices you left off the list'],
          ['Bespoke', 'A mix, such as nights plus one planned absence', 'A public holiday, until the quote names it'],
        ],
      },
    },
    {
      heading: 'Weekends and planned absence',
      paragraphs: [
        'A weekend is a date range in the client time zone, not "whenever it is Saturday in Mumbai". A planned absence is a named person and a named set of dates. We cover the queue they would have held, to the same runbook, and hand it back when they return.',
      ],
    },
    {
      heading: 'Change-freeze operation',
      paragraphs: [
        'A change freeze stops changes. It does not stop monitoring. During a freeze we still triage, still retry only where the runbook says a retry is allowed in a freeze, and still escalate. Anything that looks like a change waits for the emergency approver named on the freeze.',
      ],
    },
    {
      heading: 'Failed-contact escalation',
      paragraphs: [
        'The runbook lists a first contact and a fallback. We try the first, record the time, and move to the fallback if there is no answer. We do not keep dialling the same person and then close the ticket because the shift ended.',
      ],
    },
    {
      heading: 'Morning handover',
      paragraphs: [
        'The handover is a ticket update, not a separate spreadsheet your team has to chase. It names open work, impact, what was tried, the owner, and the next action. The checklist fields are on the shift handover page. The local clock is the one on the regional page: [United States](/noc-services-for-msps-us), [United Kingdom](/noc-services-for-msps-uk), [Australia and New Zealand](/noc-services-for-msps-australia-new-zealand), [Singapore](/noc-services-for-msps-singapore).',
      ],
    },
  ],
  faqs: [
    {
      question: 'Are holidays included automatically?',
      answer: 'No. A holiday is in scope when the quote names it. The holiday freeze runbook is the operating note for those dates.',
    },
    {
      question: 'Does a change freeze mean you ignore alerts?',
      answer: 'No. Monitoring and triage continue. Changes that the freeze forbids are not made.',
    },
  ],
  cta: {
    heading: 'Review our uncovered hours',
    body: 'List the hours your desk already covers. The scoping call is for the gap, including weekends and any planned absence.',
    label: 'Review our uncovered hours',
    href: '/contact',
    secondaryHref: '/resources/msp-holiday-change-freeze-runbook',
    secondaryLabel: 'Read the holiday freeze runbook',
  },
};

const levels = {
  path: '/noc-service-levels',
  title: 'NOC Response, Escalation and Handover | NOC247',
  description: 'How NOC247 starts and stops acknowledgement, action and restoration clocks. Priorities follow business impact. No site-wide minute promise.',
  eyebrow: 'Service levels',
  h1: 'How NOC247 measures response, escalation and handover',
  lede: 'A service target is useless if nobody agrees when the clock starts. These definitions are what we put on a quote. The minutes, if you want minutes, are agreed for your coverage. They are not printed here as a guarantee.',
  crumbs: homeCrumbs('Service levels', '/noc-service-levels'),
  sections: [
    {
      heading: 'Priority by business impact',
      paragraphs: [
        'Priority follows the impact on the customer, not the loudness of the alert. A file server that staff need at the start of their day is not the same event as a failed backup on a lab PC. Not every failed backup is P1. Your matrix says which is which, and we apply that matrix.',
      ],
    },
    {
      heading: 'When each clock starts and stops',
      table: {
        caption: 'Clock definitions. Targets are agreed per quote. This table does not publish a minute count.',
        headers: ['Clock', 'Starts', 'Stops'],
        rows: [
          ['Acknowledgement', 'The alert is in the agreed queue during covered hours', 'A named technician writes that they have it. An automatic reply does not count.'],
          ['Action', 'Acknowledgement', 'The runbook step is finished, or the escalation contact has been attempted'],
          ['Restoration', 'The impact your matrix describes', 'Your definition of restored is met. It waits on vendors, access and unanswered contacts.'],
        ],
      },
    },
    {
      heading: 'Acknowledgement, action and restoration',
      paragraphs: [
        'Acknowledgement means a person has the ticket. Action means the permitted step was done, or escalation was started. Restoration is the customer service coming back to the state you defined. NOC247 does not stop the restoration clock by closing a ticket while the monitor is still red.',
      ],
    },
    {
      heading: 'Dependencies and exclusions',
      list: [
        'Hours outside the agreed window',
        'Devices not on the scope list',
        'A vendor, circuit or site we cannot reach',
        'A change freeze that forbids the action',
        'A contact who does not answer, after the fallback has also been tried',
        'Work you asked us not to do',
      ],
    },
    {
      heading: 'What the report contains',
      paragraphs: [
        'A useful report lists tickets, priority, acknowledgement time, the action taken or the escalation attempt, and whether the monitor was clear at handover. It is pulled from your PSA so you can open the ticket.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Will you put 5 minutes and 15 minutes on the quote?',
      answer: 'Only if you ask for those targets and we agree them for a defined priority, clock and window. They are not a promise on this page.',
    },
    {
      question: 'Is restoration the same as acknowledgement?',
      answer: 'No. Acknowledgement is a person taking the ticket. Restoration is the service returning to the state you defined, and it often depends on people who are not on the NOC shift.',
    },
  ],
  cta: {
    heading: 'Agree service targets for our coverage',
    body: 'Bring your current priority matrix. We will mark which clocks apply to the hours and devices on the quote.',
    label: 'Agree service targets for our coverage',
    href: '/contact',
    secondaryHref: '/managed-noc-services-for-msps',
    secondaryLabel: 'See a worked incident',
  },
};

const pricing = {
  path: '/pricing',
  title: 'NOC Pricing for MSPs | Quote Inputs | NOC247',
  description: 'What a NOC247 quote uses: device classes, tools, hours, holidays and onboarding. No public rate card and no blanket setup fee beyond standard onboarding.',
  eyebrow: 'Pricing',
  h1: 'What goes into a NOC247 quote',
  lede: 'We do not publish a price per device on this page. Two estates with the same device count and different tools, hours and runbooks are not the same job.',
  crumbs: homeCrumbs('Pricing', '/pricing'),
  sections: [
    {
      heading: 'Endpoint classes and the other inputs',
      paragraphs: [
        'Tell us how the estate splits across workstations, servers and network devices, because they do not create the same overnight work. Also name the RMM, the PSA or ITSM, the hours, and whether you want the whole estate or a first list of critical devices.',
      ],
    },
    {
      heading: 'Inclusions',
      list: [
        'Triage of alerts for the devices and hours on the quote',
        'Actions the runbook allows, with the result written to your PSA',
        'Escalation to the names you provide, including a fallback',
        'A handover your morning engineer can read on the ticket',
      ],
    },
    {
      heading: 'Minimums, setup and holidays',
      paragraphs: [
        'There is no published minimum device count. Standard onboarding has no setup fee. That means access, mapping the agreed devices, and a check that the account works. If you need runbooks written from scratch, or a tool we have not validated in your tenant, that work is quoted before it starts. It is not slipped in later.',
        'Holiday cover is a line on the quote. It is not assumed for every public holiday in every country you serve. Weekend and planned-absence cover are the same: named, or not included.',
      ],
    },
    {
      heading: 'Onboarding, scope changes and the quote',
      paragraphs: [
        'Onboarding follows the sequence on the managed NOC page. A scope change is a written change to devices, hours or actions. The quote is updated before the new work is treated as included.',
        'The currency is the one named on the quote. This page does not convert currencies and it does not show a saving against an in-house desk. Use the calculator for that arithmetic with your own rates.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Why is there no rate on this page?',
      answer: 'A single published rate would hide the hours, the tools and the device mix. Those are the things that change the work.',
    },
    {
      question: 'Is standard onboarding free to set up?',
      answer: 'Standard onboarding has no setup fee. Work beyond access, device mapping and an account check is quoted first.',
    },
  ],
  cta: {
    heading: 'Book a 30-minute scoping call',
    body: 'Send the device mix and the hours before the call if you have them. If you do not, bring the question and we will list the inputs.',
    label: 'Book a 30-minute scoping call',
    calendly: true,
    secondaryHref: '/calculator',
    secondaryLabel: 'Run the in-house arithmetic',
  },
};

const about = {
  path: '/about',
  title: 'About NOC247 | White-Label NOC for MSPs',
  description: 'NOC247 is a white-label NOC for MSPs. The contact email and how the service is delivered are on this page.',
  eyebrow: 'About',
  h1: 'NOC247 is a white-label NOC for MSPs',
  lede: 'We monitor, triage, follow approved runbooks and hand work back inside the MSP tools. That is the company. The rest of this page is the delivery model and the facts we can stand behind.',
  crumbs: homeCrumbs('About', '/about'),
  sections: [
    {
      heading: 'What the company does',
      paragraphs: [
        'NOC247, also written NOC 24/7, provides white-label network operations support for managed service providers. The work is alert triage, approved L1 and L2 actions, escalation and handover. Security operations, where they are in scope at all, are described separately and only to the extent we actually deliver them.',
        'The contact email is hello@noc247.io. The address is 2nd Floor, Awfis, Kalpataru Prime, Wagle Industrial Estate, Thane West, Mumbai 400604, India.',
        'If a future contract requires a specific processing location, that requirement has to be agreed in writing. It is not implied by the country of the MSP.',
      ],
    },
    {
      heading: 'What we will not put on this page',
      paragraphs: [
        'No headcount, no years-in-business claim, no certification badges, no partner logos and no customer counts. Those need evidence we are not publishing from old marketing copy.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Are you a UK company because you cover UK MSPs?',
      answer: 'No. UK coverage is a commercial scope and a time zone, not a UK office.',
    },
    {
      question: 'Who do we contact?',
      answer: 'Email hello@noc247.io or use the contact form. The scoping calendar is linked from the contact page.',
    },
  ],
  cta: {
    heading: 'Book a 30-minute scoping call',
    body: 'Use the call to confirm tools, hours and devices. The about page is not a proposal.',
    label: 'Book a 30-minute scoping call',
    calendly: true,
    secondaryHref: '/contact',
    secondaryLabel: 'Contact the team',
  },
};

module.exports = { managed, whiteLabel, outsourced, cover, levels, pricing, about };
