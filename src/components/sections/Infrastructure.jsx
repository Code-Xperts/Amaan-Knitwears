import { m } from 'framer-motion';
import { infrastructure } from '../../config/site.js';
import { Icon } from '../../lib/icons.jsx';
import { Button } from '../ui/Button.jsx';
import { Media } from '../ui/Media.jsx';
import { staggerChild, staggerParent } from '../ui/motion.js';
import { Reveal } from '../ui/Reveal.jsx';

export function Infrastructure() {
  const hasValues = infrastructure.metrics.some((x) => x.value !== null && x.value !== undefined);
  return (
    <section id="infrastructure" aria-labelledby="infra-title" className="on-dark section-y relative overflow-hidden bg-navy text-white">
      <div className="texture-threads absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">{infrastructure.eyebrow}</p>
            <h2 id="infra-title" className="h-section mt-5">
              {infrastructure.title}
            </h2>
            <p className="lead mt-6 max-w-xl">{infrastructure.description}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href={infrastructure.cta.href} variant="copper" arrow>
                {infrastructure.cta.label}
              </Button>
              <Button href="#machinery" variant="ghostLight">
                View Our Machinery
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="grid grid-cols-5 gap-4">
            <Media image={infrastructure.image} ratio="4/5" className="col-span-3 rounded-lg" sizes="(min-width:1024px) 340px, 60vw" />
            <div className="col-span-2 flex flex-col gap-4 pt-12">
              <Media image={infrastructure.secondaryImage} ratio="3/4" className="rounded-lg" sizes="(min-width:1024px) 220px, 40vw" />
              <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                <p className="font-display text-sm font-bold text-white">{infrastructure.facilities.length} capability areas</p>
                <p className="mt-1 text-xs leading-snug text-white/60">From lab dip to dispatch</p>
              </div>
            </div>
          </Reveal>
        </div>

        <m.ul
          className="mt-16 grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4"
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {infrastructure.facilities.map((f) => (
            <m.li key={f.title} variants={staggerChild} className="group bg-navy p-6 transition-colors duration-300 hover:bg-navy-soft sm:p-7">
              <Icon name={f.icon} className="size-6 text-copper" />
              <h3 className="mt-5 font-display text-base font-bold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{f.description}</p>
            </m.li>
          ))}
          <m.li variants={staggerChild} className="flex flex-col justify-between bg-teal p-6 sm:p-7">
            <p className="font-display text-lg leading-snug font-bold text-white">Have specific machinery or volume needs?</p>
            <a href="#quote" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">
              Tell us about your project
            </a>
          </m.li>
        </m.ul>

        <Reveal className="mt-12">
          <dl className="grid grid-cols-2 gap-y-8 border-t border-white/10 pt-10 lg:grid-cols-4">
            {infrastructure.metrics.map((x) => (
              <div key={x.label} className="pr-6">
                <dt className="text-sm text-white/60">{x.label}</dt>
                <dd className="mt-2">
                  {x.value !== null && x.value !== undefined ? (
                    <span className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                      {x.value}
                      {x.unit && <span className="ml-1.5 text-base font-semibold text-copper-light">{x.unit}</span>}
                    </span>
                  ) : (
                    <span className="font-display text-lg font-semibold text-white/85">{x.caption}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
          {!hasValues && (
            <p className="mt-6 text-sm text-white/50">
              Capacity and facility details are shared during project discussions, based on your material and volume requirements.
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}
