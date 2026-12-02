import { AnimatePresence, m } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { gallery } from '../../config/site.js';
import { useBodyLock, useFocusTrap } from '../../lib/hooks.js';
import { needsAttribution } from '../../lib/credits.js';
import { Reveal } from '../ui/Reveal.jsx';

const ALL = 'All';

export function Gallery() {
  const categories = useMemo(() => [ALL, ...new Set(gallery.items.map((i) => i.category))], []);
  const [filter, setFilter] = useState(ALL);
  const [index, setIndex] = useState(null);
  const items = useMemo(() => (filter === ALL ? gallery.items : gallery.items.filter((i) => i.category === filter)), [filter]);
  const representative = gallery.items.some((i) => i.kind !== 'own');

  // Hidden until facility photos are added in site.js → gallery.items
  if (!gallery.items.length) return null;

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="section-y bg-white">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">{gallery.eyebrow}</p>
            <h2 id="gallery-title" className="h-section mt-5">
              {gallery.title}
            </h2>
            {representative && <p className="mt-4 text-sm text-muted">{gallery.representativeNote}</p>}
          </Reveal>

          <Reveal delay={0.1}>
            <div role="group" aria-label="Filter gallery by category" className="-mx-1 flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setFilter(c)}
                  aria-pressed={filter === c}
                  className={`min-h-10 cursor-pointer rounded-full border px-4 text-sm font-medium transition-colors duration-200 ${
                    filter === c ? 'border-navy bg-navy text-white' : 'border-line text-muted hover:border-navy/40 hover:text-navy'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <ul className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>li]:mb-5">
          {items.map((img, i) => (
            <m.li key={img.src} className="break-inside-avoid" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="group relative block w-full cursor-zoom-in overflow-hidden rounded-lg bg-navy-deep text-left"
                aria-label={`Open image: ${img.alt}`}
              >
                <GalleryImage img={img} />
                {needsAttribution(img.credit) && (
                  <span className="absolute top-2 right-2 z-10 rounded-sm bg-navy-deep/75 px-2 py-1 text-[0.65rem] leading-none text-white/85">
                    Photo: {img.credit.author} · {img.credit.license}
                  </span>
                )}
                <span className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-3">
                  <span>
                    <span className="block text-xs font-semibold tracking-[0.14em] text-copper-light uppercase">{img.category}</span>
                    <span className="mt-1 block text-sm leading-snug text-white/90">{img.alt}</span>
                  </span>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors group-hover:bg-white group-hover:text-navy">
                    <Expand className="size-4" aria-hidden="true" />
                  </span>
                </span>
              </button>
            </m.li>
          ))}
        </ul>
      </div>

      {createPortal(
        <AnimatePresence>{index !== null && <Lightbox items={items} index={index} setIndex={setIndex} />}</AnimatePresence>,
        document.body,
      )}
    </section>
  );
}

/** Reads natural size so the masonry tile reserves the right height before load. */
function GalleryImage({ img }) {
  const [ratio, setRatio] = useState(img.ratio ?? null);
  return (
    <img
      src={img.src}
      srcSet={img.srcSet}
      sizes="(min-width:1024px) 400px, (min-width:640px) 50vw, 100vw"
      alt=""
      loading="lazy"
      decoding="async"
      onLoad={(e) => !ratio && setRatio(`${e.currentTarget.naturalWidth}/${e.currentTarget.naturalHeight}`)}
      style={{ aspectRatio: ratio ?? '4/3' }}
      className="block w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
    />
  );
}

function Lightbox({ items, index, setIndex }) {
  const ref = useRef(null);
  const close = useCallback(() => setIndex(null), [setIndex]);
  const go = useCallback((d) => setIndex((i) => (i + d + items.length) % items.length), [items.length, setIndex]);
  const touch = useRef(null);
  useBodyLock(true);
  useFocusTrap(ref, true, close);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [go]);

  const img = items[index];
  if (!img) return null;

  return (
    <m.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      tabIndex={-1}
      className="on-dark fixed inset-0 z-[60] flex flex-col bg-navy-deep/95 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 text-white sm:px-6">
        <p className="text-sm text-white/70" aria-live="polite">
          {index + 1} / {items.length}
        </p>
        <button
          type="button"
          onClick={close}
          className="inline-flex size-11 cursor-pointer items-center justify-center rounded-md text-white/80 hover:bg-white/10 hover:text-white"
          aria-label="Close image viewer"
        >
          <X className="size-6" aria-hidden="true" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && close()}>
        <AnimatePresence mode="wait" initial={false}>
          <m.img
            key={img.src}
            src={img.src}
            srcSet={img.srcSet}
            sizes="90vw"
            alt={img.alt}
            className="max-h-full max-w-full rounded-md object-contain shadow-2xl"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />
        </AnimatePresence>
        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-2 inline-flex size-12 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white hover:text-navy sm:left-5"
              aria-label="Previous image"
            >
              <ChevronLeft className="size-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-2 inline-flex size-12 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-white hover:text-navy sm:right-5"
              aria-label="Next image"
            >
              <ChevronRight className="size-6" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      <div className="px-4 py-5 text-center sm:px-6">
        <p className="text-xs font-semibold tracking-[0.14em] text-copper-light uppercase">{img.category}</p>
        <p className="mt-1 text-sm text-white/80">{img.alt}</p>
        {img.credit && (
          <p className="mt-1.5 text-xs text-white/50">
            {needsAttribution(img.credit) ? `Photo: ${img.credit.author}, ` : 'Photo via '}
            <a href={img.credit.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">
              {img.credit.source}
            </a>
            {needsAttribution(img.credit) && (
              <>
                {' · '}
                <a href={img.credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">
                  {img.credit.license}
                </a>
              </>
            )}
          </p>
        )}
      </div>
    </m.div>
  );
}
