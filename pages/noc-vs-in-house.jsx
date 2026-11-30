import Link from 'next/link';
import ContentPage from '../components/ContentPage';
import CoverageCalculator from '../components/CoverageCalculator';

const page = {
  path: '/noc-vs-in-house',
  title: 'In-house NOC vs Outsourcing | NOC247',
  description:
    'An in-house NOC is your rota and payroll. NOC247 takes a named queue in your tools. A full week is 4.2 FTE, or 5.25 if 20 percent of paid hours are off the queue.',
  eyebrow: 'Comparison',
  h1: 'How an in-house NOC compares with outsourcing',
  lede: 'An in-house NOC is the MSP payroll, rota and holiday cover. Outsourcing that queue to NOC247 is a named set of hours and devices, worked in the MSP RMM and PSA. The client contract stays with the MSP.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'In-house comparison', href: '/noc-vs-in-house' },
  ],
  sections: [
    {
      id: 'compare',
      heading: 'How does an in-house NOC compare with outsourcing?',
      paragraphs: [
        'Compare the same hours, the same devices and the same actions. If the in-house desk only answers the phone and NOC247 also runs a step the runbook names, those are not the same job. The outsourced work is the [managed NOC](/managed-noc-services-for-msps). Whose name the client sees is the [white-label NOC](/white-label-noc-services).',
      ],
      table: {
        caption: 'An in-house NOC and a NOC247 queue, compared on the same scope.',
        headers: ['Topic', 'In-house NOC', 'NOC247'],
        rows: [
          ['Who staffs the queue', 'The MSP rota, including leave and training cover', 'NOC247, for the hours and devices named on the quote'],
          ['Seats for a continuous week', '168 / 40 is 4.2 full-time equivalents if no paid hour is lost. If 20 percent of paid hours are off the queue, 168 / (40 x 0.8) is 5.25. Three named shifts are not three people', 'Not a published headcount. The quote is for the queue, not for a named number of employees'],
          ['Cost', 'Loaded employment cost, plus tools the desk does not already have, plus a one-off transition if you build the desk', 'A quote. This page does not publish a NOC247 price or a saving'],
          ['Tools', 'The RMM and PSA the MSP chooses', 'A technician account in those same tools. Not a NOC247 platform'],
          ['What gets done', 'Whatever the MSP runbook and the MSP managers allow', 'Only actions the approved runbook names. Anything else is escalated'],
          ['Client and brand', 'The MSP', 'The MSP. NOC247 does not take the client contract'],
          ['What the MSP still does', 'The whole desk', 'Runbook approval, the client conversation, and escalations that come back'],
        ],
      },
    },
    {
      heading: 'Equal scope',
      paragraphs: [
        'Write the hours, the devices and the actions before you compare cost. If the in-house desk only answers the phone and the outsourced queue also retries a backup, you are not comparing the same work. The managed NOC page is the outsourced side of that list.',
      ],
    },
    {
      heading: 'Continuous staffing',
      paragraphs: [
        'A week of continuous cover is 168 hours. One person on a 40-hour week covers 40 of them. With no time lost to leave, 168 / 40 is 4.2 full-time equivalents. If 20 percent of paid hours are not on the queue, 168 / (40 x 0.8) is 5.25. Three named shifts are not three people, because leave, sickness and training still have to be covered.',
      ],
    },
    {
      heading: 'Employment and tool costs',
      paragraphs: [
        'Use loaded cost, not base salary: the employer cost of an hour, including the burdens you actually pay. Add the tools the desk needs if they are not already bought. Add a one-off transition cost and keep it one-off. Do not turn it into a percentage saving. Older marketing ranges in dollars are not used here.',
      ],
    },
    {
      heading: 'Retained MSP work',
      paragraphs: [
        'Even with NOC247 on the night queue, someone at the MSP still owns the runbook, the client conversation and the escalations that come back. Put those hours in the calculator. Leaving them at zero understates the in-house effort and flatters the comparison.',
      ],
    },
    {
      heading: 'Internal, hybrid or outsourced',
      list: [
        'Internal: your payroll, your rota, your holiday cover.',
        'Hybrid: your desk keeps the working day, NOC247 takes a named window.',
        'Outsourced for the full week: the queue on the quote sits with NOC247, and you still keep the contract and the approvals.',
      ],
      paragraphs: [
        'Read-only shadowing, if you want it before go-live, is observation. The team watches and writes what it would have done. It is not live cover and it is not a trial of the service.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Does this page show what we would save?',
      answer: 'No. It shows the seats and the cost of the inputs you type. A NOC247 price is a quote, not a line in this calculator.',
    },
    {
      question: 'Where did the old salary ranges go?',
      answer: 'They were marketing figures, not a measured payroll. They are not republished. Enter the rate you pay.',
    },
  ],
  cta: {
    heading: 'Review our coverage cost assumptions',
    body: 'Run the numbers, then bring the device list to a scoping call if you want a quote for the same window.',
    label: 'Review our coverage cost assumptions',
    href: '/calculator#assumptions',
    secondaryHref: '/pricing',
    secondaryLabel: 'See how a quote is built',
  },
};

export default function NocVsInHousePage() {
  return (
    <ContentPage
      {...page}
      extra={(
        <section className="bg-white pb-8">
          <div className="container mx-auto max-w-3xl px-4 md:px-8">
            <CoverageCalculator />
            <p className="mt-4 text-sm text-brand-600">
              The same calculator is on <Link href="/calculator" className="link-underline">its own page</Link> if you want to share that URL.
            </p>
          </div>
        </section>
      )}
    />
  );
}
