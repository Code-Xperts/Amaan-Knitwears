import { AlertCircle, Send } from 'lucide-react';
import { useRef, useState } from 'react';
import { enabledServices, itServices, quote } from '../../config/site.js';
import { useQuote } from '../../lib/quoteStore.js';
import { EMAIL_RE, PHONE_RE, buildMailto } from '../../lib/submit.js';
import { Button } from '../ui/Button.jsx';
import { Field } from './Field.jsx';
import { MailtoNotice } from './MailtoNotice.jsx';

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
  consent: 'Consent',
};

const EMPTY = {
  fullName: '', companyName: '', email: '', phone: '', country: '', service: '', material: '',
  quantity: '', deliveryDate: '', requirements: '', consent: false,
};

const today = () => new Date().toISOString().slice(0, 10);

function validate(v) {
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
  if (!v.consent) e.consent = 'Please confirm so we can respond to your inquiry';
  return e;
}

export function QuoteForm() {
  const { service: preselected } = useQuote();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [mailto, setMailto] = useState(''); // set after a valid submit → shows the "finish in your email app" step
  const resultRef = useRef(null);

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
    const msg = validate(values)[k];
    if (msg && (values[k] !== '' || k === 'email')) setErrors((er) => ({ ...er, [k]: msg }));
  };

  const isIT = values.service === itServices.id;
  const svcOptions = [
    ...enabledServices.map((s) => ({ value: s.id, label: s.title })),
    ...(itServices.items.some((i) => i.enabled) ? [{ value: itServices.id, label: `IT / Software Development (${itServices.partner})` }] : []),
    { value: 'other', label: 'Other / Not sure yet' },
  ];

  function onSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      // Move focus to the first invalid field; its error is shown directly below it
      const first = Object.keys(LABELS).find((k) => found[k]);
      requestAnimationFrame(() => document.getElementById(first)?.focus());
      return;
    }
    const svc = svcOptions.find((o) => o.value === values.service)?.label ?? values.service;
    const href = buildMailto(`Quotation request: ${values.companyName.trim()} · ${svc}`, [
      [LABELS.fullName, values.fullName.trim()],
      [LABELS.companyName, values.companyName.trim()],
      [LABELS.email, values.email.trim()],
      [LABELS.phone, values.phone.trim()],
      [LABELS.country, values.country.trim()],
      [LABELS.service, svc],
      [LABELS.material, isIT ? '' : values.material],
      [LABELS.quantity, values.quantity.trim()],
      [LABELS.deliveryDate, values.deliveryDate],
      [LABELS.requirements, values.requirements.trim()],
    ]);
    setMailto(href);
    window.location.href = href;
    requestAnimationFrame(() => resultRef.current?.focus());
  }

  if (mailto) {
    return (
      <MailtoNotice
        href={mailto}
        resultRef={resultRef}
        className="min-h-[420px] rounded-lg bg-white"
        onBack={() => setMailto('')}
      />
    );
  }


  return (
    <form noValidate onSubmit={onSubmit} className="relative space-y-6 rounded-lg bg-white p-6 sm:p-8 lg:p-10" aria-describedby="quote-form-note">
      <div>
        <h3 className="font-display text-xl font-bold text-navy">Quotation request</h3>
        <p id="quote-form-note" className="mt-1.5 text-sm text-muted">
          Fields marked <span className="text-red-700">*</span> are required. Your details are used only to respond to this inquiry.
        </p>
      </div>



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

      <div>
        <Button as="button" type="submit" className="w-full sm:w-auto">
          Submit Quotation Request <Send className="size-4" aria-hidden="true" />
        </Button>
        <p className="mt-3 text-xs text-muted">Submitting opens your email app with your request filled in. You can attach shade references or specifications there.</p>
      </div>
    </form>
  );
}
