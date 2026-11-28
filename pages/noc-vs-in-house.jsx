import Link from 'next/link';
import ContentPage from '../components/ContentPage';
import CoverageCalculator from '../components/CoverageCalculator';

const page = {
  path: '/noc-vs-in-house',
  title: 'In-house NOC vs Outsourced NOC | NOC247',
  description: 'Compare an in-house NOC and NOC247 on the same hours and devices. The calculator uses your rates. It does not invent a saving.',
  eyebrow: 'Comparison',
  h1: 'NOC247 versus an in-house NOC: compare the same coverage',
  lede: 'Compare the same hours and the same devices. A night person with a phone is not the same thing as a queue that is staffed when that person is on leave.',
  crumbs: [
    { name: 'Home', href: '/' },
    { name: 'In-house comparison', href: '/noc-vs-in-house' },
  ],
  sections: [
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
