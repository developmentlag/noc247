import Head from 'next/head';

const ORIGIN = 'https://www.noc247.io';

export function robotsContent() {
  return process.env.NEXT_PUBLIC_ROBOTS || 'index, follow';
}

export default function PageMeta({
  title,
  description,
  path,
  jsonLd,
  ogType = 'website',
  publishedTime,
  image = '/og-default.png',
  robots,
}) {
  const url = `${ORIGIN}${path}`;
  const imageUrl = image.startsWith('http') ? image : `${ORIGIN}${image}`;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta name="robots" content={robots || robotsContent()} />
      <meta property="og:type" content={ogType} />
      {publishedTime ? <meta property="article:published_time" content={publishedTime} /> : null}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:site_name" content="NOC247" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(Array.isArray(jsonLd) ? jsonLd.filter(Boolean) : jsonLd),
          }}
        />
      ) : null}
    </Head>
  );
}

export { organizationJsonLd, webPageGraph as webPageJsonLd } from '../lib/site';

export function faqJsonLd() {
  return null;
}
