function Arrow({ direction }) {
  const down = direction === 'down';
  return (
    <span className={down ? 'noc-arrow noc-arrow--down' : 'noc-arrow noc-arrow--right'} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        {down ? <path d="M12 5v14M6 13l6 6 6-6" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
      </svg>
    </span>
  );
}

export function ProcessSteps({ steps, stack = false }) {
  return (
    <>
      <style>{`
        .noc-steps{display:flex;flex-direction:column;margin:1.5rem 0 0;padding:0;list-style:none}
        .noc-step{display:flex;flex-direction:column;align-items:center;min-width:0}
        .noc-card{width:100%;border:1px solid #d9e3f4;background:#f7f9fc;border-radius:1rem;padding:1rem 1rem 1.05rem}
        .noc-badge{display:inline-flex;align-items:center;justify-content:center;width:2rem;height:2rem;border-radius:999px;background:#1f6feb;color:#fff;font-size:.875rem;font-weight:600;line-height:1}
        .noc-card h3{margin:.7rem 0 0;color:#0b2545;font-size:1rem;font-weight:600;line-height:1.35}
        .noc-card p{margin:.35rem 0 0;color:#3d5270;font-size:.875rem;line-height:1.45}
        .noc-arrow{display:flex;align-items:center;justify-content:center;color:#1f6feb;padding:.4rem 0}
        .noc-arrow svg{width:1.25rem;height:1.25rem;display:block}
        .noc-arrow--right{display:none}
        @media (min-width:768px){
          .noc-steps--row{flex-direction:row;align-items:stretch}
          .noc-steps--row .noc-step{flex:1 1 0%;flex-direction:row;align-items:stretch}
          .noc-steps--row .noc-card{height:100%}
          .noc-steps--row .noc-arrow--down{display:none}
          .noc-steps--row .noc-arrow--right{display:flex;align-self:center;padding:0 .35rem}
        }
      `}</style>
      <ol className={stack ? 'noc-steps' : 'noc-steps noc-steps--row'}>
        {steps.map((step, index) => (
          <li key={step.title} className="noc-step">
            <article className="noc-card">
              <span className="noc-badge" aria-hidden="true">
                {index + 1}
              </span>
              <h3>
                <span className="sr-only">Step {index + 1}. </span>
                {step.title}
              </h3>
              <p>{step.text}</p>
            </article>
            {index < steps.length - 1 ? (
              <>
                <Arrow direction="down" />
                {stack ? null : <Arrow direction="right" />}
              </>
            ) : null}
          </li>
        ))}
      </ol>
    </>
  );
}

export default function WorkflowDiagram({ title, steps }) {
  return (
    <figure className="my-8">
      <figcaption className="font-display text-2xl text-brand-700 md:text-3xl">{title}</figcaption>
      <ProcessSteps steps={steps} />
    </figure>
  );
}
