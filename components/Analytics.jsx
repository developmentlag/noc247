import { useEffect } from 'react';
import { useRouter } from 'next/router';
import {
  calendlyPostMessageKind,
  captureLandingAttribution,
  isCalendlyHref,
  trackBookCallClick,
  trackCalendlyTimeSelected,
  trackFileDownload,
  trackPageView,
  trackScheduleCall,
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
    captureLandingAttribution();
  }, []);

  useEffect(() => {
    const send = (url) => {
      captureLandingAttribution();
      window.setTimeout(() => trackPageView(url), 0);
    };
    send(router.asPath);
    const onRoute = (url) => send(url);
    router.events.on('routeChangeComplete', onRoute);
    return () => router.events.off('routeChangeComplete', onRoute);
  }, [router]);

  useEffect(() => {
    const onClick = (event) => {
      const anchor = event.target && event.target.closest ? event.target.closest('a,button') : null;
      if (!anchor) return;
      const href = anchor.getAttribute('href') || '';
      if (anchor.dataset.scopingCall === 'true' || isCalendlyHref(href)) {
        trackBookCallClick(isCalendlyHref(href) ? href : undefined);
      }
      if (anchor.dataset.download === 'true' || /\/downloads\//.test(href)) {
        const file = fileParts(href);
        if (file) trackFileDownload(file);
      }
    };

    const onMessage = (event) => {
      const kind = calendlyPostMessageKind(event);
      if (kind === 'scheduled') trackScheduleCall();
      if (kind === 'time_selected') trackCalendlyTimeSelected();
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
