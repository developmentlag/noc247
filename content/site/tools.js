const home = (name, path) => [
  { name: 'Home', href: '/' },
  { name: 'Tools', href: '/rmm-integrations' },
  { name, href: path },
];

const matrixNote = 'Connection method is a technician account in your tenant. Write-back is a ticket update in the PSA or ITSM you name. Nothing in this matrix is a vendor partnership, a resale right, or a lab test with a published date. Each pairing is checked in your tenant during onboarding.';

const hub = {
  showFlow: true,
  path: '/rmm-integrations',
  title: 'RMM & PSA NOC Support for MSPs | NOC247',
  description: 'How NOC247 works in your RMM and your ticketing system: account, permissions, alert ownership and where the ticket is written.',
  eyebrow: 'Tools',
  h1: 'NOC support in your RMM and ticketing tools',
  lede: 'The RMM is where the alert is born. The PSA or ITSM is where the work is owned. NOC247 needs an account in both, with only the rights the runbook uses. That account is how the [white-label NOC](/white-label-noc-services) stays inside the MSP tenant.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'Tools', href: '/rmm-integrations' },
  ],
  sections: [
    {
      heading: 'Monitoring and ticketing',
      paragraphs: [
        'Monitoring tells us a check failed. Ticketing tells your engineer what was done. We do not treat the RMM as the system of record for ownership, and we do not assume the RMM has a ticketing module you want us to use.',
        'NinjaOne is an RMM. ConnectWise Automate is an RMM. ConnectWise PSA, which many teams still call Manage, is the ticketing system. HaloPSA is a PSA. ServiceNow is ITSM, not a PSA. Datto RMM is not Datto backup.',
      ],
    },
    {
      id: 'matrix',
      heading: 'Compatibility matrix',
      note: matrixNote,
      table: {
        caption: 'Reviewed 28 November 2026. Validation date means the date we confirmed it in a specific tenant. That date is per MSP, so the column says so.',
        headers: ['Product', 'Kind', 'Connection', 'Write-back', 'Prerequisite', 'Validation'],
        rows: [
          ['NinjaOne', 'RMM', 'Technician account in your tenant', 'The PSA you name. Ninja ticketing is not assumed.', 'Organisation mapping and the scripts you allow', 'Per tenant, at onboarding'],
          ['Datto RMM', 'RMM', 'Technician account in your tenant', 'Autotask or another PSA you name', 'Site and device mapping, components you allow', 'Per tenant, at onboarding'],
          ['ConnectWise Automate', 'RMM', 'User in your Automate instance', 'ConnectWise PSA or another PSA', 'Monitors and scripts you allow', 'Per tenant, at onboarding'],
          ['ConnectWise PSA', 'PSA', 'Member with the boards you name', 'Notes and time on your ticket', 'Board, status and priority names', 'Per tenant, at onboarding'],
          ['HaloPSA', 'PSA', 'Agent on the queues you name', 'Public or private notes as you configure', 'Asset and customer mapping', 'Per tenant, at onboarding'],
          ['N-able N-central or N-sight', 'RMM', 'Account in the product you actually run', 'The PSA you name', 'Which console, which sites', 'Per tenant, at onboarding'],
          ['Auvik', 'Network monitoring', 'User in your Auvik account', 'The PSA you name', 'The RMM still holds servers and backup jobs', 'Per tenant, at onboarding'],
          ['Kaseya VSA', 'RMM', 'User in your VSA', 'The PSA you name', 'Agent groups and procedures you allow', 'Per tenant, at onboarding'],
          ['ServiceNow', 'ITSM', 'A role in your instance. No NOC247 connector.', 'Incident updates in your instance', 'Your licences, your assignment groups', 'Per instance, at onboarding'],
        ],
      },
    },
    {
      heading: 'Alert-to-ticket ownership',
      paragraphs: [
        'The alert stays attached to the device that fired it. The ticket has one owner. While the action is inside the runbook, the NOC technician is the owner. When the runbook stops, ownership moves only after the named person has been told, and the ticket says so.',
      ],
    },
    {
      heading: 'Permissions and licences',
      paragraphs: [
        'You own the licences. We use an account you create. If the action needs a right you have not granted, we escalate rather than asking for a wider role on the night. We do not claim a native integration, an API product, or a tested combination beyond the tenant we have just checked with you.',
      ],
    },
    {
      heading: 'Tool walkthroughs',
      paragraphs: [
        'Each product page below is the workflow for that product. The hub is the map. If your stack is a pair, say Auvik plus NinjaOne, read both pages and name the pair on the call.',
      ],
      list: [
        '[NinjaOne](/ninjaone-noc)',
        '[Datto RMM](/datto-rmm-noc)',
        '[ConnectWise Automate](/connectwise-noc)',
        '[ConnectWise PSA](/connectwise-psa-noc)',
        '[HaloPSA](/halo-psa-noc)',
        '[N-able](/n-able-noc)',
        '[Auvik](/auvik-noc)',
        '[Kaseya VSA](/kaseya-noc)',
        '[ServiceNow](/servicenow-noc-support)',
      ],
    },
  ],
  faqs: [
    {
      question: 'Do you support every RMM from one generic page?',
      answer: 'No. The product pages describe the account, the handoff and the exceptions. Atera and other tools not listed are confirmed on the scoping call before we describe a workflow.',
    },
    {
      question: 'Is a logo on this page a partnership?',
      answer: 'There are no partner logos here. Working inside a tool you already own is not a vendor partnership and not a resale agreement.',
    },
  ],
  cta: {
    heading: 'Map our tool workflow',
    body: 'Name the RMM and the ticketing system. We will say which account is required and what we will not assume.',
    label: 'Map our tool workflow',
    href: '/contact',
    secondaryHref: '/managed-noc-services-for-msps',
    secondaryLabel: 'Read the operating model',
  },
};

