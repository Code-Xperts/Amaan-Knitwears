import { m } from 'framer-motion';
import { useMemo, useState } from 'react';
import { machinery } from '../../config/site.js';
import { Button } from '../ui/Button.jsx';
import { Media } from '../ui/Media.jsx';
import { Reveal } from '../ui/Reveal.jsx';

const ALL = 'All Equipment';
const has = (v) => v !== null && v !== undefined && v !== '';

export function Machinery() {
  const items = useMemo(() => machinery.items.filter((i) => i.enabled), []);
  const categories = useMemo(
    () => [ALL, ...machinery.categories.filter((c) => items.some((i) => i.category === c))],
    [items],
  );
  const [filter, setFilter] = useState(ALL);
  const shown = filter === ALL ? items : items.filter((i) => i.category === filter);
  const anySpecs = items.some((i) => Object.values(i.specs ?? {}).some(has));

  if (!items.length) return null;

  return (
    <section id="machinery" aria-labelledby="machinery-title" className="section-y bg-paper">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
          <Reveal>
            <p className="eyebrow">{machinery.eyebrow}</p>
            <h2 id="machinery-title" className="h-section mt-5">
              {machinery.title}
            </h2>
            <p className="lead mt-5 max-w-2xl">{machinery.description}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line">
              {machinery.categories.map((c) => {
                const n = items.filter((i) => i.category === c).length;
                if (!n) return null;
                return (
                  <div key={c} className="bg-white p-4">
                    <dt className="text-xs font-medium text-muted">{c}</dt>
                    <dd className="mt-1 font-display text-sm font-bold text-navy">
                      {n} equipment type{n > 1 ? 's' : ''}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </Reveal>
        </div>

        <div role="group" aria-label="Filter machinery by process stage" className="mt-12 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              aria-pressed={filter === c}
              className={`min-h-11 cursor-pointer rounded-full border px-5 text-sm font-medium transition-colors duration-200 ${
                filter === c ? 'border-navy bg-navy text-white' : 'border-line bg-white text-muted hover:border-navy/40 hover:text-navy'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {shown.map((mc, i) => {
            const specs = Object.entries(mc.specs ?? {}).filter(([, v]) => has(v));
            return (
              <m.li
                key={mc.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(i, 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white transition-[border-color,box-shadow] duration-300 hover:border-teal/30 hover:shadow-[0_24px_48px_-28px_rgb(13_27_41/0.45)]">
                  <Media image={mc.image} ratio="4/3" zoom sizes="(min-width:1024px) 380px, (min-width:640px) 50vw, 100vw">
                    <span className="absolute top-4 left-4 rounded-sm bg-white/95 px-2.5 py-1 text-[0.7rem] font-semibold tracking-wide text-navy uppercase">
                      {mc.category}
                    </span>
                    {mc.image.kind !== 'own' && (
                      <span className="absolute top-4 right-4 rounded-sm bg-navy-deep/70 px-2 py-1 text-[0.65rem] font-medium text-white/80">
                        {mc.image.kind === 'artwork' ? 'Illustration' : 'Representative'}
                      </span>
                    )}
                  </Media>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-lg leading-snug font-bold text-navy">{mc.name}</h3>
                    <p className="mt-2.5 flex-1 text-[0.95rem] leading-relaxed text-muted">{mc.description}</p>
                    {specs.length > 0 && (
                      <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-4">
                        {specs.map(([k, v]) => (
                          <div key={k} className={k === 'make' ? 'col-span-2' : ''}>
                            <dt className="text-xs text-muted">{machinery.specLabels[k] ?? k}</dt>
                            <dd className="mt-0.5 text-sm font-semibold text-navy">{v}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                </article>
              </m.li>
            );
          })}
        </ul>

        <Reveal className="mt-12 flex flex-col items-start justify-between gap-6 rounded-lg border border-line bg-white p-6 sm:flex-row sm:items-center sm:p-8">
          <p className="max-w-2xl leading-relaxed text-muted">
            {!anySpecs && <span>{machinery.note} </span>}
            Tell us your material and batch sizes and we will confirm which equipment suits your order.
          </p>
          <Button href="#quote" arrow className="shrink-0">
            Discuss Your Requirements
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
