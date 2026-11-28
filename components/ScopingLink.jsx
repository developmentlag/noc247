import { useEffect, useState } from 'react';
import { CALENDLY_URL, calendlyUrl } from '../lib/analytics';

export default function ScopingLink({ className, children, href, style }) {
  const [url, setUrl] = useState(href || CALENDLY_URL);

  useEffect(() => {
    if (href && href.indexOf('calendly.com') === -1) return;
    setUrl(calendlyUrl(window.location.search));
  }, [href]);

  const external = url.indexOf('calendly.com') !== -1;
  return (
    <a
      href={url}
      className={className}
      style={style}
      data-scoping-call={external ? 'true' : undefined}
      {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
    >
      {children}
    </a>
  );
}