function toolPage(config) {
  return {
    eyebrow: 'Tool workflow',
    showFlow: true,
    flowTool: config.flowTool || config.crumb,
    crumbs: home(config.crumb, config.path),
    cta: {
      heading: config.ctaHeading,
      body: config.ctaBody,
      label: config.ctaLabel,
      calendly: Boolean(config.calendly),
      href: config.ctaHref || '/contact',
      secondaryHref: '/rmm-integrations',
      secondaryLabel: 'Back to the tool hub',
    },
    ...config,
  };
}

const ninja = toolPage({
  path: '/ninjaone-noc',
  title: 'NinjaOne NOC Services for MSPs | NOC247',
  description: 'After-hours NOC work inside your NinjaOne tenant: technician account, approved checks, and a handoff to the PSA you choose.',
  h1: '24/7 white-label NOC support inside your NinjaOne environment',
  lede: 'The devices stay in your NinjaOne tenant. We use an account you create, follow the checks you have approved, and write the outcome to the PSA you actually use.',
  crumb: 'NinjaOne',
  ctaHeading: 'Book a NinjaOne workflow scoping call',
  ctaBody: 'Have the organisation list and the PSA name ready. We will not assume NinjaOne is also your ticketing system.',
  ctaLabel: 'Book a NinjaOne workflow scoping call',
  calendly: true,
  sections: [
    {
      heading: 'Technician account and customer mapping',
      paragraphs: [
        'You create a technician in your tenant and map it to the organisations in scope. Policies and groups stay yours. We do not re-enrol devices into a NOC247 tenant, because we do not operate one.',
      ],
    },
    {
      heading: 'Approved checks and scripts',
      paragraphs: [
        'The runbook names the conditions we may act on and the scripts we may run. A script that is not on that list is not run because it happens to exist in the tenant. The result, pass or fail, goes on the ticket.',
      ],
    },
    {
      heading: 'Chosen PSA handoff',
      paragraphs: [
        'NinjaOne is the RMM on this page. The ticket is written in HaloPSA, ConnectWise PSA, Autotask, or another system you name. If you want the note inside NinjaOne as well, say so. We do not assume Ninja ticketing is the system your morning engineer reads.',
      ],
    },
    {
      heading: 'Patch and backup exceptions',
      paragraphs: [
        'Patch windows and backup jobs are exceptions you write down. A failed backup can be retried only where the runbook says so. A patch failure during a freeze is escalated, not retried as a change. The backup flow is described on the backup monitoring page.',
      ],
    },
    {
      heading: 'Onboarding validation',
      paragraphs: [
        'Before go-live we check three things in your tenant: the account can see the organisations in scope, it can run one approved script on a device you pick, and it can create or update a ticket in the PSA. That check is the validation. There is no separate NinjaOne certification claim on this page.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Do you need your own NinjaOne tenant?',
      answer: 'No. The work runs in the MSP tenant. Devices are not moved.',
    },
    {
      question: 'Are you a NinjaOne partner?',
      answer: 'This page does not claim a partner badge, a resale right, or a private API.',
    },
  ],
});

const datto = toolPage({
  path: '/datto-rmm-noc',
  title: 'Datto RMM NOC Services for MSPs | NOC247',
  description: 'After-hours NOC inside your Datto RMM: device mapping, approved components and quick jobs, and a PSA handoff. Datto backup is a separate role.',
  h1: 'After-hours NOC support inside your Datto RMM',
  lede: 'Datto RMM is the console we read. The ticket is written in the PSA you use. Datto backup is a different product, and the runbook says which console holds the job we are allowed to touch.',
  crumb: 'Datto RMM',
  ctaHeading: 'Scope our Datto coverage',
  ctaBody: 'Start with the sites and the critical servers or network devices. Autotask is a common PSA beside Datto RMM. It is not a requirement.',
  ctaLabel: 'Scope our Datto coverage',
  calendly: true,
  sections: [
    {
      heading: 'Device and customer mapping',
      paragraphs: [
        'Sites and devices stay in your Datto RMM account. The account we use is limited to the sites on the quote. A device that is not on the list can still alert. We do not work it until you add it.',
      ],
    },
    {
      heading: 'Approved components and quick jobs',
      paragraphs: [
        'Components and quick jobs are the actions. The runbook names which component may run, on which device class, and what a good result looks like. A component that is merely present in the account is not an approval.',
      ],
    },
    {
      heading: 'Patch and backup exceptions',
      paragraphs: [
        'Patch policy exceptions and backup exceptions are written per site. Datto RMM may show that a monitor failed. The backup job itself may live in Datto BCDR or another backup product. We open the console the runbook names. We do not treat "Datto" as one product with one set of buttons.',
      ],
    },
    {
      heading: 'Autotask or another PSA',
      paragraphs: [
        'If you use Autotask, the ticket is an Autotask ticket with the device, the component result and the next action. If you use a different PSA, the ticket goes there instead. The RMM note is not a substitute for the PSA your morning desk reads.',
      ],
    },
    {
      heading: 'Critical-device onboarding',
      paragraphs: [
        'A first phase can be the critical servers and network devices. We validate that the account sees those devices, that one approved component runs on a device you pick, and that the PSA ticket lands on the right queue. Standard onboarding has no setup fee. Wider runbook writing is quoted first.',
      ],
      note: 'A firewall at Site A goes offline at 22:40. The ticket names the site, the device and the monitor. The runbook allows a WAN check and nothing else. The WAN check fails. We call the named contact, then the fallback. The morning engineer sees both attempts and the current down state. The ticket is not closed.',
    },
  ],
  faqs: [
    {
      question: 'Must we use Autotask?',
      answer: 'No. Autotask is a common pairing. The PSA on the quote is the one your team already works in.',
    },
    {
      question: 'Can we start with critical servers and network devices?',
      answer: 'Yes. Name them. Workstations and the rest of the estate stay out until you add them in writing.',
    },
  ],
});

const automate = toolPage({
  path: '/connectwise-noc',
  title: 'ConnectWise Automate NOC Services | NOC247',
  description: 'White-label NOC work in ConnectWise Automate: monitors, approved scripts, patch and backup exceptions, and a separate PSA handoff.',
  h1: 'White-label NOC support in ConnectWise Automate',
  lede: 'Automate is the RMM. It is not the PSA. Monitors and scripts live here. The ticket your service manager reads is written in ConnectWise PSA or in another PSA you name.',
  crumb: 'ConnectWise Automate',
  ctaHeading: 'Book a 30-minute scoping call',
  ctaBody: 'We will separate the Automate monitors from the PSA boards before talking about hours.',
  ctaLabel: 'Book a 30-minute scoping call',
  calendly: true,
  sections: [
    {
      heading: 'Monitors and device context',
      paragraphs: [
        'We read the monitor that fired, the device, the client, and the last time that monitor was healthy. Remote background is used when the runbook allows it. We do not browse a machine because the monitor was noisy.',
      ],
    },
    {
      heading: 'Approved scripts',
      paragraphs: [
        'Scripts run only when the runbook names the script and the condition. A script in the shared script folder is not an approval. The ticket records the script name and the output you asked us to keep.',
      ],
    },
    {
      heading: 'Patch and backup exceptions',
      paragraphs: [
        'Patch windows and backup jobs are exceptions, not a default right to remediate. A missed patch during a change freeze is escalated. A failed backup is retried only if the runbook for that client says a retry is allowed.',
      ],
    },
    {
      heading: 'PSA handoff',
      paragraphs: [
        'The handoff is a ConnectWise PSA ticket when that is your system, with the Automate monitor result in the note. If your PSA is Halo or something else, the handoff goes there. The Automate ticket screen is not assumed to be the place your engineers work.',
      ],
    },
    {
      heading: 'Onboarding',
      paragraphs: [
        'Onboarding checks the user can see the clients in scope, run one approved script, and open a ticket on the right board. Standard onboarding has no setup fee. We do not claim a ConnectWise partnership on this page.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Is Automate the same as ConnectWise PSA?',
      answer: 'No. Automate holds monitors and scripts. ConnectWise PSA holds boards, priorities and the service clock. They are separate products, even in the same suite.',
    },
    {
      question: 'Will you replace our ConnectWise stack?',
      answer: 'No. The work runs inside the instances you already operate.',
    },
  ],
});

const cwPsa = toolPage({
  path: '/connectwise-psa-noc',
  title: 'ConnectWise PSA NOC Support | NOC247',
  description: 'How NOC247 handles tickets in ConnectWise PSA: boards, priorities, notes, time and the escalation back to your team. Automate is a different page.',
  h1: 'NOC ticket handling in your ConnectWise PSA workflow',
  lede: 'This page is the ticket. The RMM, often Automate, is where the alert was detected. ConnectWise PSA is where ownership, priority and the service clock live.',
  crumb: 'ConnectWise PSA',
  ctaHeading: 'Map our ConnectWise ticket workflow',
  ctaBody: 'Bring the board names and the status you want used when we are working, when we are waiting on you, and when the handover is ready.',
  ctaLabel: 'Map our ConnectWise ticket workflow',
  calendly: true,
  sections: [
    {
      heading: 'Boards and ownership',
      paragraphs: [
        'You name the board and the member. A ticket is ours only while the runbook action is in progress. It moves to your queue when we escalate or when the handover window starts. Ownership is a member on the ticket, not the word "NOC" in a summary.',
      ],
    },
    {
      heading: 'RMM alert enrichment',
      paragraphs: [
        'The note carries the RMM source, the device, the check, and the step already tried. If the source is Automate, the note says so. If the source is another RMM, the note says that instead. We do not paste a raw alert with no next action.',
      ],
    },
    {
      heading: 'Priorities and service clocks',
      paragraphs: [
        'Your priorities and your SLA clocks are the ones configured on the board. We set the priority your matrix requires. We do not start a clock by sending an automatic acknowledgement. Clock definitions are on the service levels page. The minutes are yours to set.',
      ],
    },
    {
      heading: 'Notes and time records',
      paragraphs: [
        'Discussion notes and internal notes follow the flags you use today. Time entries use the work role and the agreement you specify, or we do not enter time. We will not guess a billing code.',
      ],
    },
    {
      heading: 'Escalations and handovers',
      paragraphs: [
        'Escalation sets the owner, the status you reserve for "waiting on our team", and the phone or SMS path in the runbook. The morning handover is a note with open work, impact, evidence and the next action. The ConnectWise P1 runbook uses the same fields. Status names there are the ones you configure on the board.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Do you work in Manage as well as PSA?',
      answer: 'ConnectWise Manage is the former name of the PSA product many teams still say out loud. The workflow on this page is that ticketing system. Automate is the RMM page.',
    },
    {
      question: 'Can you see client-visible notes and internal notes?',
      answer: 'We use the note type you tell us to use. A private escalation note should not be the note the client receives.',
    },
  ],
});

const halo = toolPage({
  path: '/halo-psa-noc',
  title: 'HaloPSA NOC Support for MSPs | NOC247',
  description: 'NOC ticket handling that follows your HaloPSA queues, assets and private notes, with the RMM connection named separately from any Halo partnership.',
  h1: 'NOC support that follows your HaloPSA workflow',
  lede: 'HaloPSA is the system of record for the ticket. The RMM is where the alert fired. We follow your queues and your note visibility. A working account is not a Halo partnership and not a resale agreement.',
  crumb: 'HaloPSA',
  ctaHeading: 'Scope our HaloPSA handover',
  ctaBody: 'We will confirm the queue, the private-note setting, and which RMM is allowed to open the ticket.',
  ctaLabel: 'Scope our HaloPSA handover',
  calendly: true,
  sections: [
    {
      heading: 'Asset and customer mapping',
      paragraphs: [
        'The ticket is raised against the Halo asset and customer you already use. If the RMM device and the Halo asset do not match, we stop and say so. We do not invent a customer record to keep the queue moving.',
      ],
    },
    {
      heading: 'Supported RMM connection',
      paragraphs: [
        'A common pair is NinjaOne for the alert and HaloPSA for the ticket. Datto RMM, Automate, N-able or Kaseya can be the RMM instead. The connection is an account in each product. We do not publish a Halo marketplace app or a native connector.',
      ],
    },
    {
      heading: 'Queue ownership and private notes',
      paragraphs: [
        'You name the queue and the agent. Private notes hold the escalation detail and the checks. The client-visible update, if you want one at all, is a separate sentence you have approved. We do not put the on-call phone number in a client-visible note.',
      ],
    },
    {
      heading: 'Escalation and handover',
      paragraphs: [
        'Escalation assigns the ticket to your team and records the contact attempt. The handover lists open tickets, impact, evidence and the next action, in the time zone of the desk that is about to start.',
      ],
    },
    {
      heading: 'Access validation',
      paragraphs: [
        'Before go-live the agent must open one in-scope asset, add a private note, and assign a ticket to your queue. That is the validation. Compatibility, resale and an official partnership are three different facts. This page claims only the first, and only after that check.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Are you a Halo partner?',
      answer: 'No partnership or resale claim is made here. We work in the Halo instance you licence.',
    },
    {
      question: 'Do you require NinjaOne if we use Halo?',
      answer: 'No. NinjaOne is a common RMM beside Halo. The RMM on the quote is the one you run.',
    },
  ],
});

const nable = toolPage({
  path: '/n-able-noc',
  title: 'N-able NOC Services for MSPs | NOC247',
  description: 'NOC coverage inside N-able N-central or N-sight. The scoping call confirms which console. The PSA handoff is separate.',
  h1: 'NOC coverage inside N-able N-central and N-sight',
  lede: 'N-central and N-sight are different consoles. We need to know which one you run before anyone talks about a generic N-able workflow.',
  crumb: 'N-able',
  ctaHeading: 'Book a 30-minute scoping call',
  ctaBody: 'Say which N-able product, and which PSA should receive the ticket.',
  ctaLabel: 'Book a 30-minute scoping call',
  calendly: true,
  sections: [
    {
      heading: 'Which console',
      paragraphs: [
        'N-central is the multi-site RMM many MSPs mean. N-sight is the other N-able console. The account is created in the one you use. Probes, sites and service templates stay where they are.',
      ],
    },
    {
      heading: 'Checks and the PSA',
      paragraphs: [
        'Patch status and backup results that the console already shows are triaged when they are in scope. The ticket goes to your PSA with the check name and the step tried. We do not claim an N-able partner badge.',
      ],
    },
    {
      heading: 'Onboarding check',
      paragraphs: [
        'We confirm the account sees the sites on the quote and can write the PSA ticket. Standard onboarding has no setup fee. Extra template work is quoted first.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Do you cover both N-central and N-sight?',
      answer: 'We can work in the console you operate. The call names which one. We do not treat them as the same screen.',
    },
    {
      question: 'Is there an N-able partner badge?',
      answer: 'No partner badge is claimed on this page.',
    },
  ],
});

const auvik = toolPage({
  path: '/auvik-noc',
  title: 'Auvik Network NOC Monitoring | NOC247',
  description: 'After-hours network triage inside your Auvik account. Servers, backup and patching stay in the RMM. Auvik is not the whole NOC.',
  h1: 'After-hours network triage inside your Auvik account',
  lede: 'Auvik is the network view: devices, links and tunnels you already map. It is not where OS patching and server backup jobs usually live. Those stay in the RMM.',
  crumb: 'Auvik',
  ctaHeading: 'Book a 30-minute scoping call',
  ctaBody: 'Tell us which RMM sits beside Auvik. The pair matters more than either logo.',
  ctaLabel: 'Book a 30-minute scoping call',
  calendly: true,
  sections: [
    {
      heading: 'What we read in Auvik',
      paragraphs: [
        'The technician uses your Auvik account. Alerts for device down, link down and tunnel state are read against the runbook. Inventory and credentials stay yours.',
      ],
    },
    {
      heading: 'What stays in the RMM',
      paragraphs: [
        'Server checks, endpoint checks, patch state and most backup jobs are RMM work. A network ticket can be linked to a backup ticket when the runbook says the backup failed because the path was down. We do not pretend Auvik retried the backup.',
      ],
    },
    {
      heading: 'Partnership',
      paragraphs: [
        'This page does not claim an Auvik partnership or that you must buy Auvik from NOC247. You already have the account, or you do not use this workflow.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Is Auvik enough on its own?',
      answer: 'No. It is the network slice. The RMM and the PSA are still required for the rest of the queue.',
    },
    {
      question: 'Do you resell Auvik?',
      answer: 'No resale claim is made here.',
    },
  ],
});

const kaseya = toolPage({
  path: '/kaseya-noc',
  title: 'Kaseya VSA NOC Services for MSPs | NOC247',
  description: 'Alert triage inside your Kaseya VSA, with procedures limited to the runbook and tickets written to the PSA you name.',
  h1: 'NOC support inside your Kaseya VSA',
  lede: 'The published workflow is Kaseya VSA. Other Kaseya products are not assumed. Devices stay in your VSA.',
  crumb: 'Kaseya VSA',
  ctaHeading: 'Book a 30-minute scoping call',
  ctaBody: 'Name the agent groups in scope and the PSA that should receive the ticket.',
  ctaLabel: 'Book a 30-minute scoping call',
  calendly: true,
  sections: [
    {
      heading: 'Agent groups and procedures',
      paragraphs: [
        'The user we receive can see the groups on the quote and can run the procedures the runbook names. A procedure that exists in VSA is not permission to run it.',
      ],
    },
    {
      heading: 'Tickets',
      paragraphs: [
        'The PSA gets the alarm, the procedure output and the next action. Your engineers keep the client conversation. We do not claim a Kaseya partnership or a Kaseya 365 alternative.',
      ],
    },
    {
      heading: 'Onboarding',
      paragraphs: [
        'Validation is seeing the groups, running one approved procedure on a device you pick, and writing one PSA ticket. Standard onboarding has no setup fee.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Is this only VSA?',
      answer: 'Yes. Other Kaseya modules are confirmed on the call rather than described here.',
    },
    {
      question: 'Do you show a partner badge?',
      answer: 'No.',
    },
  ],
});

const servicenow = toolPage({
  path: '/servicenow-noc-support',
  title: 'ServiceNow NOC Support | NOC247',
  description: 'NOC operations in your ServiceNow ITSM workflow: event to incident, assignment, clocks and response authority. No NOC247 connector.',
  h1: 'NOC operations in your ServiceNow ITSM workflow',
  lede: 'ServiceNow is ITSM. It is not a PSA with the name swapped, and it is not an RMM. Events become incidents in your instance, under your assignment groups and your licences.',
  crumb: 'ServiceNow',
  ctaHeading: 'Scope our ITSM handoff',
  ctaBody: 'We will list the role, the assignment group and the update we are allowed to make. We will not propose a connector we do not ship.',
  ctaLabel: 'Scope our ITSM handoff',
  calendly: true,
  sections: [
    {
      heading: 'From event to incident',
      paragraphs: [
        'An event reaches us from the monitoring tool you name, or it is already an incident in ServiceNow. We do not install a NOC247 spoke or a store application. If your team has already built an event rule, we follow it. If they have not, the scoping work is to agree the manual path.',
      ],
    },
    {
      heading: 'Assignment',
      paragraphs: [
        'The incident is assigned to the group you specify while the runbook action is underway, and reassigned to your group when we stop. We do not create a new group called NOC247 unless you ask for that name inside your own instance.',
      ],
    },
    {
      heading: 'Service clocks',
      paragraphs: [
        'Your SLA definitions are the clocks. We do not attach a parallel timer. Acknowledgement is a work note from a person, not an inbound email rule that flips the state.',
      ],
    },
    {
      heading: 'Response authority',
      paragraphs: [
        'Authority is the runbook plus the role you granted. Restarting a service, running a script, or changing a CI is allowed only when both say so. Containment of a security incident is not assumed on this page.',
      ],
    },
    {
      heading: 'Validation and licences',
      paragraphs: [
        'You provide the licences and the role. Validation is opening one incident in the right group, adding a work note, and showing that the account cannot do the things you withheld. Access is remote, to your instance.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Is ServiceNow your PSA?',
      answer: 'No. For an MSP, the PSA pages describe ConnectWise PSA and HaloPSA. ServiceNow is the ITSM path, usually for an internal IT team or an MSP that has standardised on it.',
    },
    {
      question: 'Do you ship a ServiceNow connector?',
      answer: 'No. Work is done by a user in your instance.',
    },
  ],
});

module.exports = { hub, ninja, datto, automate, cwPsa, halo, nable, auvik, kaseya, servicenow };
