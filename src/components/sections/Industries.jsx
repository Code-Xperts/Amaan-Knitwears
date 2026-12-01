import { m } from 'framer-motion';
import { industries } from '../../config/site.js';
import { Icon } from '../../lib/icons.jsx';
import { SectionHeader } from '../ui/SectionHeader.jsx';
import { staggerChild, staggerParent } from '../ui/motion.js';

export function Industries() {
  return (
    <section id="industries" aria-labelledby="industries-title" className="section-y border-y border-line bg-white">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <SectionHeader
            id="industries-title"
            eyebrow={industries.eyebrow}
            title={industries.title}
            description={industries.description}
            className="lg:sticky lg:top-32 lg:self-start"
          />

          <m.ul
            className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2"
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
          >
            {industries.items.map((it, i) => (
              <m.li
                key={it.title}
                variants={staggerChild}
                className={`group bg-white p-7 transition-colors duration-300 hover:bg-paper ${
                  i === industries.items.length - 1 && industries.items.length % 2 === 1 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex items-start gap-5">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-md border border-line text-teal transition-colors duration-300 group-hover:border-teal group-hover:bg-teal group-hover:text-white">
                    <Icon name={it.icon} className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-navy">{it.title}</h3>
                    <p className="mt-1.5 leading-relaxed text-muted">{it.description}</p>
                  </div>
                </div>
              </m.li>
            ))}
          </m.ul>
        </div>
      </div>
    </section>
  );
}
