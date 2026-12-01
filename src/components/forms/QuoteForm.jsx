import { AlertCircle, CheckCircle2, Loader2, Paperclip, Send, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { enabledServices, forms, itServices, quote } from '../../config/site.js';
import { useQuote } from '../../lib/quoteStore.js';
import { EMAIL_RE, PHONE_RE, submitForm } from '../../lib/submit.js';
import { Button } from '../ui/Button.jsx';
import { Field, Honeypot } from './Field.jsx';

const LABELS = {
  fullName: 'Full Name',
  companyName: 'Company Name',
  email: 'Business Email',
  phone: 'Phone Number',
  country: 'Country',
  service: 'Required Service',
  material: 'Material Type',
  quantity: 'Estimated Quantity',
  deliveryDate: 'Required Delivery Date',
  requirements: 'Project Requirements',
  attachment: 'Attachment',
  consent: 'Consent',
};

const EMPTY = {
  fullName: '', companyName: '', email: '', phone: '', country: '', service: '', material: '',
  quantity: '', deliveryDate: '', requirements: '', consent: false,
};

const ALLOWED_EXT = forms.acceptedAttachments.split(',');
const today = () => new Date().toISOString().slice(0, 10);

function validate(v, file) {
  const e = {};
  const t = (k) => v[k].trim();
  if (t('fullName').length < 2) e.fullName = 'Enter your full name';
  else if (t('fullName').length > 100) e.fullName = 'Use 100 characters or fewer';
  if (t('companyName').length < 2) e.companyName = 'Enter your company name';
  else if (t('companyName').length > 150) e.companyName = 'Use 150 characters or fewer';
  if (!EMAIL_RE.test(t('email'))) e.email = 'Enter a valid email address, e.g. name@company.com';
  if (!PHONE_RE.test(t('phone'))) e.phone = 'Enter a valid phone number, including country code';
  if (t('country').length < 2) e.country = 'Enter your country';
  if (!v.service) e.service = 'Select the service you need';
  if (!v.material && v.service !== itServices.id) e.material = 'Select the material type';
  if (t('quantity').length > 100) e.quantity = 'Use 100 characters or fewer';
  if (v.deliveryDate && v.deliveryDate < today()) e.deliveryDate = 'Choose today or a future date';
  if (t('requirements').length < 20) e.requirements = 'Add a few more details (at least 20 characters)';
  else if (t('requirements').length > 3000) e.requirements = 'Use 3,000 characters or fewer';
  if (file) {
    const ext = `.${file.name.split('.').pop().toLowerCase()}`;
    if (!ALLOWED_EXT.includes(ext)) e.attachment = 'Upload a PDF, JPG, PNG or WebP file';
    else if (file.size > forms.maxAttachmentMB * 1024 * 1024) e.attachment = `File must be ${forms.maxAttachmentMB} MB or smaller`;
  }
  if (!v.consent) e.consent = 'Please confirm so we can respond to your inquiry';
  return e;
}

export function QuoteForm() {
  const { service: preselected } = useQuote();
  const [values, setValues] = useState(EMPTY);
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [serverError, setServerError] = useState('');
  const [honey, setHoney] = useState('');
  const startedAt = useRef(0);
  const fileRef = useRef(null);
  const resultRef = useRef(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  // Sync a service chosen via a "Learn More" link (adjust state during render, no effect needed)
  const [lastPreselected, setLastPreselected] = useState(preselected);
  if (preselected !== lastPreselected) {
    setLastPreselected(preselected);
    if (preselected) setValues((v) => ({ ...v, service: preselected }));
  }

  const set = (k) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setValues((v) => ({ ...v, [k]: val }));
    if (errors[k]) setErrors(({ [k]: _drop, ...rest }) => rest);
  };

  const onBlur = (k) => () => {
    const msg = validate(values, file)[k];
    if (msg && (values[k] !== '' || k === 'email')) setErrors((er) => ({ ...er, [k]: msg }));
  };

  const onFile = (e) => {
    const f = e.target.files?.[0] ?? null;
    setFile(f);
    const msg = f ? validate({ ...values, consent: true }, f).attachment : undefined;
    setErrors(({ attachment: _a, ...rest }) => (msg ? { ...rest, attachment: msg } : rest));
  };

  const clearFile = () => {
    setFile(null);
    if (fileRef.current) fileRef.current.value = '';
    setErrors(({ attachment: _a, ...rest }) => rest);
  };

  async function onSubmit(e) {
    e.preventDefault();
    if (status === 'submitting') return;
    const found = validate(values, file);
    setErrors(found);
    if (Object.keys(found).length) {
      // Move focus to the first invalid field; its error is shown directly below it
      const first = Object.keys(LABELS).find((k) => found[k]);
      requestAnimationFrame(() => document.getElementById(first)?.focus());
      return;
    }
    setStatus('submitting');
    setServerError('');
    const fd = new FormData();
    Object.entries(values).forEach(([k, v]) => fd.append(k, typeof v === 'boolean' ? String(v) : v.trim()));
    if (file) fd.append('attachment', file);
    fd.append('website', honey);
    fd.append('startedAt', String(startedAt.current));
    try {
      await submitForm(forms.quoteEndpoint, fd);
      setStatus('success');
      setValues(EMPTY);
      clearFile();
      requestAnimationFrame(() => resultRef.current?.focus());
    } catch (err) {
      if (err.fieldErrors) setErrors(err.fieldErrors);
      setServerError(err.message);
      setStatus('error');
      requestAnimationFrame(() => resultRef.current?.focus());
    }
  }

  if (status === 'success') {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="flex min-h-[420px] flex-col items-center justify-center rounded-lg bg-white p-10 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-teal-tint text-teal">
          <CheckCircle2 className="size-8" aria-hidden="true" />
        </span>
        <h3 className="mt-6 font-display text-2xl font-bold text-navy">Inquiry received</h3>
        <p className="mt-3 max-w-md leading-relaxed text-muted">
          Thank you. Your request has reached our team. {quote.responseNote}
        </p>
        <Button
          as="button"
          type="button"
          variant="secondary"
          className="mt-8"
          onClick={() => {
            startedAt.current = Date.now();
            setStatus('idle');
          }}
        >
          Send another inquiry
        </Button>
      </div>
    );
  }

  const submitting = status === 'submitting';
  const isIT = values.service === itServices.id;
  const svcOptions = [
    ...enabledServices.map((s) => ({ value: s.id, label: s.title })),
    ...(itServices.items.some((i) => i.enabled) ? [{ value: itServices.id, label: `IT / Software Development (${itServices.partner})` }] : []),
    { value: 'other', label: 'Other / Not sure yet' },
  ];

  return (
    <form noValidate onSubmit={onSubmit} className="relative space-y-6 rounded-lg bg-white p-6 sm:p-8 lg:p-10" aria-describedby="quote-form-note">
      <div>
        <h3 className="font-display text-xl font-bold text-navy">Quotation request</h3>
        <p id="quote-form-note" className="mt-1.5 text-sm text-muted">
          Fields marked <span className="text-red-700">*</span> are required. Your details are used only to respond to this inquiry.
        </p>
      </div>

      {status === 'error' && serverError && (
        <div ref={resultRef} tabIndex={-1} role="alert" className="flex gap-3 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>{serverError}</p>
        </div>
      )}

      <Honeypot value={honey} onChange={setHoney} />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="fullName" label={LABELS.fullName} required error={errors.fullName}>
          {(p) => <input {...p} type="text" autoComplete="name" className="field" value={values.fullName} onChange={set('fullName')} onBlur={onBlur('fullName')} maxLength={100} />}
        </Field>
        <Field id="companyName" label={LABELS.companyName} required error={errors.companyName}>
          {(p) => <input {...p} type="text" autoComplete="organization" className="field" value={values.companyName} onChange={set('companyName')} onBlur={onBlur('companyName')} maxLength={150} />}
        </Field>
        <Field id="email" label={LABELS.email} required error={errors.email}>
          {(p) => <input {...p} type="email" inputMode="email" autoComplete="email" className="field" value={values.email} onChange={set('email')} onBlur={onBlur('email')} maxLength={254} />}
        </Field>
        <Field id="phone" label={LABELS.phone} required error={errors.phone}>
          {(p) => <input {...p} type="tel" inputMode="tel" autoComplete="tel" placeholder="+92 …" className="field" value={values.phone} onChange={set('phone')} onBlur={onBlur('phone')} maxLength={20} />}
        </Field>
        <Field id="country" label={LABELS.country} required error={errors.country}>
          {(p) => <input {...p} type="text" autoComplete="country-name" className="field" value={values.country} onChange={set('country')} onBlur={onBlur('country')} maxLength={80} />}
        </Field>
        <Field id="service" label={LABELS.service} required error={errors.service}>
          {(p) => (
            <select {...p} className="field cursor-pointer" value={values.service} onChange={set('service')}>
              <option value="" disabled>
                Select a service
              </option>
              {svcOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          )}
        </Field>
        {!isIT && (
          <Field id="material" label={LABELS.material} required error={errors.material}>
            {(p) => (
              <select {...p} className="field cursor-pointer" value={values.material} onChange={set('material')}>
                <option value="" disabled>
                  Select material
                </option>
                {quote.materials.map((mt) => (
                  <option key={mt} value={mt}>
                    {mt}
                  </option>
                ))}
              </select>
            )}
          </Field>
        )}
        <Field id="quantity" label={LABELS.quantity} error={errors.quantity} hint="e.g. 2,000 kg or 5,000 metres">
          {(p) => <input {...p} type="text" className="field" value={values.quantity} onChange={set('quantity')} maxLength={100} />}
        </Field>
        <Field id="deliveryDate" label={LABELS.deliveryDate} error={errors.deliveryDate} className="sm:col-span-2 lg:col-span-1">
          {(p) => <input {...p} type="date" min={today()} className="field" value={values.deliveryDate} onChange={set('deliveryDate')} onBlur={onBlur('deliveryDate')} />}
        </Field>
      </div>

      <Field id="requirements" label={LABELS.requirements} required error={errors.requirements} hint={isIT ? 'What the software should do, users, platforms, integrations and timeline.' : 'Material composition, count/GSM, shades, fastness requirements, packing, etc.'}>
        {(p) => <textarea {...p} rows={5} className="field resize-y" value={values.requirements} onChange={set('requirements')} onBlur={onBlur('requirements')} maxLength={3000} />}
      </Field>

      <Field id="attachment" label="Shade references or specifications" error={errors.attachment} hint={`PDF, JPG, PNG or WebP · up to ${forms.maxAttachmentMB} MB`}>
        {(p) => (
          <div>
            <label
              htmlFor="attachment"
              className="flex min-h-14 cursor-pointer items-center gap-3 rounded-md border border-dashed border-slate-300 bg-paper px-4 py-3 text-sm transition-colors hover:border-teal focus-within:border-teal"
            >
              <Paperclip className="size-4 shrink-0 text-teal" aria-hidden="true" />
              <span className="min-w-0 flex-1 truncate text-muted">{file ? file.name : 'Choose a file to attach'}</span>
              <span className="shrink-0 font-semibold text-teal">Browse</span>
              <input {...p} ref={fileRef} type="file" accept={forms.acceptedAttachments} onChange={onFile} className="sr-only" required={false} />
            </label>
            {file && (
              <button type="button" onClick={clearFile} className="mt-2 inline-flex min-h-10 cursor-pointer items-center gap-1.5 text-sm text-muted hover:text-navy">
                <X className="size-4" aria-hidden="true" /> Remove attachment
              </button>
            )}
          </div>
        )}
      </Field>

      <div>
        <label htmlFor="consent" className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={set('consent')}
            aria-invalid={errors.consent ? 'true' : undefined}
            aria-describedby={errors.consent ? 'consent-error' : undefined}
            className="mt-1 size-4 shrink-0 cursor-pointer accent-teal"
          />
          <span>
            I agree that Amaan Knitwears may contact me about this inquiry, as described in the{' '}
            <a href="/privacy.html" className="font-medium text-teal underline underline-offset-2">
              Privacy Policy
            </a>
            .
          </span>
        </label>
        {errors.consent && (
          <p id="consent-error" className="field-error">
            <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
            {errors.consent}
          </p>
        )}
      </div>

      <Button as="button" type="submit" disabled={submitting} aria-busy={submitting} className="w-full sm:w-auto">
        {submitting ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending inquiry…
          </>
        ) : (
          <>
            Submit Quotation Request <Send className="size-4" aria-hidden="true" />
          </>
        )}
      </Button>
    </form>
  );
}
