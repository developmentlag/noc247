import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

const SERVICES = [
  { label: 'White-Label NOC', href: '/white-label-noc-services' },
  { label: 'Managed NOC', href: '/managed-noc-services-for-msps' },
  { label: '24×7 Support', href: '/247-noc-support' },
  { label: 'Outsourced NOC', href: '/outsourced-noc' },
  { label: 'RMM Integrations', href: '/rmm-integrations' },
  { label: 'UK MSPs', href: '/noc-services-for-msps-uk' },
  { label: 'Service levels', href: '/noc-service-levels' },
  { label: 'Resources', href: '/resources' },
  { label: 'United States', href: '/noc-services-for-msps-us' },
  { label: 'Australia and New Zealand', href: '/noc-services-for-msps-australia-new-zealand' },
  { label: 'Singapore', href: '/noc-services-for-msps-singapore' },
  { label: 'Enterprise IT', href: '/enterprise-noc-services' },
];

const LINKS = [
  { label: 'Calculator', href: '/calculator' },
  { label: 'MSP Lead Gen', href: '/msp-lead-generation' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Insights', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Case Studies', href: '/case-studies' },
];

function Chevron({ open }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`h-4 w-4 transition ${open ? 'rotate-180' : ''}`} aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
      <path d="M4 12h16" />
      <path d="M4 18h16" />
      <path d="M4 6h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

function current(path, href) {
  if (href === '/') return path === '/';
  return path === href || path.startsWith(`${href}/`);
}

export default function Header() {
  const { asPath } = useRouter();
  const path = (asPath || '/').split('?')[0].split('#')[0];
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const itemClass = (href) => `text-[0.95rem] transition ${current(path, href) ? 'text-neutral-950 font-medium' : 'text-neutral-600 hover:text-neutral-950'}`;
  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 md:px-6 md:pt-5">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 rounded-full border border-neutral-200/70 bg-white/90 pl-6 pr-3 shadow-[0_6px_28px_-8px_rgba(11,37,69,0.18)] backdrop-blur-md md:h-[4.5rem] md:pl-8">
        <Link href="/" className="flex items-center gap-2" aria-label="NOC247 home" onClick={closeMobile}>
          <span className="font-sans text-xl font-bold tracking-[-0.04em] text-neutral-950 md:text-[1.6rem]">NOC247</span>
        </Link>
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 lg:flex xl:gap-8" aria-label="Primary">
          <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
            <button
              type="button"
              className="flex items-center gap-1.5 text-[0.95rem] text-neutral-600 transition hover:text-neutral-950"
              aria-haspopup="true"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((open) => !open)}
            >
              NOC Services
              <Chevron open={servicesOpen} />
            </button>
            {servicesOpen ? (
              <div className="absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-4">
                <div className="rounded-2xl border border-neutral-200/70 bg-white p-2 shadow-[0_12px_40px_-12px_rgba(11,37,69,0.25)]">
                  {SERVICES.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setServicesOpen(false)}
                      className={`block rounded-xl px-4 py-2.5 text-sm transition hover:bg-neutral-50 ${current(path, item.href) ? 'bg-neutral-50 font-medium text-neutral-950' : 'text-neutral-600'}`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
          {LINKS.map((item) => (
            <Link key={item.href} href={item.href} className={itemClass(item.href)}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center lg:flex">
          <Link href="/contact" className="inline-flex items-center rounded-full bg-neutral-950 px-7 py-3.5 text-[0.95rem] font-medium text-white transition hover:bg-neutral-800">
            Contact us
          </Link>
        </div>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 text-neutral-950 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
      {mobileOpen ? (
        <div className="mx-auto mt-2 max-w-[1400px] rounded-3xl border border-neutral-200/70 bg-white shadow-[0_12px_40px_-12px_rgba(11,37,69,0.25)] lg:hidden">
          <nav className="flex flex-col gap-1 p-4" aria-label="Mobile">
            <Link href="/" onClick={closeMobile} className="rounded-lg px-3 py-3 text-base font-medium text-brand-700 hover:bg-brand-50">Home</Link>
            <div className="pt-2 text-xs font-semibold uppercase tracking-wider text-brand-400">NOC Services</div>
            {SERVICES.map((item) => (
              <Link key={item.href} href={item.href} onClick={closeMobile} className="rounded-lg px-3 py-2.5 text-base font-medium text-brand-700 hover:bg-brand-50">
                {item.label}
              </Link>
            ))}
            <Link href="/calculator" onClick={closeMobile} className="rounded-lg px-3 py-3 text-base font-medium text-brand-700 hover:bg-brand-50">Calculator</Link>
            <Link href="/pricing" onClick={closeMobile} className="rounded-lg px-3 py-3 text-base font-medium text-brand-700 hover:bg-brand-50">Pricing</Link>
            <Link href="/msp-lead-generation" onClick={closeMobile} className="rounded-lg px-3 py-3 text-base font-medium text-brand-700 hover:bg-brand-50">MSP Lead Gen</Link>
            <Link href="/about" onClick={closeMobile} className="rounded-lg px-3 py-3 text-base font-medium text-brand-700 hover:bg-brand-50">About</Link>
            <Link href="/case-studies" onClick={closeMobile} className="rounded-lg px-3 py-3 text-base font-medium text-brand-700 hover:bg-brand-50">Case Studies</Link>
            <Link href="/contact" onClick={closeMobile} className="rounded-lg px-3 py-3 text-base font-medium text-brand-700 hover:bg-brand-50">Contact</Link>
            <Link href="/contact" onClick={closeMobile} className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-neutral-950 px-6 py-3.5 text-base font-medium text-white transition hover:bg-neutral-800">
              Contact us
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
