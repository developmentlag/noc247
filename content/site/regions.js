const { overnightWorkflow } = require('./workflow');

function region(page) {
  return {
    eyebrow: 'Coverage',
    crumbs: [
      { name: 'Home', href: '/' },
      { name: 'Coverage', href: '/247-noc-support' },
      { name: page.crumb, href: page.path },
    ],
    ...page,
  };
}

const uk = region({
  path: '/noc-services-for-msps-uk',
  title: 'White-Label NOC Support for UK MSPs | NOC247',
  description: 'Out-of-hours NOC for UK MSPs. We triage in your tools, follow your runbooks and hand the queue back before your desk opens. Engineers are in Mumbai.',
  h1: 'Out-of-hours NOC support for UK MSPs',
  lede: 'Your engineers finish the UK working day. The queue for the devices you name stays with NOC247 until the handover you set, including the nights and weekends on the quote. The people doing that work are based in Mumbai.',
  crumb: 'United Kingdom',
  workflow: overnightWorkflow,
  sections: [
    {
      id: 'uk-day',
      heading: 'Coverage around the UK working day',
      paragraphs: [
        'A typical UK desk runs through the afternoon and wants the queue picked up when the last engineer logs off. The quote states that clock in UK local time. Selected critical devices can be covered. You do not have to put every workstation on the first schedule.',
        '04:00 to 09:00 UK time is an example of a gap some MSPs ask about, because early backups and the first logons fail before the desk starts. It is a scoping question, not a default window we sell.',
      ],
    },
    {
      heading: 'Early morning and planned absence',
      paragraphs: [
        'An early-morning option means we stay on the queue until your first engineer accepts the handover, which may be later than 08:00 on a Monday. A planned absence is a named person and a set of dates, covered to the same runbook, then handed back.',
      ],
    },
    {
      heading: 'Europe and London clock changes',
      paragraphs: [
        'The UK moves between GMT and BST. A handover agreed as 08:00 UK local time stays 08:00 on the clock your desk uses, including the mornings the clocks change. We do not silently pin it to UTC and surprise the desk. If you want the window pinned to UTC, the quote says that instead.',
        'Clients in Ireland or continental Europe can sit on the same contract. Their local holiday is not a UK bank holiday. Each calendar is named, or it is not in scope.',
      ],
    },
    {
      heading: 'RMM and PSA permissions',
      paragraphs: [
        'The account is one you create in the RMM and the PSA, with the organisations and boards in scope. We can read the devices on the list and write the ticket. Wider rights are not requested on the night they are missing. Tool pairings are on the RMM and PSA hub.',
      ],
    },
    {
      id: 'delivery',
      heading: 'Where the work is delivered, and the commercial scope',
      paragraphs: [
        'Engineers are based in Mumbai, India. A UK MSP is a commercial scope and a set of clocks, not a UK engineering team. The commercial scope is the devices, the hours and the holidays written on the quote. UK bank holidays are covered only when that quote says so, and the nations differ: England, Scotland, Wales and Northern Ireland do not share one list.',
      ],
      table: {
        caption: 'Labelled example schedule, not a client rota. Times are UK local.',
        headers: ['Window', 'Who holds the queue', 'Handover'],
        rows: [
          ['08:00 to 18:00, Monday to Friday', 'Your desk', 'You send open work before 18:00'],
          ['18:00 to 08:00, weeknights', 'NOC247, for devices on the quote', 'Ticket update by 08:00'],
          ['Weekend dates named on the quote', 'NOC247', 'Monday 08:00 acceptance'],
          ['A UK bank holiday named on the quote', 'NOC247', 'Next staffed morning'],
        ],
      },
      note: 'Sample 09:00 handover: the ticket for a failed backup names the device, the retry result, the owner and the next action. Your engineer accepts it by writing their name and the time. Until that line exists, the item is not treated as received.',
    },
  ],
  faqs: [
    {
      question: 'Can you cover only our critical servers?',
      answer: 'Yes. Name the devices. The rest of the estate stays with your team until you add it in writing.',
    },
    {
      question: 'Do you include every UK bank holiday at the same price?',
      answer: 'No. Bank holiday cover is a line on the quote. It is not a standing inclusion, and the holiday list has to say which nation.',
    },
    {
      question: 'Are the engineers in the UK?',
      answer: 'No. Engineers are based in Mumbai. The ticket is still updated in your PSA under your brand.',
    },
  ],
  cta: {
    heading: 'Review our UK coverage window',
    body: 'Bring the time your desk stops, the devices that cannot wait, and any bank holidays you want priced.',
    label: 'Review our UK coverage window',
    href: '/contact',
    secondaryHref: '/247-noc-support',
    secondaryLabel: 'See how hours are scoped',
  },
});

