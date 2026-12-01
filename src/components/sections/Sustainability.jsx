import { m } from 'framer-motion';
import { sustainability } from '../../config/site.js';
import { Icon } from '../../lib/icons.jsx';
import { Media } from '../ui/Media.jsx';
import { staggerChild, staggerParent } from '../ui/motion.js';
import { Reveal } from '../ui/Reveal.jsx';

export function Sustainability() {
  const practices = sustainability.practices.filter((p) => p.enabled);
  return (
    <section id="sustainability" aria-labelledby="sustain-title" className="section-y bg-earth">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow text-moss!">{sustainability.eyebrow}</p>
            <h2 id="sustain-title" className="h-section mt-5">
              {sustainability.title}
            </h2>
            <p className="lead mt-6 max-w-xl text-slate-600!">{sustainability.description}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <Media image={sustainability.image} ratio="16/10" className="rounded-lg" sizes="(min-width:1024px) 560px, 100vw" />
          </Reveal>
        </div>

        <m.ul
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3"
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {practices.map((p) => (
            <m.li key={p.title} variants={staggerChild} className="rounded-lg border border-moss/15 bg-white/70 p-6">
              <span className="flex size-11 items-center justify-center rounded-full bg-moss/10 text-moss">
                <Icon name={p.icon} className="size-5" />
              </span>
              <h3 className="mt-5 font-display text-base font-bold text-navy">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.description}</p>
            </m.li>
          ))}
        </m.ul>
      </div>
    </section>
  );
}
