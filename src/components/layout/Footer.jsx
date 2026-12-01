import { Mail, MapPin, Phone } from 'lucide-react';
import { company, contact, enabledServices, footer, social } from '../../config/site.js';
import { LinkedInIcon } from '../../lib/icons.jsx';
import { Logo } from '../ui/Logo.jsx';

const YEAR = new Date().getFullYear();
const footerServices = enabledServices.filter((s) => s.id !== 'textile-finishing').slice(0, 5);

export function Footer() {
  const addressLine = [contact.address.street, contact.address.city, contact.address.country].filter(Boolean).join(', ');

  return (
    <footer className="on-dark bg-navy-deep text-white/70" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="h-1 w-full bg-[linear-gradient(90deg,#167D8D_0_33%,#C89B6D_33%_66%,#14283B_66%)]" aria-hidden="true" />
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-10 lg:py-20">
        <div>
          <Logo tone="light" className="h-20!" />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed">{company.footerIntro}</p>
        </div>

        <nav aria-label="Footer quick links">
          <h3 className="font-display text-sm font-semibold text-white">Quick Links</h3>
          <ul className="mt-5 space-y-1">
            {footer.quickLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-flex min-h-10 items-center transition-colors hover:text-copper-light">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-display text-sm font-semibold text-white">Our Services</h3>
          <ul className="mt-5 space-y-1">
            {footerServices.map((s) => (
              <li key={s.id}>
                <a href="#services" className="inline-flex min-h-10 items-center transition-colors hover:text-copper-light">
                  {s.id === 'custom-solutions' ? 'Custom Solutions' : s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold text-white">Contact</h3>
          <ul className="mt-5 space-y-3 text-[0.95rem]">
            {addressLine && (
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-copper" aria-hidden="true" />
                <span>{addressLine}</span>
              </li>
            )}
            {contact.phone && (
              <li>
                <a href={`tel:${contact.phoneHref}`} className="flex min-h-10 items-center gap-3 transition-colors hover:text-white">
                  <Phone className="size-4 shrink-0 text-copper" aria-hidden="true" /> {contact.phone}
                </a>
              </li>
            )}
            <li>
              <a href={`mailto:${contact.email}`} className="flex min-h-10 items-center gap-3 break-all transition-colors hover:text-white">
                <Mail className="size-4 shrink-0 text-copper" aria-hidden="true" /> {contact.email}
              </a>
            </li>
          </ul>
          <div className="mt-6 flex gap-2">
            {social.linkedin && (
              <a
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn (opens in a new tab)"
                className="inline-flex size-11 items-center justify-center rounded-md border border-white/15 transition-colors hover:border-copper hover:text-copper-light"
              >
                <LinkedInIcon className="size-4" />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {YEAR} {company.name}. All Rights Reserved.
          </p>
          <ul className="flex items-center gap-2">
            {footer.legal.map((l, i) => (
              <li key={l.href} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true" className="text-white/30">|</span>}
                <a href={l.href} className="inline-flex min-h-10 items-center transition-colors hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
