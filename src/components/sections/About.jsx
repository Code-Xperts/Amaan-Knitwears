import { m } from 'framer-motion';
import { about, company } from '../../config/site.js';
import { Icon } from '../../lib/icons.jsx';
import { Button } from '../ui/Button.jsx';
import { Media } from '../ui/Media.jsx';
import { staggerChild, staggerParent } from '../ui/motion.js';
import { Reveal } from '../ui/Reveal.jsx';

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y bg-white">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <Reveal className="relative">
          <Media image={about.image} ratio="4/5" className="rounded-lg" sizes="(min-width:1024px) 560px, 100vw" />
          <div
            className="absolute -right-3 -bottom-3 -z-0 hidden h-2/3 w-2/3 rounded-lg border border-copper/50 sm:block"
            aria-hidden="true"
            style={{ zIndex: -1 }}
          />
          <div className="absolute bottom-6 left-6 rounded-md bg-white/95 px-5 py-4 shadow-lg backdrop-blur sm:bottom-8 sm:left-8">
            <p className="font-display text-sm font-bold text-navy">Since {company.foundedYear}</p>
            <p className="mt-0.5 text-xs text-muted">Fibre · Yarn · Fabric dyeing</p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow">{about.eyebrow}</p>
            <h2 id="about-title" className="h-section mt-5">
              {about.title}
            </h2>
            <div className="mt-7 space-y-5">
              {about.paragraphs.map((p, i) => (
                <p key={i} className={i === 0 ? 'text-lg leading-relaxed text-ink' : 'leading-relaxed text-muted'}>
                  {p}
                </p>
              ))}
            </div>
          </Reveal>

          <m.dl
            className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2"
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            {about.highlights.map((h) => (
              <m.div key={h.label} variants={staggerChild} className="flex gap-4 bg-white p-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-teal-tint text-teal">
                  <Icon name={h.icon} className="size-5" />
                </span>
                <div>
                  <dt className="text-sm font-semibold text-navy">{h.label}</dt>
                  <dd className="mt-1">
                    {h.value !== null && h.value !== undefined ? (
                      <span className="font-display text-2xl font-extrabold text-navy">
                        {h.value}
                        {h.suffix}
                      </span>
                    ) : (
                      <span className="text-sm leading-snug text-muted">{h.caption}</span>
                    )}
                  </dd>
                </div>
              </m.div>
            ))}
          </m.dl>

          <Reveal delay={0.1} className="mt-10">
            <Button href={about.cta.href} variant="secondary" arrow>
              {about.cta.label}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
