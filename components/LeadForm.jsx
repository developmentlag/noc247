import { useRef, useState } from 'react';
import { readAttribution, trackContactLead, trackGenerateLead } from '../lib/analytics';
import ScopingLink from './ScopingLink';

const INITIAL = {
  name: '',
  company: '',
  email: '',
  requirement: '',
  rmm: '',
  endpoints: '',
  website: '',
};

export default function LeadForm({
  leadType = 'enquiry',
  intent = '',
  variant = 'full',
  submitLabel = 'Send the request',
  successText = 'Received. We will reply to the work email you entered.',
  assetHref = '',
  assetLabel = '',
}) {
  const [fields, setFields] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const lock = useRef(false);

  const onChange = (event) => {
    const { name, value } = event.target;
    setFields((current) => ({ ...current, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (lock.current) return;
    const nextErrors = {};
    if (!fields.company.trim()) nextErrors.company = 'Enter the company name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) nextErrors.email = 'Enter a work email address.';
    if (!fields.requirement.trim()) nextErrors.requirement = 'Enter the main requirement.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus('idle');
      return;
    }

    lock.current = true;
    setStatus('sending');
    setError('');

    try {
      const response = await fetch('/api/send-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: fields.name,
          company: fields.company,
          email: fields.email,
          requirement: fields.requirement,
          rmm: fields.rmm,
          endpoints: fields.endpoints,
          website: fields.website,
          intent,
          leadType,
          page: window.location.pathname,
          attribution: readAttribution(),
        }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(payload.error || 'We could not send your message. Please try again.');
      }
      if (leadType === 'audit') trackGenerateLead('audit');
      else trackContactLead();
      setStatus('sent');
      setFields(INITIAL);
    } catch (err) {
      lock.current = false;
      setStatus('idle');
      setError(err.message || 'We could not send your message. Please try again.');
    }
  };

  if (status === 'sent') {
    return (
      <div className="rounded-2xl border border-brand-100 bg-brand-50/60 p-6 text-brand-700" role="status">
        <p>{successText}</p>
        {assetHref ? (
          <p className="mt-4">
            <a className="link-underline" href={assetHref} data-download="true">
              {assetLabel || 'Download the file'}
            </a>
          </p>
        ) : null}
        <p className="mt-4">
          <ScopingLink className="btn-accent inline-flex">Book a 30-minute scoping call</ScopingLink>
        </p>
      </div>
    );
  }

  const inputClass =
    'mt-1 w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-base text-brand-700 outline-none focus:border-accent-500';

  const field = (name, label, control) => (
    <label className="text-sm font-medium text-brand-700" htmlFor={`lead-${name}`}>
      {label}
      {control}
      {errors[name] ? (
        <span id={`lead-${name}-error`} className="mt-1 block text-sm font-normal text-red-700">
          {errors[name]}
        </span>
      ) : null}
    </label>
  );

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      {variant === 'full' ? (
        field(
          'name',
          'Name (optional)',
          <input id="lead-name" className={inputClass} name="name" value={fields.name} onChange={onChange} maxLength={120} autoComplete="name" />
        )
      ) : null}
      {field(
        'company',
        'Company',
        <input
          id="lead-company"
          className={inputClass}
          name="company"
          value={fields.company}
          onChange={onChange}
          required
          maxLength={200}
          autoComplete="organization"
          aria-invalid={errors.company ? 'true' : 'false'}
          aria-describedby={errors.company ? 'lead-company-error' : undefined}
        />
      )}
      {field(
        'email',
        'Work email',
        <input
          id="lead-email"
          className={inputClass}
          type="email"
          name="email"
          value={fields.email}
          onChange={onChange}
          required
          maxLength={254}
          autoComplete="email"
          inputMode="email"
          aria-invalid={errors.email ? 'true' : 'false'}
          aria-describedby={errors.email ? 'lead-email-error' : undefined}
        />
      )}
      {field(
        'requirement',
        'Main requirement',
        <textarea
          id="lead-requirement"
          className={inputClass}
          name="requirement"
          value={fields.requirement}
          onChange={onChange}
          required
          rows={4}
          maxLength={4000}
          aria-invalid={errors.requirement ? 'true' : 'false'}
          aria-describedby={errors.requirement ? 'lead-requirement-error' : undefined}
        />
      )}
      {variant === 'full' ? (
        <>
          {field(
            'rmm',
            'RMM or ITSM (optional)',
            <input id="lead-rmm" className={inputClass} name="rmm" value={fields.rmm} onChange={onChange} maxLength={100} />
          )}
          {field(
            'endpoints',
            'What should be in scope first (optional)',
            <input
              id="lead-endpoints"
              className={inputClass}
              name="endpoints"
              value={fields.endpoints}
              onChange={onChange}
              maxLength={100}
            />
          )}
        </>
      ) : null}
      <label className="hidden" aria-hidden="true">
        Website
        <input tabIndex={-1} autoComplete="off" name="website" value={fields.website} onChange={onChange} />
      </label>
      {error ? (
        <p className="text-sm text-red-700" role="alert">
          {error} You can correct the form and send it again.
        </p>
      ) : null}
      <button type="submit" className="btn-primary" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : submitLabel}
      </button>
    </form>
  );
}
