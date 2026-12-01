import { Mail, Phone } from 'lucide-react';
import { contact } from '../../config/site.js';
import { Button } from '../ui/Button.jsx';

/**
 * Shown after a valid submit. Honest about what happened: the visitor's email
 * app was opened with their message; nothing was sent by the website itself.
 */
export function MailtoNotice({ href, resultRef, onBack, className = '' }) {
  return (
    <div ref={resultRef} tabIndex={-1} role="status" className={`flex flex-col items-center justify-center p-10 text-center ${className}`}>
      <span className="flex size-16 items-center justify-center rounded-full bg-teal-tint text-teal">
        <Mail className="size-8" aria-hidden="true" />
      </span>
      <h3 className="mt-6 font-display text-2xl font-bold text-navy">Finish sending in your email app</h3>
      <p className="mt-3 max-w-md leading-relaxed text-muted">
        We have opened your email app with your message filled in. Press <strong className="text-ink">Send</strong> there to reach our team.
      </p>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
        Email app didn&apos;t open? Write to{' '}
        <a href={`mailto:${contact.email}`} className="font-medium text-teal underline underline-offset-2">
          {contact.email}
        </a>{' '}
        or call{' '}
        <a href={`tel:${contact.phoneHref}`} className="font-medium text-teal underline underline-offset-2">
          {contact.phone}
        </a>
        .
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href={href}>
          Open email again <Mail className="size-4" aria-hidden="true" />
        </Button>
        <Button href={`tel:${contact.phoneHref}`} variant="secondary">
          Call us <Phone className="size-4" aria-hidden="true" />
        </Button>
      </div>
      <button type="button" onClick={onBack} className="mt-5 inline-flex min-h-11 cursor-pointer items-center text-sm font-semibold text-muted hover:text-navy">
        Back to the form
      </button>
    </div>
  );
}
