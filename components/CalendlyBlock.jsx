import { useEffect, useState } from 'react';
import { CALENDLY_URL, calendlyUrl } from '../lib/analytics';

export default function CalendlyBlock({
  heading = 'Book a 30-minute scoping call',
  body = 'The calendar is the same 30-minute scoping call used for every NOC247 coverage conversation.',
}) {
  const [src, setSrc] = useState(CALENDLY_URL);

  useEffect(() => {
    setSrc(calendlyUrl(window.location.search));
  }, []);

  return (
    <section id="book" aria-label="Book a 30-minute scoping call" className="bg-brand-50/40 py-16 md:py-20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-brand-700">{heading}</h2>
          <p className="mt-4 text-brand-600">{body}</p>
          <div className="mt-8 overflow-hidden rounded-2xl border border-brand-100 bg-white">
            <style>{`
              .noc-calendly{display:block;width:100%;height:1050px;border:0}
              @media (min-width:768px){.noc-calendly{height:700px}}
            `}</style>
            <iframe title="Book a 30-minute scoping call" src={src} className="noc-calendly" />
          </div>
        </div>
      </div>
    </section>
  );
}