const us = region({
  path: '/noc-services-for-msps-us',
  title: 'White-Label NOC Coverage for US MSPs | NOC247',
  description: 'NOC coverage for US MSPs in the client time zone you name. Holidays and hours are on the quote. Engineers are based in Mumbai.',
  h1: 'White-label NOC coverage for US MSPs',
  lede: 'A US MSP often has clients in more than one time zone and a desk that stops in one of them. The quote picks the zone that matters for handover, and the devices that are in scope.',
  crumb: 'United States',
  sections: [
    {
      heading: 'Client time zones',
      paragraphs: [
        'Eastern, Central, Mountain and Pacific are not one overnight. If your desk stops at 18:00 Eastern, a Pacific client is still in the working afternoon. The schedule says which zone the handover uses. We do not guess from the billing address.',
      ],
    },
    {
      heading: 'Holidays and windows',
      paragraphs: [
        'US federal holidays, and any state holiday you care about, are included only when the quote names them. A window can be nights, weekends, a full week, or a week when a technician is on leave. Selected critical devices are a valid first list.',
      ],
    },
    {
      heading: 'RMM and PSA workflow',
      paragraphs: [
        'The work runs in your RMM and your PSA. ConnectWise, NinjaOne, Datto, Halo, N-able, Auvik and Kaseya each have a workflow page where the product is one we already describe. The account is yours. We do not claim a US office to sit closer to the tenant.',
      ],
    },
    {
      heading: 'Actual delivery',
      paragraphs: [
        'Engineers are based in Mumbai. A ticket updated during a US night was written by that team. The published address is the Mumbai address on the About page.',
      ],
    },
    {
      heading: 'Commercial scope',
      paragraphs: [
        'The commercial scope is hours, devices, approved actions and named holidays. Standard onboarding has no setup fee. Currency is the one on the quote. Nothing on this page is a rate.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Do you cover only the East Coast night?',
      answer: 'If that is the window you name. Other zones are added only when the schedule says so.',
    },
    {
      question: 'Are US holidays included by default?',
      answer: 'No. Name them on the quote.',
    },
  ],
  cta: {
    heading: 'Book a 30-minute scoping call',
    body: 'Tell us the time zone of the desk that must receive the handover.',
    label: 'Book a 30-minute scoping call',
    calendly: true,
    secondaryHref: '/rmm-integrations',
    secondaryLabel: 'Map the tools',
  },
});

const anz = region({
  path: '/noc-services-for-msps-australia-new-zealand',
  title: 'After-Hours NOC for Australian and New Zealand MSPs | NOC247',
  description: 'After-hours NOC for MSPs in Australia and New Zealand. Sydney, Perth and Auckland clocks are worked out on the quote. No local office.',
  h1: 'After-hours NOC coverage for Australian and New Zealand MSPs',
  lede: 'Australia is not one time zone, and New Zealand is not an Australian zone with a different name. The handover is a local morning for the desk that will read it. Engineers are based in Mumbai. There is no Sydney, Perth or Auckland office.',
  crumb: 'Australia and New Zealand',
  sections: [
    {
      heading: 'Time zones',
      paragraphs: [
        'A checked clock example, not a client handover we have published: 08:00 in Sydney during AEST (UTC+10) is 03:30 in Mumbai (IST, UTC+5:30). 08:00 in Perth (AWST, UTC+8, no daylight saving) is 05:30 IST. 08:00 in Auckland during NZST (UTC+12) is 01:30 IST, and during NZDT (UTC+13) it is 00:30 IST. The quote names the local handover. These conversions are the planning check.',
      ],
    },
    {
      heading: 'Daylight saving',
      paragraphs: [
        'Sydney and Auckland observe daylight saving on different calendars. Perth does not. A handover written as 08:00 local time stays 08:00 local when the clocks change. A handover written as a fixed UTC instant will move on the wall clock. The quote says which one you want.',
      ],
    },
    {
      heading: 'Holiday ownership',
      paragraphs: [
        'State holidays in Australia and national or regional holidays in New Zealand are yours to list. We do not assume a single ANZ holiday pack is included. The MSP owns the calendar because you know which clients are actually closed.',
      ],
    },
    {
      heading: 'Local morning handovers',
      paragraphs: [
        'The morning note is in the PSA, in the time zone of the receiving desk. It names the device, the checks, the owner and the next action. A Perth desk and a Sydney desk do not share a morning if both need a handover. Say so if both do.',
      ],
    },
    {
      heading: 'Quote scope',
      paragraphs: [
        'Scope is devices, hours, tools and the holidays you listed. Standard onboarding has no setup fee. Delivery stays in Mumbai. Serving an Australian or New Zealand MSP is a commercial scope, not a local team.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Do you have an Australian or New Zealand office?',
      answer: 'No. Engineers are based in Mumbai.',
    },
    {
      question: 'Can one schedule cover Sydney and Perth?',
      answer: 'Only if the quote lists both handovers. Their mornings are not the same instant.',
    },
  ],
  cta: {
    heading: 'Book a 30-minute scoping call',
    body: 'Name the city of the desk that reads the morning ticket.',
    label: 'Book a 30-minute scoping call',
    calendly: true,
    secondaryHref: '/pricing',
    secondaryLabel: 'See the quote inputs',
  },
});

const sg = region({
  path: '/noc-services-for-msps-singapore',
  title: 'White-Label NOC Coverage for Singapore MSPs | NOC247',
  description: 'White-label NOC for Singapore MSPs. SGT hours, ticket ownership and Mumbai delivery are explicit. No Singapore office.',
  h1: 'White-label NOC coverage for Singapore MSPs',
  lede: 'Singapore works a single time zone, SGT, all year. The useful question is which hours your desk already covers, and which devices in the region should be on our queue when you are off.',
  crumb: 'Singapore',
  sections: [
    {
      heading: 'Singapore hours',
      paragraphs: [
        'SGT is UTC+8 and does not use daylight saving. A desk that works 09:00 to 18:00 SGT leaves a long out-of-office window. 09:00 SGT is 06:30 IST. The handover time on the quote is written in SGT so your morning engineer is not converting it.',
      ],
    },
    {
      heading: 'Regional estates',
      paragraphs: [
        'Some Singapore MSPs also support devices in Malaysia or elsewhere in the region. Those devices are in scope only when they are on the list. A regional estate is not automatically covered because the contract is signed in Singapore.',
      ],
    },
    {
      heading: 'Ticket ownership',
      paragraphs: [
        'The ticket sits in your PSA, under your brand. We own it while the runbook action is in progress. You own the client conversation and any approval the runbook does not already contain.',
      ],
    },
    {
      heading: 'Delivery and access',
      paragraphs: [
        'Engineers are based in Mumbai. There is no Singapore office. Access is an account in your RMM and PSA, which you can revoke. If a client requires data to stay in a named region, that constraint has to be agreed before onboarding. It is not implied here.',
      ],
    },
    {
      heading: 'Quote scope',
      paragraphs: [
        'The quote lists devices, hours, tools and any public holidays you want included. Standard onboarding has no setup fee. Currency is named on the quote.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Do you have staff in Singapore?',
      answer: 'No. Delivery is from Mumbai. The ticket is still in your PSA.',
    },
    {
      question: 'Are Singapore public holidays included?',
      answer: 'Only when the quote names them.',
    },
  ],
  cta: {
    heading: 'Book a 30-minute scoping call',
    body: 'Bring the SGT hours your desk already covers and the devices that cannot wait until morning.',
    label: 'Book a 30-minute scoping call',
    calendly: true,
    secondaryHref: '/white-label-noc-services',
    secondaryLabel: 'Read the white-label boundary',
  },
});

const enterprise = region({
  path: '/enterprise-noc-services',
  title: 'Outsourced NOC for Enterprise IT Teams | NOC247',
  description: 'Outsourced NOC coverage for an internal IT team: asset scope, your ITSM, delivery conditions, governance and transition. A different buyer from an MSP.',
  h1: 'Outsourced NOC coverage for enterprise IT teams',
  lede: 'This page is for an internal IT team that wants a defined set of assets watched outside its own shift. It is not the MSP white-label offer with the word enterprise added.',
  crumb: 'Enterprise IT',
  sections: [
    {
      heading: 'Service and asset scope',
      paragraphs: [
        'Scope is a list of services and assets, not a logo wall of clients. You name the business services, the monitoring source, and what "this can wait until morning" means. Anything off the list is not worked, even if it pages the same tool.',
      ],
    },
    {
      heading: 'ITSM ownership',
      paragraphs: [
        'The incident stays in your ITSM. ServiceNow is the workflow we describe for that. We do not bring a separate ticketing product and ask your major-incident bridge to look at it. Assignment groups and clocks are yours.',
      ],
    },
    {
      heading: 'Delivery requirements',
      paragraphs: [
        'Engineers are based in Mumbai. You provide remote access, the role, and a named bridge contact. If your policy forbids access from India, say that before a quote. We will not imply a local presence to get around it.',
      ],
    },
    {
      heading: 'Governance and reporting',
      paragraphs: [
        'Runbook changes go through the owner you name. A monthly note lists incidents we touched, the action or the escalation, and anything the runbook could not finish. It is not a maturity score and it is not a compliance certificate.',
      ],
    },
    {
      heading: 'Transition',
      paragraphs: [
        'Transition is access, a check that the role can update an incident, an observation period if you want one, then the agreed hours. Observation is watch and record only. Standard onboarding has no setup fee. A formal transition plan beyond that is quoted before it starts.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Is this the MSP white-label service?',
      answer: 'No. MSP pages assume your clients and your brand. This page assumes your own users and your own ITSM.',
    },
    {
      question: 'Do you provide a major-incident commander?',
      answer: 'No. We update the incident and escalate to the bridge contact you name. Command of the bridge stays with you.',
    },
  ],
  cta: {
    heading: 'Book a 30-minute scoping call',
    body: 'Bring the asset list and the ITSM. We will say what has to be true before a quote is honest.',
    label: 'Book a 30-minute scoping call',
    calendly: true,
    secondaryHref: '/servicenow-noc-support',
    secondaryLabel: 'Read the ServiceNow workflow',
  },
});

module.exports = { uk, us, anz, sg, enterprise };
