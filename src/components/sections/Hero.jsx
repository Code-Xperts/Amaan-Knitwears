import { m, useReducedMotion } from 'framer-motion';
import { hero } from '../../config/site.js';
import { Button } from '../ui/Button.jsx';
import { CreditBadge } from '../ui/Media.jsx';

const ease = [0.22, 1, 0.36, 1];
const fade = (delay) => ({
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay },
});

export function Hero() {
  const reduce = useReducedMotion();
  return (
    <section id="home" aria-labelledby="hero-title" className="on-dark relative isolate overflow-hidden bg-navy-deep">
      {/* Background media */}
      <div className="absolute inset-0 -z-10">
        {hero.video && !reduce ? (
          <video
            className="size-full object-cover"
            src={hero.video}
            poster={hero.image.src}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        ) : (
          <m.img
            src={hero.image.src}
            srcSet={hero.image.srcSet}
            sizes="100vw"
            alt={hero.image.alt}
            fetchPriority="high"
            decoding="async"
            className="size-full object-cover"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.4, ease }}
          />
        )}
        <div className="absolute inset-0 bg-[linear-gradient(100deg,rgb(13_27_41/0.94)_0%,rgb(13_27_41/0.82)_42%,rgb(13_27_41/0.35)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy-deep to-transparent" />
        <CreditBadge credit={hero.image.credit} />
      </div>

      <div className="container-x flex min-h-[calc(100svh-5rem)] flex-col justify-center py-24 md:min-h-[calc(100svh-7.5rem)] lg:py-32">
        <div className="max-w-3xl">
          <m.p className="eyebrow" {...fade(0.1)}>
            {hero.eyebrow}
          </m.p>
          <m.h1
            id="hero-title"
            className="mt-6 font-display text-[2.75rem] leading-[1.02] font-extrabold tracking-[-0.035em] text-white sm:text-6xl lg:text-[5.25rem]"
            {...fade(0.2)}
          >
            {hero.title}
          </m.h1>
          <m.p className="mt-7 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl" {...fade(0.32)}>
            {hero.description}
          </m.p>
          <m.div className="mt-10 flex flex-col gap-3 sm:flex-row" {...fade(0.44)}>
            <Button href={hero.primaryCta.href} variant="copper" arrow>
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="ghostLight">
              {hero.secondaryCta.label}
            </Button>
          </m.div>
        </div>

        <m.ul
          className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-8 text-sm text-white/60 lg:mt-24"
          aria-label="Materials and services"
          {...fade(0.56)}
        >
          {hero.highlights.map((h) => (
            <li key={h} className="flex items-center gap-2.5">
              <span className="h-px w-4 bg-copper" aria-hidden="true" />
              {h}
            </li>
          ))}
        </m.ul>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.7rem] font-medium tracking-[0.2em] text-white/50 uppercase transition-colors hover:text-white md:flex"
        aria-label="Scroll to About section"
      >
        <span className="flex h-10 w-6 justify-center rounded-full border border-white/30 pt-2" aria-hidden="true">
          <span className="animate-scroll-dot size-1.5 rounded-full bg-copper" />
        </span>
        Scroll
      </a>
    </section>
  );
}
