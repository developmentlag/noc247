import Link from 'next/link';

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

export function RichText({ text }) {
  if (!text) return null;
  const nodes = [];
  let last = 0;
  let match;
  const pattern = new RegExp(LINK);
  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const label = match[1];
    const href = match[2];
    const external = /^https?:\/\//.test(href);
    if (external) {
      nodes.push(
        <a key={`${href}-${match.index}`} href={href} className="link-underline" rel="noreferrer noopener">
          {label}
        </a>
      );
    } else if (href.startsWith('/')) {
      nodes.push(
        <Link key={`${href}-${match.index}`} href={href} className="link-underline">
          {label}
        </Link>
      );
    } else {
      nodes.push(label);
    }
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return <>{nodes}</>;
}

export function Paragraphs({ items }) {
  if (!items) return null;
  return items.map((text) => (
    <p key={text} className="mt-3 leading-7 text-brand-600">
      <RichText text={text} />
    </p>
  ));
}
