import Link from 'next/link';
import MarketingShell from './MarketingShell';
import PageMeta from './PageMeta';
import Breadcrumbs from './Breadcrumbs';
import FaqList from './FaqList';
import WorkflowDiagram from './WorkflowDiagram';
import NocFlow from './NocFlow';
import LeadForm from './LeadForm';
import DownloadGate, { GatedDownloadLink, isGatedDownload } from './DownloadGate';
import ScopingLink from './ScopingLink';
import { Paragraphs, RichText } from './RichText';
import { webPageGraph } from '../lib/site';

export default function ContentPage({
  path,
  title,
  description,
  eyebrow,
  h1,
  lede,
  crumbs,
  sections = [],
  workflow,
  faqs = [],
  cta,
  form,
  downloads,
  extra,
  showFlow = false,
  flowTool = '',
  jsonLd,
}) {
  const trail = crumbs || [
    { name: 'Home', href: '/' },
    { name: h1, href: path },
  ];
  const graph = jsonLd || webPageGraph({ path, title, description, crumbs: trail });

  return (
    <DownloadGate>
    <MarketingShell activePath={path}>
      <PageMeta title={title} description={description} path={path} jsonLd={graph} />
      <section className="bg-white pt-14 pb-8 md:pt-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-3xl">
            <Breadcrumbs items={trail} />
            {eyebrow ? (
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-accent-600">{eyebrow}</p>
            ) : null}
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-brand-700 md:text-5xl">{h1}</h1>
            {lede ? (
              <p className="mt-6 text-lg leading-8 text-brand-600">
                <RichText text={lede} />
              </p>
            ) : null}
          </div>
        </div>
      </section>
      {showFlow ? <NocFlow tool={flowTool} /> : null}
      <section className="bg-white pb-12">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-3xl">
            {sections.map((section) => (
              <article key={section.heading} id={section.id} className="mt-10">
                <h2 className="font-display text-2xl text-brand-700 md:text-3xl">{section.heading}</h2>
                <Paragraphs items={section.paragraphs} />
                {section.list ? (
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-brand-600">
                    {section.list.map((item) => (
                      <li key={item}>
                        <RichText text={item} />
                      </li>
                    ))}
                  </ul>
                ) : null}
                {section.table ? (
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full border-collapse text-left text-sm text-brand-700">
                      {section.table.caption ? <caption className="mb-2 text-left text-sm text-brand-500">{section.table.caption}</caption> : null}
                      <thead>
                        <tr>
                          {section.table.headers.map((header) => (
                            <th key={header} className="border-b border-brand-100 px-3 py-2 font-semibold">
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row) => (
                          <tr key={row.join('|')}>
                            {row.map((cell) => (
                              <td key={cell} className="border-b border-brand-100 px-3 py-2 align-top">
                                <RichText text={cell} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
                {section.note ? (
                  <p className="mt-3 text-sm leading-6 text-brand-500">
                    <RichText text={section.note} />
                  </p>
                ) : null}
              </article>
            ))}
          </div>
          {workflow ? (
            <div className="mx-auto mt-4 max-w-6xl">
              <WorkflowDiagram title={workflow.title} steps={workflow.steps} />
            </div>
          ) : null}
        </div>
      </section>
      {downloads ? (
        <section id="downloads" className="bg-white pb-12">
          <div className="container mx-auto px-4 md:px-8">
            <div className="mx-auto max-w-3xl">
              <h2 className="font-display text-2xl text-brand-700">{downloads.heading}</h2>
              <ul className="mt-4 space-y-2 text-brand-700">
                {downloads.files.map((file) => (
                  <li key={file.href}>
                    <GatedDownloadLink className="link-underline" href={file.href}>
                      {file.label}
                    </GatedDownloadLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      ) : null}
      {extra || null}
      {faqs.length ? <FaqList items={faqs} heading="Questions from the scoping call" /> : null}
      {form ? (
        <section className="bg-white pb-16" id="request">
          <div className="container mx-auto px-4 md:px-8">
            <div className="mx-auto max-w-xl">
              <h2 className="font-display text-2xl text-brand-700">{form.heading}</h2>
              {form.body ? <p className="mt-3 leading-7 text-brand-600">{form.body}</p> : null}
              <div className="mt-6">
                <LeadForm
                  variant={form.variant || 'short'}
                  leadType={form.leadType || 'enquiry'}
                  intent={form.intent || ''}
                  submitLabel={form.submitLabel}
                  successText={form.successText}
                  assetHref={form.assetHref}
                  assetLabel={form.assetLabel}
                />
              </div>
            </div>
          </div>
        </section>
      ) : null}
      {cta ? (
        <section className="bg-brand-50/40 py-16" id="next">
          <div className="container mx-auto px-4 md:px-8">
            <div className="mx-auto max-w-3xl">
              <h2 className="font-display text-3xl text-brand-700">{cta.heading}</h2>
              {cta.body ? <p className="mt-4 leading-7 text-brand-600">{cta.body}</p> : null}
              <div className="mt-6 flex flex-wrap gap-3">
                {cta.calendly ? (
                  <ScopingLink className="btn-accent inline-flex">{cta.label}</ScopingLink>
                ) : isGatedDownload(cta.href) ? (
                  <GatedDownloadLink className="btn-accent inline-flex" href={cta.href}>
                    {cta.label}
                  </GatedDownloadLink>
                ) : (
                  <Link href={cta.href || '/contact'} className="btn-accent inline-flex">
                    {cta.label}
                  </Link>
                )}
                {cta.secondaryHref ? (
                  <Link href={cta.secondaryHref} className="btn-secondary inline-flex">
                    {cta.secondaryLabel}
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </MarketingShell>
    </DownloadGate>
  );
}
