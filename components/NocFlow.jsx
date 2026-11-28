const STEPS = [
  {
    title: 'Alert in the RMM',
    text: 'A monitor fires on a device in the MSP tenant. The alert stays attached to that device.',
  },
  {
    title: 'NOC triage',
    text: 'The technician matches the customer, the check and any ticket already open for the same fault.',
  },
  {
    title: 'Approved runbook action',
    text: 'If the runbook names the step, it is run and the result is written down. If it does not, the step is not taken.',
  },
  {
    title: 'PSA ticket update',
    text: 'The note goes into the PSA or ITSM the morning desk already reads, under the MSP identity.',
  },
  {
    title: 'Escalation to the MSP',
    text: 'Work outside the runbook goes to the named contact. No answer moves to the fallback. Both attempts stay on the ticket.',
  },
  {
    title: 'Recovery check',
    text: 'The monitor is read again. A cleared check is noted. A check that is still failing stays open.',
  },
  {
    title: 'Morning handover',
    text: 'The receiving engineer sees the device, the checks, the owner and the next action. The shift ending does not close the ticket.',
  },
];

export default function NocFlow({ tool }) {
  return (
    <section className="bg-white pb-4" aria-labelledby="noc-flow-title">
      <div className="container mx-auto px-4 md:px-8">
        <div className="mx-auto max-w-3xl rounded-3xl border border-brand-100 bg-white p-6 shadow-card md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-600">Inside your tools</p>
          <h2 id="noc-flow-title" className="mt-2 font-display text-2xl text-brand-700 md:text-3xl">
            How the NOC runs from alert to handover
          </h2>
          <p className="mt-3 text-sm leading-6 text-brand-600">
            {tool
              ? `On this page the monitoring side is ${tool}. The path is the same: the alert starts in the monitoring tool, and the ticket is updated in the PSA or ITSM your desk reads.`
              : 'The alert starts in the RMM. The ticket is updated in the PSA or ITSM. NOC247 works in both with an account you create.'}
          </p>
          <ol className="mt-8">
            {STEPS.map((step, index) => (
              <li key={step.title} className="relative flex gap-4 pb-5 last:pb-0">
                {index < STEPS.length - 1 ? (
                  <span className="absolute left-5 top-11 h-[calc(100%-2.25rem)] w-px bg-[#d9e3f4]" aria-hidden="true" />
                ) : null}
                <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1f6feb] text-sm font-semibold text-white">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1 rounded-2xl border border-[#d9e3f4] bg-[#f7f9fc] px-4 py-3">
                  <p className="font-semibold text-[#0b2545]">{step.title}</p>
                  <p className="mt-1 text-sm leading-6 text-[#3d5270]">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <svg viewBox="0 0 640 72" className="mt-6 hidden w-full md:block" role="img" aria-label="Seven steps from the RMM alert to the morning handover">
            <title>Alert, triage, runbook, ticket, escalation, recovery, handover</title>
            {STEPS.map((step, index) => {
              const x = 8 + index * 90;
              return (
                <g key={step.title}>
                  <circle cx={x + 28} cy="28" r="16" fill="#1f6feb" />
                  <text x={x + 28} y="33" textAnchor="middle" fill="#ffffff" fontSize="13" fontFamily="sans-serif">
                    {index + 1}
                  </text>
                  {index < STEPS.length - 1 ? (
                    <path d={`M ${x + 46} 28 H ${x + 82}`} stroke="#0b2545" strokeWidth="1.5" />
                  ) : null}
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}
