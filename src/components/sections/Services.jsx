import { m } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { enabledServices, services } from '../../config/site.js';
import { useQuote } from '../../lib/quoteStore.js';
import { Media } from '../ui/Media.jsx';
import { SectionHeader } from '../ui/SectionHeader.jsx';
import { staggerChild, staggerParent } from '../ui/motion.js';

export function Services() {
  const { requestQuote } = useQuote();
  return (
    <section id="services" aria-labelledby="services-title" className="section-y">
      <div className="container-x">
        <SectionHeader id="services-title" eyebrow={services.eyebrow} title={services.title} description={services.description} />

        <m.ul
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3"
          variants={staggerParent}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
        >
          {enabledServices.map((s, i) => (
            <m.li key={s.id} variants={staggerChild}>
              <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-white transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-teal/30 hover:shadow-[0_24px_48px_-28px_rgb(13_27_41/0.45)] motion-reduce:hover:translate-y-0">
                <Media image={s.image} ratio="16/10" zoom sizes="(min-width:1024px) 380px, (min-width:640px) 50vw, 100vw">
                  <span className="absolute top-4 left-4 rounded-sm bg-navy-deep/80 px-2.5 py-1 font-display text-xs font-bold tracking-wider text-copper-light backdrop-blur">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </Media>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-xl font-bold text-navy">{s.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted">{s.description}</p>
                  <a
                    href="#quote-form"
                    onClick={(e) => {
                      e.preventDefault();
                      requestQuote(s.id);
                    }}
                    className="mt-6 inline-flex min-h-11 items-center gap-1.5 self-start text-sm font-semibold text-teal transition-colors hover:text-teal-dark"
                    aria-label={`Learn more about ${s.title} and request a quote`}
                  >
                    Learn More
                    <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            </m.li>
          ))}
        </m.ul>
      </div>
    </section>
  );
}
