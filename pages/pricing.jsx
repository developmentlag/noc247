import { useState } from 'react';
import Link from 'next/link';
import MarketingShell from '../components/MarketingShell';
import PageMeta from '../components/PageMeta';
import ScopingLink from '../components/ScopingLink';
import { webPageGraph } from '../lib/site';

const title = 'NOC Pricing for MSPs | Per-Endpoint Quotes | NOC247';
const description =
  'Per-endpoint white-label NOC for MSPs. No setup fee on standard onboarding. Get a quote in one US or UK business day, or book a scoping call.';
const path = '/pricing';

const PACKAGES = [
  {
    name: 'First-Line Support',
    tagline: 'Simple reassurance',
    blurb: 'Eyes on your estate around the clock. We catch it, qualify it, and tell you — you keep resolution in-house.',
    features: ['Monitoring', 'L1 communications', '<30 minute response time'],
    featured: false,
  },
  {
    name: 'Out-of-Hours Support',
    tagline: 'Overnight & weekends',
    blurb: 'Your team covers business hours, we cover everything else. No shift rota, no overnight payroll.',
    features: ['Monitoring', 'L1 communications', 'L2 resolution', 'Incident reporting', 'Recommendations', '<30 minute response time'],
    featured: false,
  },
  {
    name: '24×7 Support',
    tagline: 'Complete cover',
    blurb: 'Full round-the-clock coverage under your brand. Nights, weekends, US holidays and UK bank holidays included.',
    features: ['Monitoring', 'L1 communications', 'L2 resolution', 'Incident reporting', 'Recommendations', '<30 minute response time'],
    featured: true,
  },
  {
    name: 'Custom & Add-Ons',
    tagline: 'A tailored service',
    blurb: "Bolt on to any tier, or build something that fits an estate that doesn't look like anyone else's.",
    features: ['Infrastructure or application only', 'Faster SLA response times', 'Custom runbooks & scripts', 'Patch & backup management', 'DevOps support', 'Ticket cap'],
    featured: false,
  },
];

const EXPLAINERS = [
  {
    title: 'What actually counts as a response?',
    body: 'Ours is measured from alert to a named engineer taking action, timestamped in your PSA — not an auto-acknowledgement. Every SLA number on your monthly report traces back to a ticket ID you can open.',
  },
  {
    title: 'How we price per endpoint',
    body: 'Servers, network devices and workstations are weighted differently because they generate different alert volumes. You get a single per-endpoint rate, not a matrix you need a spreadsheet to model.',
  },
  {
    title: 'What happens in the first 10 days',
    body: 'Tool access, runbook mapping, then two to three days of shadow shifts alongside your team before we take the pager. Most MSPs are live inside 7–10 business days of signing.',
  },
];

const FAQS = [
  {
    question: 'Do you publish a rate card?',
    answer: 'No. Tell us the endpoint mix, the RMM and the coverage gaps. You get a per-endpoint quote, normally within one US or UK business day. No starting rate is published here.',
  },
  {
    question: 'Per endpoint or per technician?',
    answer: 'Per endpoint per month. Standard onboarding has no setup fee, and the shadow-shift period is not a separate charge.',
  },
  {
    question: 'What is included in onboarding?',
    answer: 'Tool access, runbook mapping, monitor ingestion, then shadow shifts before go-live. Most MSPs are live in 7–10 business days.',
  },
  {
    question: 'US holidays and UK bank holidays?',
    answer: 'US and UK public holidays are covered at base pricing, with no holiday premium.',
  },
];

