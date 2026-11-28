export default function WorkflowDiagram({ title, steps }) {
  const width = 920;
  const boxWidth = 160;
  const gap = 24;
  const height = 168;
  return (
    <figure className="my-8">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height="auto"
        role="img"
        aria-label={title}
        className="max-w-full"
      >
        <title>{title}</title>
        {steps.map((step, index) => {
          const x = index * (boxWidth + gap);
          return (
            <g key={step.title}>
              <rect x={x} y="16" width={boxWidth} height="120" rx="14" fill="#f4f7fb" stroke="#0b2545" />
              <text x={x + 16} y="48" fill="#0b2545" fontSize="14" fontFamily="sans-serif">
                {index + 1}. {step.title}
              </text>
              {index < steps.length - 1 ? (
                <path
                  d={`M ${x + boxWidth} 76 H ${x + boxWidth + gap - 6}`}
                  stroke="#0b2545"
                  fill="none"
                  strokeWidth="1.5"
                />
              ) : null}
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-3 text-sm leading-6 text-brand-600">
        <p className="font-semibold text-brand-700">{title}</p>
        <ol className="mt-2 list-decimal space-y-2 pl-5">
          {steps.map((step) => (
            <li key={step.title}>
              <span className="font-medium text-brand-700">{step.title}. </span>
              {step.text}
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}
