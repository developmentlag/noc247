const ORIGIN = 'https://www.noc247.io';

const ORGANIZATION = {
  name: 'NOC247',
  alternateName: 'NOC 24/7',
  url: ORIGIN,
  email: 'hello@noc247.io',
  telephone: null,
  sameAs: ['https://medium.com/@noc247io', 'https://www.quora.com/profile/NOC247'],
  address: {
    streetAddress: '2nd Floor, Awfis, Kalpataru Prime, Wagle Industrial Estate',
    addressLocality: 'Thane West',
    addressRegion: 'Maharashtra',
    postalCode: '400604',
    addressCountry: 'IN',
  },
  delivery:
    'Engineers are based in Mumbai, India. Serving an MSP in another country does not mean the engineers are based there.',
};

function organizationJsonLd() {
  return {
    '@type': 'Organization',
    '@id': `${ORIGIN}/#organization`,
    name: ORGANIZATION.name,
    alternateName: ORGANIZATION.alternateName,
    url: ORIGIN,
    email: ORGANIZATION.email,
    description:
      'NOC247 monitors, triages alerts, follows approved runbooks and updates the MSP PSA under the MSP brand. Engineers are based in Mumbai.',
    address: {
      '@type': 'PostalAddress',
      streetAddress: ORGANIZATION.address.streetAddress,
      addressLocality: ORGANIZATION.address.addressLocality,
      addressRegion: ORGANIZATION.address.addressRegion,
      postalCode: ORGANIZATION.address.postalCode,
      addressCountry: ORGANIZATION.address.addressCountry,
    },
    logo: {
      '@type': 'ImageObject',
      url: `${ORIGIN}/logo.png`,
    },
    sameAs: ORGANIZATION.sameAs,
  };
}

function breadcrumbJsonLd(crumbs) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.href.startsWith('http') ? crumb.href : `${ORIGIN}${crumb.href}`,
    })),
  };
}

function webPageGraph({ path, title, description, crumbs }) {
  const trail = crumbs && crumbs.length ? crumbs : [
    { name: 'Home', href: '/' },
    { name: title, href: path },
  ];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationJsonLd(),
      {
        '@type': 'WebPage',
        '@id': `${ORIGIN}${path}#webpage`,
        url: `${ORIGIN}${path}`,
        name: title,
        description,
        isPartOf: { '@id': `${ORIGIN}/#website` },
        about: { '@id': `${ORIGIN}/#organization` },
        inLanguage: 'en',
        publisher: { '@id': `${ORIGIN}/#organization` },
      },
      breadcrumbJsonLd(trail),
    ],
  };
}

module.exports = {
  ORIGIN,
  ORGANIZATION,
  organizationJsonLd,
  breadcrumbJsonLd,
  webPageGraph,
};
