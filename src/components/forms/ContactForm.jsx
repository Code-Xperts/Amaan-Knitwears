import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { forms } from '../../config/site.js';
import { EMAIL_RE, PHONE_RE, submitForm } from '../../lib/submit.js';
import { Button } from '../ui/Button.jsx';
import { Field, Honeypot } from './Field.jsx';

const LABELS = { c_name: 'Name', c_email: 'Email', c_phone: 'Phone', c_message: 'Message', c_consent: 'Consent' };
const EMPTY = { c_name: '', c_email: '', c_phone: '', c_message: '', c_consent: false };

function validate(v) {
  const e = {};
  if (v.c_name.trim().length < 2) e.c_name = 'Enter your name';
  if (!EMAIL_RE.test(v.c_email.trim())) e.c_email = 'Enter a valid email address';
  if (v.c_phone.trim() && !PHONE_RE.test(v.c_phone.trim())) e.c_phone = 'Enter a valid phone number';
  if (v.c_message.trim().length < 10) e.c_message = 'Add a short message (at least 10 characters)';
  else if (v.c_message.trim().length > 2000) e.c_message = 'Use 2,000 characters or fewer';
  if (!v.c_consent) e.c_consent = 'Please confirm so we can reply';
  return e;
}

export function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [serverError, setServerError] = useState('');
  const [honey, setHoney] = useState('');
  const startedAt = useRef(0);
  const resultRef = useRef(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const set = (k) => (e) => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setValues((v) => ({ ...v, [k]: val }));
    if (errors[k]) setErrors(({ [k]: _d, ...rest }) => rest);
  };

  async function onSubmit(e) {
    e.preventDefault();
    if (status === 'submitting') return;
    const found = validate(values);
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
    fd.append('name', values.c_name.trim());
    fd.append('email', values.c_email.trim());
    fd.append('phone', values.c_phone.trim());
    fd.append('message', values.c_message.trim());
    fd.append('consent', String(values.c_consent));
    fd.append('website', honey);
    fd.append('startedAt', String(startedAt.current));
    try {
      await submitForm(forms.contactEndpoint, fd);
      setStatus('success');
      setValues(EMPTY);
      requestAnimationFrame(() => resultRef.current?.focus());
    } catch (err) {
      if (err.fieldErrors) {
        const mapped = Object.fromEntries(Object.entries(err.fieldErrors).map(([k, v]) => [`c_${k}`, v]));
        setErrors(mapped);
      }
      setServerError(err.message);
      setStatus('error');
      requestAnimationFrame(() => resultRef.current?.focus());
    }
  }

  if (status === 'success') {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="flex h-full min-h-[360px] flex-col items-center justify-center rounded-lg border border-line bg-white p-10 text-center">
        <CheckCircle2 className="size-10 text-teal" aria-hidden="true" />
        <h3 className="mt-5 font-display text-xl font-bold text-navy">Message received</h3>
        <p className="mt-2 max-w-sm text-muted">Thank you for getting in touch. Our team will reply shortly.</p>
        <Button
          as="button"
          type="button"
          variant="secondary"
          className="mt-7"
          onClick={() => {
            startedAt.current = Date.now();
            setStatus('idle');
          }}
        >
          Send another message
        </Button>
      </div>
    );
  }

  const submitting = status === 'submitting';
  return (
    <form noValidate onSubmit={onSubmit} className="relative space-y-5 rounded-lg border border-line bg-white p-6 sm:p-8" aria-labelledby="contact-form-title">
      <h3 id="contact-form-title" className="font-display text-xl font-bold text-navy">
        Send us a message
      </h3>
      {status === 'error' && serverError && (
        <div ref={resultRef} tabIndex={-1} role="alert" className="flex gap-3 rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <p>{serverError}</p>
        </div>
      )}
      <Honeypot value={honey} onChange={setHoney} />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="c_name" label={LABELS.c_name} required error={errors.c_name}>
          {(p) => <input {...p} type="text" autoComplete="name" className="field" value={values.c_name} onChange={set('c_name')} maxLength={100} />}
        </Field>
        <Field id="c_email" label={LABELS.c_email} required error={errors.c_email}>
          {(p) => <input {...p} type="email" inputMode="email" autoComplete="email" className="field" value={values.c_email} onChange={set('c_email')} maxLength={254} />}
        </Field>
      </div>
      <Field id="c_phone" label={LABELS.c_phone} error={errors.c_phone}>
        {(p) => <input {...p} type="tel" inputMode="tel" autoComplete="tel" className="field" value={values.c_phone} onChange={set('c_phone')} maxLength={20} />}
      </Field>
      <Field id="c_message" label={LABELS.c_message} required error={errors.c_message}>
        {(p) => <textarea {...p} rows={4} className="field resize-y" value={values.c_message} onChange={set('c_message')} maxLength={2000} />}
      </Field>
      <div>
        <label htmlFor="c_consent" className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted">
          <input
            id="c_consent"
            type="checkbox"
            checked={values.c_consent}
            onChange={set('c_consent')}
            aria-invalid={errors.c_consent ? 'true' : undefined}
            aria-describedby={errors.c_consent ? 'c_consent-error' : undefined}
            className="mt-1 size-4 shrink-0 cursor-pointer accent-teal"
          />
          <span>
            I agree to be contacted about my message, as described in the{' '}
            <a href="/privacy.html" className="font-medium text-teal underline underline-offset-2">
              Privacy Policy
            </a>
            .
          </span>
        </label>
        {errors.c_consent && (
          <p id="c_consent-error" className="field-error">
            <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
            {errors.c_consent}
          </p>
        )}
      </div>
      <Button as="button" type="submit" disabled={submitting} aria-busy={submitting}>
        {submitting ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending…
          </>
        ) : (
          <>
            Send Message <Send className="size-4" aria-hidden="true" />
          </>
        )}
      </Button>
    </form>
  );
}
