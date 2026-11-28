import Link from 'next/link';
import MarketingShell from '../components/MarketingShell';
import PageMeta from '../components/PageMeta';
import ScopingLink from '../components/ScopingLink';
import WorkflowDiagram from '../components/WorkflowDiagram';
import { organizationJsonLd, ORIGIN } from '../lib/site';
import { overnightWorkflow } from '../content/site/workflow';

const title = '24/7 White-Label NOC Support for MSPs | NOC247';
const description = 'NOC247 triages alerts, follows approved runbooks and updates your PSA under your brand. Engineers are based in Mumbai. Book a 30-minute scoping call.';

const graph = {
  '@context': 'https://schema.org',
  '@graph': [
    organizationJsonLd(),
    {
      '@type': 'WebSite',
      '@id': `${ORIGIN}/#website`,
      url: ORIGIN,
      name: 'NOC247',
      alternateName: 'NOC 24/7',
      publisher: { '@id': `${ORIGIN}/#organization` },
    },
    {
      '@type': 'WebPage',
      '@id': `${ORIGIN}/#webpage`,
      url: ORIGIN,
      name: title,
      description,
      isPartOf: { '@id': `${ORIGIN}/#website` },
      about: { '@id': `${ORIGIN}/#organization` },
    },
  ],
};

const tools = [
  ['/ninjaone-noc', 'NinjaOne'],
  ['/datto-rmm-noc', 'Datto RMM'],
  ['/connectwise-noc', 'ConnectWise Automate'],
  ['/connectwise-psa-noc', 'ConnectWise PSA'],
  ['/halo-psa-noc', 'HaloPSA'],
  ['/n-able-noc', 'N-able'],
  ['/auvik-noc', 'Auvik'],
  ['/kaseya-noc', 'Kaseya VSA'],
  ['/servicenow-noc-support', 'ServiceNow'],
];

export default function HomePage() {
  return (
    <MarketingShell activePath="/">
      <PageMeta title={title} description={description} path="/" jsonLd={graph} />
      <section className="bg-white pt-14 pb-10 md:pt-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-3xl">
            <h1 className="font-display text-4xl font-semibold tracking-tight text-brand-700 md:text-5xl">
              24/7 white-label NOC support for MSPs
            </h1>
            <p className="mt-6 text-lg leading-8 text-brand-600">
              Give your engineers cover overnight, on weekends and during holidays. NOC247 triages alerts, follows approved runbooks and updates your PSA under your brand.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ScopingLink className="btn-accent inline-flex">Book a 30-minute scoping call</ScopingLink>
              <Link href="#overnight-workflow" className="btn-secondary inline-flex">See an overnight incident workflow</Link>
            </div>
            <p className="mt-6 text-sm leading-6 text-brand-500">
              Engineers are based in Mumbai. The hours, the devices and any holiday on the quote are the scope. A first phase can be the critical devices you name.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white pb-8" aria-label="Scope">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            <article className="rounded-2xl border border-brand-100 p-5">
              <h2 className="font-display text-xl text-brand-700">What we take</h2>
              <p className="mt-2 text-sm leading-6 text-brand-600">Alerts on the devices and hours you name. Checks and fixes the runbook already allows. A ticket update your engineer can continue.</p>
            </article>
            <article className="rounded-2xl border border-brand-100 p-5">
              <h2 className="font-display text-xl text-brand-700">What stays with you</h2>
              <p className="mt-2 text-sm leading-6 text-brand-600">The client contract, the tools, the priority matrix, and any action the runbook does not list. We stop and call the contact you named.</p>
            </article>
            <article className="rounded-2xl border border-brand-100 p-5">
              <h2 className="font-display text-xl text-brand-700">What this page will not claim</h2>
              <p className="mt-2 text-sm leading-6 text-brand-600">No partner badges, no customer counts, no minute guarantee and no price. Those belong on a quote, and only when they are true.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white py-8">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-2xl text-brand-700">Tools the workflow pages already cover</h2>
            <p className="mt-3 text-sm leading-6 text-brand-600">Each link is a product workflow: account, write-back and what we will not assume. The hub explains RMM versus PSA versus ITSM.</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {tools.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="inline-flex rounded-full border border-brand-100 px-3 py-1 text-sm text-brand-700 hover:text-accent-600">{label}</Link>
                </li>
              ))}
              <li>
                <Link href="/rmm-integrations" className="inline-flex rounded-full border border-brand-100 px-3 py-1 text-sm text-brand-700 hover:text-accent-600">All tools</Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section id="overnight-workflow" className="bg-white py-8">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl text-brand-700">An overnight incident, in the order it happens</h2>
            <p className="mt-3 leading-7 text-brand-600">This is the path for one failed check. It is not a promise that every alert is fixed before morning.</p>
            <WorkflowDiagram title={overnightWorkflow.title} steps={overnightWorkflow.steps} />
            <p className="text-sm leading-6 text-brand-600">
              The managed NOC page has a labelled ticket example and the responsibility table. The UK, US, Australia/New Zealand and Singapore pages are the commercial scope for those MSPs, still delivered from Mumbai.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-brand-50/40 py-12">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
            <Link href="/managed-noc-services-for-msps" className="rounded-2xl bg-white p-5 shadow-card">
              <h2 className="font-display text-xl text-brand-700">Managed NOC</h2>
              <p className="mt-2 text-sm leading-6 text-brand-600">Monitoring, approved fixes, and what your team keeps.</p>
            </Link>
            <Link href="/white-label-noc-services" className="rounded-2xl bg-white p-5 shadow-card">
              <h2 className="font-display text-xl text-brand-700">White-label</h2>
              <p className="mt-2 text-sm leading-6 text-brand-600">Whose name is on the ticket, and where the work stops.</p>
            </Link>
            <Link href="/247-noc-support" className="rounded-2xl bg-white p-5 shadow-card">
              <h2 className="font-display text-xl text-brand-700">Hours</h2>
              <p className="mt-2 text-sm leading-6 text-brand-600">Full cover, selected nights, weekends and planned absence.</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-12">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-2xl text-brand-700">Other work, kept separate from the NOC</h2>
            <p className="mt-3 leading-7 text-brand-600">
              <Link href="/msp-lead-generation" className="link-underline">MSP lead generation</Link> is quoted on its own. Enquiries about RMM configuration, Microsoft 365, Google Workspace or Azure project work can be sent on the contact form. Name the work. Those requests are not NOC cover, and this page does not attach a delivery promise to them.
            </p>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
