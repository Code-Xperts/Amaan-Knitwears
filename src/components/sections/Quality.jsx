import { m } from 'framer-motion';
import { Check, ShieldCheck } from 'lucide-react';
import { quality } from '../../config/site.js';
import { Media } from '../ui/Media.jsx';
import { staggerChild, staggerParent } from '../ui/motion.js';
import { Reveal } from '../ui/Reveal.jsx';

export function Quality() {
  const params = quality.parameters.filter((p) => p.enabled);
  return (
    <section id="quality" aria-labelledby="quality-title" className="section-y">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-12">
        <Reveal className="relative self-start lg:col-span-5">
          <Media image={quality.image} ratio="1/1" className="rounded-lg" sizes="(min-width:1024px) 480px, 100vw" />
          <Media
            image={quality.detailImage}
            ratio="1/1"
            className="absolute -bottom-8 -left-4 hidden w-40 rounded-lg border-4 border-paper shadow-xl sm:block lg:-left-8 lg:w-48"
            sizes="200px"
          />
        </Reveal>

        <div className="lg:col-span-7 lg:pl-8">
          <Reveal>
            <p className="eyebrow">{quality.eyebrow}</p>
            <h2 id="quality-title" className="h-section mt-5">
              {quality.title}
            </h2>
            <p className="lead mt-6 max-w-2xl">{quality.description}</p>
          </Reveal>

          <m.ul
            className="mt-10 grid gap-x-8 sm:grid-cols-2"
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-60px' }}
          >
            {params.map((p) => (
              <m.li key={p.title} variants={staggerChild} className="flex gap-4 border-t border-line py-5">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-teal text-white">
                  <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-navy">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{p.description}</p>
                </div>
              </m.li>
            ))}
          </m.ul>

          {quality.certifications.length > 0 && (
            <Reveal className="mt-10 rounded-lg border border-line bg-white p-6">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold tracking-wide text-navy uppercase">
                <ShieldCheck className="size-4 text-teal" aria-hidden="true" /> Certifications
              </h3>
              <ul className="mt-4 flex flex-wrap gap-3">
                {quality.certifications.map((c) => (
                  <li key={c.name} className="rounded-md border border-line px-4 py-2.5">
                    <p className="text-sm font-semibold text-navy">{c.name}</p>
                    {c.note && <p className="text-xs text-muted">{c.note}</p>}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
