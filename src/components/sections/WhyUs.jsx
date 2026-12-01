import { m } from 'framer-motion';
import { whyUs } from '../../config/site.js';
import { Icon } from '../../lib/icons.jsx';
import { SectionHeader } from '../ui/SectionHeader.jsx';

const parent = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } };
const child = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export function WhyUs() {
  return (
    <section id="why-us" aria-labelledby="why-title" className="section-y">
      <div className="container-x">
        <SectionHeader id="why-title" eyebrow={whyUs.eyebrow} title={whyUs.title} align="center" />
        <m.ul
          className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3"
          variants={parent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {whyUs.items.map((it, i) => (
            <m.li key={it.title} variants={child} className="relative pt-8">
              <span className="absolute top-0 left-0 h-px w-full bg-line" aria-hidden="true" />
              <span className="absolute top-0 left-0 h-0.5 w-12 bg-teal" aria-hidden="true" />
              <div className="flex items-center justify-between">
                <Icon name={it.icon} className="size-7 text-teal" strokeWidth={1.4} />
                <span className="font-display text-sm font-bold text-slate-400" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-6 font-display text-xl font-bold text-navy">{it.title}</h3>
              <p className="mt-2.5 leading-relaxed text-muted">{it.description}</p>
            </m.li>
          ))}
        </m.ul>
      </div>
    </section>
  );
}