function Check({ light }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`mt-0.5 h-4 w-4 shrink-0 ${light ? 'text-white' : 'text-accent-600'}`} aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function PricingFaq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="pricing-faq" className="scroll-mt-24 bg-white py-16" aria-label="NOC pricing questions">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-brand-700 md:text-4xl">NOC pricing questions</h2>
        </div>
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-brand-100 rounded-2xl border border-brand-100 bg-white shadow-card">
          {FAQS.map((item, index) => {
            const expanded = open === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={expanded}
                  onClick={() => setOpen(expanded ? null : index)}
                >
                  <span className="text-base font-semibold text-brand-700 sm:text-lg">{item.question}</span>
                  <span className="mt-0.5 shrink-0 text-brand-400" aria-hidden="true">{expanded ? '–' : '+'}</span>
                </button>
                {expanded ? <p className="px-6 pb-6 text-sm leading-7 text-brand-600">{item.answer}</p> : null}
              </div>
            );
          })}
        </div>
        <div className="mx-auto mt-8 max-w-3xl text-center">
          <p className="text-sm text-brand-500">
            Still have questions? <Link href="/contact" className="link-underline font-semibold text-brand-700">Talk to our NOC team →</Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default function PricingPage() {
  return (
    <MarketingShell activePath={path}>
      <PageMeta title={title} description={description} path={path} jsonLd={webPageGraph({ path, title, description })} />
      <section aria-label="Packages intro" className="bg-white pt-14 pb-10 md:pt-20 md:pb-14">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-600">Our service packages</p>
            <h1 className="mt-4 font-sans text-4xl font-bold leading-[1.1] tracking-[-0.03em] text-neutral-950 md:text-[3.25rem]">NOC pricing for MSPs</h1>
            <p className="mt-6 text-lg leading-relaxed text-neutral-500">
              Every plan includes monitoring, alerting, incident response and escalation handled by senior NOC engineers — inside your RMM, under your brand. Pick the level of coverage that fits your MSP. If you need something bespoke, just get in touch.
            </p>
          </div>
        </div>
      </section>
      <section aria-label="Support packages" className="bg-white pb-20 md:pb-24">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {PACKAGES.map((item) => (
              <div
                key={item.name}
                className={`flex flex-col rounded-2xl border p-7 transition ${item.featured ? 'border-neutral-950 bg-neutral-950 text-white shadow-hover' : 'border-neutral-200 bg-white shadow-card hover:-translate-y-0.5 hover:shadow-hover'}`}
              >
                {item.featured ? (
                  <span className="mb-4 inline-flex w-fit rounded-full bg-white/15 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-widest">Most chosen</span>
                ) : null}
                <h2 className={`font-sans text-xl font-bold tracking-[-0.02em] ${item.featured ? 'text-white' : 'text-neutral-950'}`}>{item.name}</h2>
                <p className={`mt-1 text-sm font-medium ${item.featured ? 'text-white/70' : 'text-accent-600'}`}>{item.tagline}</p>
                <p className={`mt-4 text-sm leading-6 ${item.featured ? 'text-white/80' : 'text-neutral-500'}`}>{item.blurb}</p>
                <ul className="mb-8 mt-6 space-y-3">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <Check light={item.featured} />
                      <span className={item.featured ? 'text-white/90' : 'text-neutral-700'}>{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-col gap-2">
                  <Link href="/contact" className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition ${item.featured ? 'bg-white text-neutral-950 hover:bg-neutral-100' : 'bg-neutral-950 text-white hover:bg-neutral-800'}`}>
                    Request a quote
                  </Link>
                  <ScopingLink
                    className={`inline-flex items-center justify-center rounded-full border px-6 py-3 text-sm font-semibold ${item.featured ? 'text-white' : 'border-neutral-300 text-neutral-950'}`}
                    style={item.featured ? { borderColor: 'rgba(255,255,255,0.4)' } : undefined}
                  >
                    Book a 30-minute scoping call
                  </ScopingLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section aria-label="Our pricing" className="py-20 md:py-24" style={{ backgroundColor: '#F7F9FC' }}>
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-sans text-3xl font-bold tracking-[-0.03em] text-neutral-950 md:text-4xl">Our pricing</h2>
            <div className="prose-body mt-6">
              <p>We don&apos;t publish a rate card, because a 400-endpoint MSP running a clean NinjaOne estate and a 400-endpoint MSP running three RMMs after two acquisitions are not the same job. What we do commit to is a straight answer, fast.</p>
              <p>Tell us your endpoint mix, your RMM and PSA, and where your coverage gaps are. You get a fixed per-endpoint price, a go-live date and a line-item onboarding plan — normally within one US or UK business day, and never more than two.</p>
              <p>Pricing is per endpoint per month with no setup fee on standard onboarding, no overtime loading for nights, weekends or holidays, and no charge for the shadow-shift period before we take the pager. If your estate grows mid-term, you move to the higher volume band immediately rather than at renewal.</p>
            </div>
          </div>
        </div>
      </section>
      <section aria-label="Pricing explainers" className="bg-white py-20 md:py-24">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-sans text-3xl font-bold tracking-[-0.03em] text-neutral-950 md:text-4xl">What MSPs ask us before switching</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {EXPLAINERS.map((item) => (
              <article key={item.title} className="rounded-2xl border border-neutral-200 bg-white p-7 shadow-card">
                <h3 className="font-sans text-lg font-bold tracking-[-0.02em] text-neutral-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-neutral-500">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <PricingFaq />
      <section aria-label="Related guides" className="bg-white pb-16">
        <div className="container">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-sans text-2xl font-bold text-neutral-950">Related guides</h2>
            <p className="mt-4 text-brand-600">
              Read <Link href="/blog/how-to-choose-a-white-label-noc-partner" className="link-underline">how to choose a white-label NOC partner</Link>
              , <Link href="/case-studies" className="link-underline">scenario case studies</Link>
              , and the <Link href="/msp-backup-monitoring" className="link-underline">overnight backup failure flow</Link>.
            </p>
          </div>
        </div>
      </section>
      <section aria-label="Call to action" className="pb-16">
        <div className="container">
          <div className="relative isolate overflow-hidden rounded-3xl border border-brand-100 bg-brand-700 text-white shadow-hover">
            <div className="absolute inset-0 -z-10 opacity-20" aria-hidden="true" style={{ backgroundImage: 'radial-gradient(60% 60% at 0% 0%, #1F6FEB 0%, transparent 60%), radial-gradient(50% 50% at 100% 100%, #13315C 0%, transparent 60%)' }} />
            <div className="flex flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between md:px-10 md:py-16">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-widest text-brand-200">Ready to see what white-label NOC does for your MSP?</p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">Book a 30-minute NOC consultation.</h2>
                <p className="mt-4 max-w-xl text-brand-200 md:text-lg">No hard sell. We&apos;ll walk through your endpoint count, existing RMM stack, overnight gaps, and build a transparent go-live plan. Most MSPs are live in 7–10 business days.</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row md:flex-col md:items-end">
                <ScopingLink className="btn-accent min-h-[48px]">Book a 30-minute scoping call</ScopingLink>
                <Link href="/contact" className="btn-secondary min-h-[48px]" style={{ borderColor: 'rgba(255,255,255,0.3)', background: 'rgba(255,255,255,0.1)', color: '#fff' }}>
                  Send us a message
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
