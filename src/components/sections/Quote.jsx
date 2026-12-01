import { Clock, FileText, MessagesSquare } from 'lucide-react';
import { quote } from '../../config/site.js';
import { QuoteForm } from '../forms/QuoteForm.jsx';
import { Button } from '../ui/Button.jsx';
import { Reveal } from '../ui/Reveal.jsx';

const steps = [
  { icon: FileText, title: 'Share your requirements', text: 'Material, shades, quantities and timelines.' },
  { icon: MessagesSquare, title: 'We review the details', text: 'Our team checks feasibility and clarifies anything needed.' },
  { icon: Clock, title: 'Receive a tailored quote', text: 'Pricing and lead times based on your specification.' },
];

export function Quote() {
  return (
    <section id="quote" aria-labelledby="quote-title" className="on-dark relative overflow-hidden bg-navy-deep text-white">
      <div className="texture-threads absolute inset-0" aria-hidden="true" />
      <div
        className="absolute inset-0 opacity-15 mix-blend-luminosity"
        style={{ backgroundImage: 'url(/images/art/cta-weave.svg)', backgroundSize: 'cover' }}
        aria-hidden="true"
      />
      <div className="container-x section-y relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Request a Quotation</p>
          <h2 id="quote-title" className="mt-5 font-display text-[2.25rem] leading-[1.08] font-extrabold text-white sm:text-5xl">
            {quote.title}
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">{quote.description}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href={quote.primaryCta.href} variant="copper" arrow>
              {quote.primaryCta.label}
            </Button>
            <Button href={quote.secondaryCta.href} variant="ghostLight">
              {quote.secondaryCta.label}
            </Button>
          </div>
          <ol className="mt-12 space-y-6 border-t border-white/10 pt-10">
            {steps.map(({ icon: I, title, text }, i) => (
              <li key={title} className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-md border border-white/15 text-copper">
                  <I className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display font-semibold text-white">
                    <span className="sr-only">Step {i + 1}: </span>
                    {title}
                  </p>
                  <p className="mt-0.5 text-sm text-white/60">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal delay={0.1} id="quote-form" className="on-light scroll-mt-24 text-ink">
          <QuoteForm />
        </Reveal>
      </div>
    </section>
  );
}
