import Link from 'next/link';
import MarketingShell from '../components/MarketingShell';
import PageMeta from '../components/PageMeta';

export default function NotFoundPage() {
  return (
    <MarketingShell>
      <PageMeta
        title="Page not found | NOC247"
        description="That address is not a page on noc247.io."
        path="/404"
        robots="noindex, nofollow"
      />
      <section className="bg-white py-24">
        <div className="container mx-auto max-w-3xl px-4">
          <h1 className="font-display text-4xl font-semibold text-brand-700">Page not found</h1>
          <p className="mt-4 leading-7 text-brand-600">That address is not a page on this site.</p>
          <p className="mt-6">
            <Link href="/" className="link-underline">Back to the homepage</Link>
          </p>
        </div>
      </section>
    </MarketingShell>
  );
}
