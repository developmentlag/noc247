import { createContext, useContext, useEffect, useId, useRef, useState } from 'react';
import { readAttribution, trackFileDownload, trackGenerateLead } from '../lib/analytics';
import ScopingLink from './ScopingLink';

const SESSION_KEY = 'noc247_asset_ok';
const DownloadContext = createContext(null);
const GATED = /\.(pdf|csv|docx|xlsx)(\?|#|$)/i;

function readAccess() {
  try {
    return sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function writeAccess() {
  try {
    sessionStorage.setItem(SESSION_KEY, '1');
  } catch {
    /* session storage can be blocked; the in-memory flag still covers this tab */
  }
}

function fileMeta(href) {
  const path = href.split('?')[0].split('#')[0];
  const fileName = decodeURIComponent(path.split('/').pop() || 'download');
  const fileExtension = (fileName.split('.').pop() || '').toLowerCase();
  return { fileName, fileExtension, linkUrl: path };
}

function startDownload(href) {
  const link = document.createElement('a');
  link.href = href;
  link.setAttribute('download', '');
  document.body.appendChild(link);
  link.click();
  link.remove();
}

export function isGatedDownload(href) {
  return typeof href === 'string' && GATED.test(href);
}

export function useDownloadGate() {
  return useContext(DownloadContext);
}

export function GatedDownloadLink({ href, className, children }) {
  const gate = useDownloadGate();
  if (!gate || !isGatedDownload(href)) {
    return (
      <a className={className} href={href}>
        {children}
      </a>
    );
  }
  return (
    <button
      type="button"
      className={className && className.indexOf('btn-') !== -1 ? className : `cursor-pointer border-0 bg-transparent p-0 text-left font-inherit ${className || ''}`}
      onClick={() => gate.request({ href, label: children })}
    >
      {children}
    </button>
  );
}

export default function DownloadGate({ children }) {
  const titleId = useId();
  const dialogRef = useRef(null);
  const firstField = useRef(null);
  const lock = useRef(false);
  const memoryAccess = useRef(false);
  const [pending, setPending] = useState(null);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [errors, setErrors] = useState({});
  const [fields, setFields] = useState({ name: '', email: '', company: '', requirement: '' });

  const allowed = () => memoryAccess.current || readAccess();

  const deliver = (href) => {
    const meta = fileMeta(href);
    trackFileDownload(meta);
    startDownload(href);
  };

  const request = ({ href, label }) => {
    if (allowed()) {
      deliver(href);
      return;
    }
    setPending({ href, label: typeof label === 'string' ? label : fileMeta(href).fileName });
    setStatus('idle');
    setError('');
    setErrors({});
  };

  useEffect(() => {
    if (!pending || status === 'sent') return undefined;
    const node = firstField.current;
    if (node) node.focus();
    const onKey = (event) => {
      if (event.key === 'Escape' && status !== 'sending') {
        setPending(null);
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll('a, button, input, textarea, select');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [pending, status]);

  const onChange = (event) => {
    const { name, value } = event.target;
    setFields((current) => ({ ...current, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (lock.current || !pending) return;
    const nextErrors = {};
    if (!fields.name.trim()) nextErrors.name = 'Enter your name.';
    if (!fields.company.trim()) nextErrors.company = 'Enter the company name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) nextErrors.email = 'Enter a work email address.';
    if (!fields.requirement.trim()) nextErrors.requirement = 'Enter the main requirement.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    lock.current = true;
    setStatus('sending');
    setError('');
    const meta = fileMeta(pending.href);
    try {
      const response = await fetch('/api/send-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fields.name,
          company: fields.company,
          email: fields.email,
          requirement: fields.requirement,
          leadType: 'asset',
          asset: meta.fileName,
          page: window.location.pathname,
          attribution: readAttribution(),
        }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || 'We could not send your message. Please try again.');
      memoryAccess.current = true;
      writeAccess();
      trackGenerateLead('asset');
      deliver(pending.href);
      setStatus('sent');
      setFields({ name: '', email: '', company: '', requirement: '' });
    } catch (err) {
      lock.current = false;
      setStatus('idle');
      setError(err.message || 'We could not send your message. Please try again.');
    }
  };

  const inputClass =
    'mt-1 w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-base text-brand-700 outline-none focus:border-accent-500';

  return (
    <DownloadContext.Provider value={{ request }}>
      {children}
      {pending ? (
        <div className="fixed inset-0 z-[80] flex items-end justify-center bg-neutral-950/50 p-4 sm:items-center" role="presentation">
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-card"
          >
            <div className="flex items-start justify-between gap-4">
              <h2 id={titleId} className="font-display text-2xl text-brand-700">
                {status === 'sent' ? 'Download started' : 'Get the file'}
              </h2>
              <button type="button" className="rounded-full px-3 py-2 text-sm text-brand-700 hover:bg-neutral-100" onClick={() => setPending(null)}>
                Close
              </button>
            </div>
            {status === 'sent' ? (
              <div className="mt-4" role="status">
                <p className="leading-7 text-brand-600">Received. The file should be downloading now. We will reply to the work email you entered.</p>
                <p className="mt-4">
                  <ScopingLink className="btn-accent inline-flex">Book a 30-minute scoping call</ScopingLink>
                </p>
              </div>
            ) : (
              <form className="mt-4 grid gap-4" onSubmit={onSubmit} noValidate>
                <p className="text-sm leading-6 text-brand-600">{pending.label}</p>
                <label className="text-sm font-medium text-brand-700" htmlFor="asset-name">
                  Name
                  <input ref={firstField} id="asset-name" name="name" autoComplete="name" required maxLength={120} value={fields.name} onChange={onChange} className={inputClass} aria-invalid={errors.name ? 'true' : 'false'} aria-describedby={errors.name ? 'asset-name-error' : undefined} />
                  {errors.name ? <span id="asset-name-error" className="mt-1 block font-normal text-red-700">{errors.name}</span> : null}
                </label>
                <label className="text-sm font-medium text-brand-700" htmlFor="asset-email">
                  Work email
                  <input id="asset-email" name="email" type="email" inputMode="email" autoComplete="email" required maxLength={254} value={fields.email} onChange={onChange} className={inputClass} aria-invalid={errors.email ? 'true' : 'false'} aria-describedby={errors.email ? 'asset-email-error' : undefined} />
                  {errors.email ? <span id="asset-email-error" className="mt-1 block font-normal text-red-700">{errors.email}</span> : null}
                </label>
                <label className="text-sm font-medium text-brand-700" htmlFor="asset-company">
                  Company
                  <input id="asset-company" name="company" autoComplete="organization" required maxLength={200} value={fields.company} onChange={onChange} className={inputClass} aria-invalid={errors.company ? 'true' : 'false'} aria-describedby={errors.company ? 'asset-company-error' : undefined} />
                  {errors.company ? <span id="asset-company-error" className="mt-1 block font-normal text-red-700">{errors.company}</span> : null}
                </label>
                <label className="text-sm font-medium text-brand-700" htmlFor="asset-requirement">
                  Main requirement
                  <textarea id="asset-requirement" name="requirement" required rows={4} maxLength={4000} value={fields.requirement} onChange={onChange} className={inputClass} aria-invalid={errors.requirement ? 'true' : 'false'} aria-describedby={errors.requirement ? 'asset-requirement-error' : undefined} />
                  {errors.requirement ? <span id="asset-requirement-error" className="mt-1 block font-normal text-red-700">{errors.requirement}</span> : null}
                </label>
                {error ? <p className="text-sm text-red-700" role="alert">{error} You can correct the form and send it again.</p> : null}
                <button type="submit" className="btn-primary" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send and download'}
                </button>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </DownloadContext.Provider>
  );
}
