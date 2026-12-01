import { m } from 'framer-motion';
import { ArrowUpRight, Check } from 'lucide-react';
import { itServices } from '../../config/site.js';
import { Icon } from '../../lib/icons.jsx';
import { useQuote } from '../../lib/quoteStore.js';
import { Button } from '../ui/Button.jsx';
import { Media } from '../ui/Media.jsx';
import { staggerChild, staggerParent } from '../ui/motion.js';
import { Reveal } from '../ui/Reveal.jsx';

export function ITServices() {
  const { requestQuote } = useQuote();
  const items = itServices.items.filter((i) => i.enabled);
  const products = (itServices.products ?? []).filter((p) => p.enabled);
  if (!items.length) return null;

  return (
    <section id="it-services" aria-labelledby="it-title" className="section-y border-t border-line bg-white">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="eyebrow">{itServices.eyebrow}</p>
            <h2 id="it-title" className="h-section mt-5">
              {itServices.title}
            </h2>
            <p className="lead mt-6">{itServices.description}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                as="button"
                type="button"
                arrow
                onClick={() => requestQuote(itServices.id)}
              >
                {itServices.cta.label}
              </Button>
              {itServices.website && (
                <Button href={itServices.website} target="_blank" rel="noopener noreferrer" variant="secondary">
                  Visit {itServices.partner}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </Button>
              )}
            </div>
          </Reveal>
          <Reveal delay={0.1} className="mt-12 hidden lg:block">
            <Media image={itServices.image} ratio="4/3" className="rounded-lg" sizes="480px" />
          </Reveal>
        </div>

        <m.ul
          className="grid gap-px self-start overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:col-span-7"
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {items.map((it) => (
            <m.li key={it.title} variants={staggerChild} className="group bg-white p-7 transition-colors duration-300 hover:bg-paper">
              <span className="flex size-12 items-center justify-center rounded-md bg-navy text-copper-light transition-colors duration-300 group-hover:bg-teal group-hover:text-white">
                <Icon name={it.icon} className="size-5" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-navy">{it.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{it.description}</p>
            </m.li>
          ))}
        </m.ul>

        <Reveal className="lg:hidden">
          <Media image={itServices.image} ratio="4/3" className="rounded-lg" sizes="100vw" />
        </Reveal>
      </div>

      {products.length > 0 && (
        <div className="container-x mt-20 lg:mt-24">
          <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Our Products</p>
              <h3 className="mt-4 font-display text-2xl font-bold text-navy sm:text-3xl">Software we build and run</h3>
            </div>
            <p className="max-w-md text-muted">Products designed and developed by {itServices.partner}.</p>
          </Reveal>
          <m.ul
            className="mt-10 grid gap-6 lg:grid-cols-2"
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
          >
            {products.map((p) => (
              <m.li key={p.name} variants={staggerChild}>
                <article className="flex h-full flex-col rounded-lg border border-line bg-paper p-7 sm:p-9">
                  <div className="flex items-center justify-between gap-4">
                    {p.logo ? (
                      <img src={p.logo} alt={p.logoAlt ?? `${p.name} logo`} className="h-12 w-auto" loading="lazy" />
                    ) : (
                      <h4 className="font-display text-3xl font-extrabold tracking-tight text-navy">
                        {p.name.slice(0, 5)}
                        <span className="text-teal">{p.name.slice(5)}</span>
                      </h4>
                    )}
                    <span className="rounded-full border border-line bg-white px-3 py-1 text-xs font-semibold text-muted">{p.category}</span>
                  </div>
                  {p.logo && <h4 className="sr-only">{p.name}</h4>}
                  <p className="mt-6 leading-relaxed text-ink">{p.description}</p>
                  <ul className="mt-6 space-y-2.5">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-3 text-[0.95rem] text-muted">
                        <Check className="mt-0.5 size-4 shrink-0 text-teal" strokeWidth={2.5} aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
                    <ul className="flex flex-wrap gap-2" aria-label={`${p.name} platforms`}>
                      {p.platforms.map((pl) => (
                        <li key={pl} className="rounded-sm bg-navy px-2.5 py-1 text-xs font-medium text-white">
                          {pl}
                        </li>
                      ))}
                    </ul>
                    {p.url && (
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-teal hover:text-teal-dark">
                        Learn more <ArrowUpRight className="size-4" aria-hidden="true" />
                        <span className="sr-only"> about {p.name} (opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                </article>
              </m.li>
            ))}
          </m.ul>
        </div>
      )}
    </section>
  );
}
