import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import { contact, contactSection } from '../../config/site.js';
import { ContactForm } from '../forms/ContactForm.jsx';
import { Reveal } from '../ui/Reveal.jsx';

export function Contact() {
  const a = contact.address;
  const addressLines = [a.street, [a.city, a.region, a.postalCode].filter(Boolean).join(', '), a.country].filter(Boolean);

  const cards = [
    addressLines.length > 0 && {
      icon: MapPin,
      label: 'Company Address',
      body: (
        <address className="not-italic">
          {addressLines.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </address>
      ),
      action: contact.mapLink && { href: contact.mapLink, text: 'Get directions', external: true },
    },
    contact.phone && {
      icon: Phone,
      label: 'Phone',
      body: <a href={`tel:${contact.phoneHref}`} className="hover:text-teal">{contact.phone}</a>,
      action: { href: `tel:${contact.phoneHref}`, text: 'Call now' },
    },
    {
      icon: Mail,
      label: 'Email',
      body: <a href={`mailto:${contact.email}`} className="break-all hover:text-teal">{contact.email}</a>,
      action: { href: `mailto:${contact.email}?subject=${encodeURIComponent('Inquiry from website')}`, text: 'Send an email' },
    },
    {
      icon: Clock,
      label: 'Business Hours',
      body: (
        <dl className="space-y-0.5">
          {contact.businessHours.map((h) => (
            <div key={h.days} className="flex flex-wrap gap-x-2">
              <dt>{h.days}:</dt>
              <dd className="text-ink">{h.hours}</dd>
            </div>
          ))}
        </dl>
      ),
    },
  ].filter(Boolean);

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">{contactSection.eyebrow}</p>
            <h2 id="contact-title" className="h-section mt-5">
              {contactSection.title}
            </h2>
            <p className="lead mt-5">{contactSection.description}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
          <Reveal className="flex flex-col gap-6">
            <ul className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
              {cards.map(({ icon: I, label, body, action }, i) => (
                <li key={label} className={`flex flex-col bg-white p-6 ${i === cards.length - 1 && cards.length % 2 === 1 ? 'sm:col-span-2' : ''}`}>
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-md bg-teal-tint text-teal">
                      <I className="size-[18px]" aria-hidden="true" />
                    </span>
                    <h3 className="text-sm font-semibold text-navy">{label}</h3>
                  </div>
                  <div className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-muted">{body}</div>
                  {action && (
                    <a
                      href={action.href}
                      {...(action.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="mt-4 inline-flex min-h-10 items-center gap-1.5 self-start text-sm font-semibold text-teal hover:text-teal-dark"
                    >
                      {action.text}
                      {action.external && <span className="sr-only"> (opens in a new tab)</span>}
                    </a>
                  )}
                </li>
              ))}
            </ul>

            {contact.mapEmbedUrl && (
              <div className="overflow-hidden rounded-lg border border-line bg-white">
                <iframe
                  title="Amaan Knitwears location on Google Maps"
                  src={contact.mapEmbedUrl}
                  className="block aspect-[16/10] w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                {contact.mapLink && (
                  <a href={contact.mapLink} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center gap-2 border-t border-line px-5 text-sm font-semibold text-teal hover:bg-paper">
                    <Navigation className="size-4" aria-hidden="true" /> Open in Google Maps
                  </a>
                )}
              </div>
            )}
          </Reveal>

          <Reveal delay={0.1}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
