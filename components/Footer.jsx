import Link from 'next/link';

const COLUMNS = [
  {
    title: 'NOC services',
    links: [
      ['/managed-noc-services-for-msps', 'Managed NOC services'],
      ['/white-label-noc-services', 'White-label NOC'],
      ['/outsourced-noc', 'Outsourced NOC'],
      ['/247-noc-support', 'Hours and cover'],
      ['/noc-service-levels', 'Service levels'],
      ['/pricing', 'Pricing'],
      ['/noc-vs-in-house', 'In-house comparison'],
      ['/free-alert-audit', 'After-hours alert audit'],
    ],
  },
  {
    title: 'Tools and coverage',
    links: [
      ['/rmm-integrations', 'RMM and PSA hub'],
      ['/ninjaone-noc', 'NinjaOne'],
      ['/datto-rmm-noc', 'Datto RMM'],
      ['/connectwise-noc', 'ConnectWise Automate'],
      ['/connectwise-psa-noc', 'ConnectWise PSA'],
      ['/halo-psa-noc', 'HaloPSA'],
      ['/servicenow-noc-support', 'ServiceNow'],
      ['/noc-services-for-msps-uk', 'United Kingdom'],
      ['/noc-services-for-msps-us', 'United States'],
      ['/noc-services-for-msps-australia-new-zealand', 'Australia and New Zealand'],
      ['/noc-services-for-msps-singapore', 'Singapore'],
      ['/enterprise-noc-services', 'Enterprise IT'],
    ],
  },
  {
    title: 'Resources',
    links: [
      ['/resources/noc-sop-library', 'Runbooks and SOPs'],
      ['/resources/msp-shift-handover-checklist', 'Shift handover checklist'],
      ['/resources/msp-holiday-change-freeze-runbook', 'Holiday change freeze'],
      ['/resources/connectwise-p1-escalation-runbook', 'ConnectWise P1 runbook'],
      ['/msp-backup-monitoring', 'Backup failure flow'],
      ['/blog/reduce-rmm-alert-noise', 'Alert noise'],
      ['/blog/how-to-choose-a-white-label-noc-partner', 'Choosing a NOC partner'],
      ['/blog/what-is-a-noc', 'What is a NOC?'],
      ['/blog/l1-l2-l3-it-support', 'L1, L2 and L3'],
      ['/blog/cost-to-build-24x7-noc', 'In-house NOC cost'],
      ['/case-studies', 'Worked examples'],
      ['/msp-lead-generation', 'MSP lead generation'],
      ['/about', 'About'],
      ['/contact', 'Contact'],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-brand-100 bg-brand-50/40" role="contentinfo">
      <div className="container mx-auto px-4 py-14 md:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <p className="font-display text-2xl font-semibold text-brand-700">NOC247</p>
            <p className="mt-4 text-sm leading-6 text-brand-600">
              White-label NOC support for MSPs. Engineers are based in Mumbai. The work runs in your RMM and PSA, under your brand.
            </p>
            <address className="mt-4 not-italic text-sm leading-6 text-brand-600">
              2nd Floor, Awfis, Kalpataru Prime<br />
              Wagle Industrial Estate, Thane West<br />
              Mumbai 400604, India
            </address>
            <p className="mt-4 text-sm">
              <a className="link-underline" href="mailto:hello@noc247.io">hello@noc247.io</a>
            </p>
          </div>
          {COLUMNS.map((column) => (
            <div key={column.title} className="md:col-span-3">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-brand-400">{column.title}</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {column.links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="text-brand-700 hover:text-accent-600">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-12 border-t border-brand-100 pt-6 text-xs text-brand-400">
          © {new Date().getFullYear()} NOC247. Coverage, holidays and response targets are the ones written on your quote.
        </p>
      </div>
    </footer>
  );
}
