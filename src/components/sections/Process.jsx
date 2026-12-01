import { m } from 'framer-motion';
import { process } from '../../config/site.js';
import { Icon } from '../../lib/icons.jsx';
import { Media } from '../ui/Media.jsx';
import { Reveal } from '../ui/Reveal.jsx';

const ease = [0.22, 1, 0.36, 1];

export function Process() {
  const steps = process.steps;
  return (
    <section id="process" aria-labelledby="process-title" className="section-y overflow-hidden bg-white">
      <div className="container-x">
        <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">{process.eyebrow}</p>
            <h2 id="process-title" className="h-section mt-5">
              {process.title}
            </h2>
            <p className="lead mt-5 max-w-xl">{process.description}</p>
          </Reveal>
          <Reveal delay={0.1} className="hidden lg:block">
            <Media image={process.image} ratio="16/9" className="rounded-lg" sizes="480px" />
          </Reveal>
        </div>

        {/* Desktop: horizontal timeline */}
        <div className="relative mt-20 hidden lg:block">
          <div className="absolute top-7 right-[calc(100%/14)] left-[calc(100%/14)] h-px bg-line" aria-hidden="true" />
          <m.div
            className="absolute top-7 right-[calc(100%/14)] left-[calc(100%/14)] h-px origin-left bg-teal"
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 1.6, ease }}
          />
          <ol className="relative grid" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
          {steps.map((s, i) => (
            <m.li
              key={s.title}
              className="relative px-3 text-center"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, ease, delay: 0.15 + i * 0.16 }}
            >
              <span className="relative mx-auto flex size-14 items-center justify-center rounded-full border border-line bg-white text-teal shadow-[0_0_0_8px_#fff]">
                <Icon name={s.icon} className="size-6" />
              </span>
              <p className="mt-6 font-display text-xs font-bold tracking-[0.14em] text-copper-ink">STEP {String(i + 1).padStart(2, '0')}</p>
              <h3 className="mt-2 font-display text-base leading-snug font-bold text-navy">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.description}</p>
            </m.li>
          ))}
          </ol>
        </div>

        {/* Mobile / tablet: vertical timeline */}
        <div className="relative mt-14 lg:hidden">
          <div className="absolute top-2 bottom-2 left-6 w-px bg-line" aria-hidden="true" />
          <m.div
            className="absolute top-2 bottom-2 left-6 w-px origin-top bg-teal"
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.6, ease }}
          />
          <ol className="relative space-y-10">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} className="relative flex gap-6" delay={i * 0.05}>
              <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-line bg-white text-teal shadow-[0_0_0_6px_#fff]">
                <Icon name={s.icon} className="size-5" />
              </span>
              <div className="pt-1">
                <p className="font-display text-xs font-bold tracking-[0.14em] text-copper-ink">STEP {String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-1 font-display text-lg font-bold text-navy">{s.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{s.description}</p>
              </div>
            </Reveal>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
