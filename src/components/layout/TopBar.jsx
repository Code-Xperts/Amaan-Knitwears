import { Mail, MapPin, Phone } from 'lucide-react';
import { contact, social } from '../../config/site.js';
import { LinkedInIcon } from '../../lib/icons.jsx';

export function TopBar() {
  return (
    <div className="on-dark hidden bg-navy-deep text-[0.8rem] text-white/70 md:block">
      <div className="container-x flex h-10 items-center justify-between gap-6">
        <ul className="flex items-center gap-7">
          <li>
            <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2 transition-colors hover:text-white">
              <Mail className="size-3.5 text-copper" aria-hidden="true" />
              {contact.email}
            </a>
          </li>
          {contact.phone && (
            <li>
              <a href={`tel:${contact.phoneHref}`} className="inline-flex items-center gap-2 transition-colors hover:text-white">
                <Phone className="size-3.5 text-copper" aria-hidden="true" />
                {contact.phone}
              </a>
            </li>
          )}
          {contact.location && (
            <li className="hidden items-center gap-2 lg:inline-flex">
              <MapPin className="size-3.5 text-copper" aria-hidden="true" />
              {contact.location}
            </li>
          )}
        </ul>
        {social.linkedin && (
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Amaan Knitwears on LinkedIn (opens in a new tab)"
            className="-mr-2 inline-flex size-10 items-center justify-center transition-colors hover:text-white"
          >
            <LinkedInIcon className="size-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}
