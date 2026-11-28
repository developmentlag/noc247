import Link from 'next/link';

const COLUMNS = [
  {
    title: 'NOC Services',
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
    title: 'Tools and Coverage',
    links: [
      ['/rmm-integrations', 'RMM and PSA hub'],
      ['/ninjaone-noc', 'NinjaOne'],
      ['/datto-rmm-noc', 'Datto RMM'],
      ['/connectwise-noc', 'ConnectWise Automate'],
      ['/connectwise-psa-noc', 'ConnectWise PSA'],
      ['/halo-psa-noc', 'HaloPSA'],
      ['/servicenow-noc-support', 'ServiceNow'],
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
    ],
  },
  {
    title: 'Company',
    links: [
      ['/', 'Home'],
      ['/blog', 'Insights & Articles'],
      ['/msp-lead-generation', 'MSP lead generation'],
      ['/about', 'About'],
      ['/contact', 'Contact'],
    ],
  },
];

function Arrow() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 text-brand-300" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-brand-100 bg-brand-50/40" role="contentinfo">
      <div className="container mx-auto px-4 py-14 md:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-700 font-display text-lg text-white shadow-card">N</span>
              <span className="font-display text-2xl font-semibold text-brand-700">NOC247</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-6 text-brand-500">
              White-label, 24×7 managed NOC services for MSPs in the US, UK, Australia, New Zealand and Singapore. We staff the overnight shifts so your team can sleep — your brand, your tools, your clients.
            </p>
            <div className="mt-6 flex items-center gap-2 text-sm text-brand-600">
              <a className="hover:text-accent-600" href="mailto:hello@noc247.io">hello@noc247.io</a>
            </div>
            <div className="mt-6">
              <Link href="/contact" className="btn-secondary inline-flex !px-4 !py-2.5 text-sm">
                Talk to our team
                <Arrow />
              </Link>
            </div>
          </div>
          <div className="md:col-span-5">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-brand-400">Serving</h2>
            <ul className="mt-4 space-y-2 text-sm text-brand-600">
              <li>Managed Service Providers</li>
              <li><Link href="/noc-services-for-msps-us" className="hover:text-accent-600">United States</Link></li>
              <li><Link href="/noc-services-for-msps-uk" className="hover:text-accent-600">United Kingdom</Link></li>
              <li><Link href="/noc-services-for-msps-australia-new-zealand" className="hover:text-accent-600">Australia</Link></li>
              <li><Link href="/noc-services-for-msps-australia-new-zealand" className="hover:text-accent-600">New Zealand</Link></li>
              <li><Link href="/noc-services-for-msps-singapore" className="hover:text-accent-600">Singapore</Link></li>
              <li>Remote-first follow-the-sun</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-2" aria-label="Trust badges">
              <span className="rounded-full border border-brand-100 bg-white px-3 py-1 text-xs font-medium text-brand-500">24×7 Coverage</span>
              <span className="rounded-full border border-brand-100 bg-white px-3 py-1 text-xs font-medium text-brand-500">White-Label</span>
              <span className="rounded-full border border-brand-100 bg-white px-3 py-1 text-xs font-medium text-brand-500">US, UK, ANZ &amp; SG MSPs</span>
            </div>
          </div>
        </div>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {COLUMNS.map((column) => (
            <div key={column.title}>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-brand-400">{column.title}</h2>
              <ul className="mt-4 space-y-2 text-sm">
                {column.links.map(([href, label]) => (
                  <li key={href}>
                    <Link href={href} className="inline-flex items-center gap-1.5 py-1 text-brand-700 transition hover:text-accent-600">
                      <Arrow />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-brand-100 pt-6 text-xs text-brand-400 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} NOC247. All rights reserved. — White-label NOC for MSPs.</p>
          <div className="flex gap-5">
            <a href="#top" className="hover:text-accent-600">Back to top</a>
          </div>
        </div>
        <div className="mt-10 flex justify-center">
          <div className="w-full rounded-2xl bg-brand-800 px-6 py-6 sm:px-10">
            <img
              src="/certifications.png"
              alt="ISO 27001 certified · Startup India recognised · GDPR compliant"
              width="1020"
              height="180"
              loading="lazy"
              decoding="async"
              className="mx-auto h-auto w-full max-w-[540px]"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
