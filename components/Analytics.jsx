import { useEffect } from 'react';
import { useRouter } from 'next/router';
import {
  isCalendlyHref,
  isCalendlyMessage,
  trackFileDownload,
  trackPageView,
  trackScopingCallBooked,
  trackScopingCallClick,
} from '../lib/analytics';

function fileParts(href) {
  try {
    const url = new URL(href, window.location.origin);
    const name = decodeURIComponent(url.pathname.split('/').pop() || '');
    const extension = (name.split('.').pop() || '').toLowerCase();
    if (!name || !extension || name === extension) return null;
    return { fileName: name, fileExtension: extension, linkUrl: url.pathname };
  } catch {
    return null;
  }
}

export default function Analytics() {
  const router = useRouter();

  useEffect(() => {
    const send = (url) => {
      window.setTimeout(() => trackPageView(url), 0);
    };
    send(router.asPath);
    const onRoute = (url) => send(url);
    router.events.on('routeChangeComplete', onRoute);
    return () => router.events.off('routeChangeComplete', onRoute);
  }, [router]);

  useEffect(() => {
    const onClick = (event) => {
      const anchor = event.target && event.target.closest ? event.target.closest('a') : null;
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      if (anchor.dataset.scopingCall === 'true' || isCalendlyHref(href)) {
        trackScopingCallClick(isCalendlyHref(href) ? href : undefined);
      }
      if (anchor.dataset.download === 'true' || /\/downloads\//.test(href)) {
        const file = fileParts(href);
        if (file) trackFileDownload(file);
      }
    };

    const onMessage = (event) => {
      if (isCalendlyMessage(event)) trackScopingCallBooked();
    };

    document.addEventListener('click', onClick);
    window.addEventListener('message', onMessage);
    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('message', onMessage);
    };
  }, []);

  return null;
}
