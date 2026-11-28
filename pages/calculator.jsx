import Link from 'next/link';
import MarketingShell from '../components/MarketingShell';
import PageMeta from '../components/PageMeta';
import CoverageCalculator from '../components/CoverageCalculator';
import ScopingLink from '../components/ScopingLink';
import { webPageGraph } from '../lib/site';

const title = 'In-house NOC Staffing Calculator | NOC247';
const description = 'Work out the seats a coverage window needs, with your rates, your leave allowance and your tool costs. Not a NOC247 price and not a savings claim.';
const path = '/calculator';

export default function CalculatorPage() {
  return (
    <MarketingShell activePath={path}>
      <PageMeta
        title={title}
        description={description}
        path={path}
        jsonLd={webPageGraph({
          path,
          title,
          description,
          crumbs: [
            { name: 'Home', href: '/' },
            { name: 'Calculator', href: path },
          ],
        })}
      />
      <section className="bg-white pt-14 pb-8 md:pt-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="mx-auto max-w-3xl">
            <h1 className="font-display text-4xl font-semibold tracking-tight text-brand-700 md:text-5xl">
              Staffing arithmetic for a coverage window
            </h1>
            <p className="mt-6 text-lg leading-8 text-brand-600">
              Earlier pages on this site printed salary ranges as if they were current facts. Those figures are withdrawn. Enter your own loaded cost. The comparison with an outsourced queue is on{' '}
              <Link href="/noc-vs-in-house" className="link-underline">NOC247 versus an in-house NOC</Link>.
            </p>
          </div>
        </div>
      </section>
      <section className="bg-white pb-12">
        <div className="container mx-auto max-w-3xl px-4 md:px-8">
          <CoverageCalculator />
          <div className="mt-8">
            <h2 className="font-display text-2xl text-brand-700">Review our coverage cost assumptions</h2>
            <p className="mt-3 leading-7 text-brand-600">
              168 hours is a full week. A 40-hour seat is an input, not a shift pattern. At full availability that is 4.2 FTE. With 20 percent of paid hours away from the queue it is 5.25 FTE. Three shifts are not three people. Shadowing, if you tick it, is observation only.
            </p>
            <ScopingLink className="btn-accent mt-6 inline-flex">Book a 30-minute scoping call</ScopingLink>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
