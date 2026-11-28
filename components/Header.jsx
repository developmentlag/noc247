import React, { useState } from 'react';
import Link from 'next/link';

const MENUS = [
  {
    label: 'NOC services',
    items: [
      ['/managed-noc-services-for-msps', 'Managed NOC', 'Monitoring, triage and approved fixes'],
      ['/white-label-noc-services', 'White-label NOC', 'Your brand on the ticket'],
      ['/outsourced-noc', 'Outsourced NOC', 'A defined queue, your contract'],
      ['/247-noc-support', 'Hours and cover', 'Nights, weekends, planned absence'],
      ['/noc-service-levels', 'Service levels', 'What each clock measures'],
    ],
  },
  {
    label: 'Tools',
    items: [
      ['/rmm-integrations', 'RMM and PSA hub', 'How the tools fit together'],
      ['/ninjaone-noc', 'NinjaOne', 'Work inside your tenant'],
      ['/datto-rmm-noc', 'Datto RMM', 'Components, jobs, PSA handoff'],
      ['/connectwise-noc', 'ConnectWise Automate', 'Monitors and scripts'],
      ['/connectwise-psa-noc', 'ConnectWise PSA', 'Boards, notes and clocks'],
      ['/halo-psa-noc', 'HaloPSA', 'Queues and private notes'],
      ['/servicenow-noc-support', 'ServiceNow', 'ITSM, not a PSA'],
      ['/n-able-noc', 'N-able', 'N-central and N-sight'],
      ['/auvik-noc', 'Auvik', 'Network view beside the RMM'],
      ['/kaseya-noc', 'Kaseya VSA', 'Alarms and procedures'],
    ],
  },
  {
    label: 'Coverage',
    items: [
      ['/noc-services-for-msps-uk', 'United Kingdom', 'Out-of-hours around the UK day'],
      ['/noc-services-for-msps-us', 'United States', 'Client time zones and holidays'],
      ['/noc-services-for-msps-australia-new-zealand', 'Australia and New Zealand', 'Sydney, Perth, Auckland'],
      ['/noc-services-for-msps-singapore', 'Singapore', 'SGT hours and ticket ownership'],
      ['/enterprise-noc-services', 'Enterprise IT', 'A different buyer from an MSP'],
    ],
  },
  {
    label: 'Resources',
    items: [
      ['/resources', 'Resource library', 'Runbooks and checklists'],
      ['/resources/msp-shift-handover-checklist', 'Shift handover', 'What the next engineer needs'],
      ['/resources/msp-holiday-change-freeze-runbook', 'Holiday change freeze', 'Monitoring continues'],
      ['/resources/noc-sop-library', 'SOP library', 'Triage and escalation notes'],
      ['/blog', 'Articles', 'NOC operations writing'],
    ],
  },
];

function Menu({ menu, open, setOpen }) {
  const active = open === menu.label;
  return (
    <div className="relative" onMouseLeave={() => setOpen(null)}>
      <button
        type="button"
        className="flex items-center gap-1 text-[0.875rem] text-neutral-600 hover:text-neutral-950"
        aria-expanded={active}
        aria-haspopup="true"
        onClick={() => setOpen(active ? null : menu.label)}
        onMouseEnter={() => setOpen(menu.label)}
      >
        {menu.label}
        <span aria-hidden="true">{active ? '▴' : '▾'}</span>
      </button>
      {active ? (
        <div className="absolute left-0 top-full z-50 mt-2 w-80 rounded-2xl border border-neutral-200 bg-white p-2 shadow-xl">
          {menu.items.map(([href, name, detail]) => (
            <Link key={href} href={href} className="block rounded-xl px-3 py-2 hover:bg-neutral-50" onClick={() => setOpen(null)}>
              <span className="block text-sm font-semibold text-neutral-950">{name}</span>
              <span className="block text-xs text-neutral-500">{detail}</span>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [open, setOpen] = useState(null);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 md:px-6 md:pt-5">
      <div className="mx-auto flex min-h-16 max-w-[1400px] items-center justify-between gap-3 rounded-full border border-neutral-200/70 bg-white/90 px-4 py-2 shadow-[0_6px_28px_-8px_rgba(11,37,69,0.18)] backdrop-blur-md md:px-6">
        <Link href="/" className="font-sans text-xl font-bold tracking-[-0.04em] text-neutral-950" aria-label="NOC247 home">
          NOC247
        </Link>
        <nav className="hidden items-center gap-4 xl:flex" aria-label="Primary">
          {MENUS.map((menu) => (
            <Menu key={menu.label} menu={menu} open={open} setOpen={setOpen} />
          ))}
          <Link href="/pricing" className="text-[0.875rem] text-neutral-600 hover:text-neutral-950">Pricing</Link>
          <Link href="/about" className="text-[0.875rem] text-neutral-600 hover:text-neutral-950">About</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/contact" className="inline-flex items-center rounded-full bg-neutral-950 px-5 py-3 text-sm font-medium text-white hover:bg-neutral-800">
            Contact
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-neutral-200 xl:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((value) => !value)}
          >
            {mobileOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
      {mobileOpen ? (
        <nav className="mx-auto mt-2 max-w-[1400px] rounded-3xl border border-neutral-200 bg-white p-5 shadow-xl xl:hidden" aria-label="Mobile">
          {MENUS.map((menu) => (
            <div key={menu.label} className="mb-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">{menu.label}</p>
              {menu.items.map(([href, name]) => (
                <Link key={href} href={href} className="block py-1.5 text-sm text-neutral-800" onClick={() => setMobileOpen(false)}>
                  {name}
                </Link>
              ))}
            </div>
          ))}
          <Link href="/pricing" className="block py-1.5 text-sm font-medium" onClick={() => setMobileOpen(false)}>Pricing</Link>
          <Link href="/about" className="block py-1.5 text-sm font-medium" onClick={() => setMobileOpen(false)}>About</Link>
          <Link href="/msp-lead-generation" className="block py-1.5 text-sm text-neutral-600" onClick={() => setMobileOpen(false)}>MSP lead generation</Link>
        </nav>
      ) : null}
    </header>
  );
}
