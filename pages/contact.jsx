import MarketingShell from '../components/MarketingShell';
import PageMeta from '../components/PageMeta';
import LeadForm from '../components/LeadForm';
import CalendlyBlock from '../components/CalendlyBlock';
import { webPageGraph } from '../lib/site';

const title = 'Contact NOC247 | Scoping and Enquiries';
const description = 'Send a NOC enquiry or book the 30-minute scoping call. The form goes to hello@noc247.io. Engineers are based in Mumbai.';
const path = '/contact';

export default function ContactPage() {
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
            { name: 'Contact', href: path },
          ],
        })}
      />
      <section className="bg-white pt-14 pb-8 md:pt-20">
        <div className="container mx-auto grid max-w-5xl gap-10 px-4 md:grid-cols-2 md:px-8">
          <div>
            <h1 className="font-display text-4xl font-semibold tracking-tight text-brand-700">Contact NOC247</h1>
            <p className="mt-4 leading-7 text-brand-600">
              Use the form for a coverage question, a quote input list, or another request. You will see a confirmation on this page when it is accepted. We reply to the work email you enter. The inbox is hello@noc247.io.
            </p>
            <p className="mt-4 text-sm leading-6 text-brand-600">
              2nd Floor, Awfis, Kalpataru Prime, Wagle Industrial Estate, Thane West, Mumbai 400604, India. Engineers are based in Mumbai.
            </p>
          </div>
          <LeadForm
            variant="full"
            leadType="enquiry"
            intent="contact"
            submitLabel="Send the enquiry"
            successText="Received. We will reply to the work email you entered. If you also want a time on the calendar, use the booking section below."
          />
        </div>
      </section>
      <CalendlyBlock />
    </MarketingShell>
  );
}
