import ArticleShell from '../../components/ArticleShell';
import PresentBody from '../../components/PresentBody';
import { loadCase } from '../../lib/content';

const PAGES = {
  'us-msp-after-hours-noc': {
    file: 'case-us.md',
    title: 'Worked Example: US MSP After-Hours NOC | NOC247',
    description:
      'A fictional worked example of after-hours NOC cover for a US MSP using ConnectWise. Not a client result.',
    h1: 'Worked example: after-hours cover for a US MSP',
    crumb: 'US MSP after-hours NOC',
    lang: 'en-US',
    image: '/og/case-us.png',
    hero: '/illustrations/region-us.webp',
    alt: 'Night map of Texas with city lights at Dallas, Houston and Austin.',
    mid: 'The quickest way to see how much of your overnight noise needs a person is to send us a week of it.',
  },
  'uk-msp-out-of-hours-noc': {
    file: 'case-uk.md',
    title: 'Worked Example: UK MSP Out-of-Hours NOC | NOC247',
    description:
      'A fictional worked example of out-of-hours NOC cover for a UK MSP using NinjaOne and HaloPSA. Not a client result.',
    h1: 'Worked example: out-of-hours cover for a UK MSP',
    crumb: 'UK MSP out-of-hours NOC',
    lang: 'en-GB',
    image: '/og/case-uk.png',
    hero: '/illustrations/region-uk.webp',
    alt: 'Night map of the United Kingdom with city lights at London, Manchester and Edinburgh.',
    mid: 'Send one week of your out-of-hours alerts and see which pages needed a person.',
  },
  'australia-msp-24x7-noc': {
    file: 'case-au.md',
    title: 'Worked Example: Australian MSP NOC Cover | NOC247',
    description:
      'A fictional worked example of NOC cover for an Australian MSP across Sydney and Perth time zones. Not a client result.',
    h1: 'Worked example: NOC cover for an Australian MSP',
    crumb: 'Australian MSP 24/7 NOC',
    lang: 'en-AU',
    image: '/og/case-au.png',
    hero: '/illustrations/region-au.webp',
    alt: 'Night map of Australia with city lights at Sydney and Perth.',
    mid: 'Send one week of your after-hours alerts and see which pages needed a person.',
  },
  'europe-msp-multi-country-noc': {
    file: 'case-eu.md',
    title: 'Worked Example: Multi-Country MSP NOC | NOC247',
    description:
      'A fictional worked example of NOC cover for an MSP with clients in three countries. Not a client result. Delivery in the example is from Mumbai.',
    h1: 'Worked example: NOC cover for an MSP with clients in three countries',
    crumb: 'European MSP multi-country NOC',
    lang: 'en-US',
    image: '/og/case-eu.png',
    hero: '/illustrations/region-eu.webp',
    alt: 'Night map of the Netherlands, Belgium and western Germany with city lights at Amsterdam, Brussels and Frankfurt.',
    mid: 'Send one week of your after-hours alerts and see which pages needed a person.',
  },
};

function graph(slug, page, faq) {
  const url = `https://www.noc247.io/case-studies/${slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: page.h1,
        description: page.description,
        datePublished: '2026-11-16',
        dateModified: '2026-11-16',
        author: { '@type': 'Organization', name: 'NOC247', url: 'https://www.noc247.io' },
        publisher: {
          '@type': 'Organization',
          name: 'NOC247',
          url: 'https://www.noc247.io',
          logo: { '@type': 'ImageObject', url: 'https://www.noc247.io/logo.png' },
        },
        mainEntityOfPage: url,
        url,
        image: `https://www.noc247.io${page.image}`,
        inLanguage: page.lang,
      },

      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.noc247.io' },
          { '@type': 'ListItem', position: 2, name: 'Case studies', item: 'https://www.noc247.io/case-studies' },
          { '@type': 'ListItem', position: 3, name: page.crumb, item: url },
        ],
      },
    ],
  };
}

export default function CaseStudyPage({ slug, banner, body, faq, headings }) {
  const page = PAGES[slug];
  const markdown = body.replace(/<!--\s*(REAL-RESULTS-SLOT:[^>]*?)\s*-->/g, '\n\n$1\n\n');
  return (
    <ArticleShell
      title={page.title}
      description={page.description}
      path={`/case-studies/${slug}`}
      jsonLd={graph(slug, page, faq)}
      ogType="article"
      publishedTime="2026-11-16"
      image={page.image}
      h1={page.h1}
      banner={banner}
      toc={headings}
      hero={{ src: page.hero, alt: page.alt, width: 1600, height: 900 }}
    >
      <PresentBody markdown={markdown} midAfter="The challenge" midText={page.mid} />
    </ArticleShell>
  );
}

export function getStaticPaths() {
  return {
    paths: Object.keys(PAGES).map((slug) => ({ params: { slug } })),
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  const page = PAGES[params.slug];
  const loaded = loadCase(page.file);
  return { props: { slug: params.slug, ...loaded } };
}
