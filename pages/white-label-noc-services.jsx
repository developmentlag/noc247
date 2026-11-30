import ContentPage from '../components/ContentPage';
import catalog from '../content/site/services';
import { webPageGraph } from '../lib/site';

const AREAS = ['United States', 'United Kingdom', 'Australia', 'New Zealand', 'Singapore'];

export default function Page() {
  const page = catalog.whiteLabel;
  const jsonLd = webPageGraph({
    path: page.path,
    title: page.title,
    description: page.description,
    crumbs: page.crumbs,
    extra: [
      {
        '@type': 'Service',
        '@id': 'https://www.noc247.io/white-label-noc-services#service',
        name: 'White-label NOC for MSPs',
        serviceType: 'White-label network operations center',
        url: 'https://www.noc247.io/white-label-noc-services',
        description: page.description,
        provider: { '@id': 'https://www.noc247.io/#organization' },
        areaServed: AREAS.map((name) => ({ '@type': 'Country', name })),
      },
    ],
  });
  return <ContentPage {...page} jsonLd={jsonLd} />;
}
