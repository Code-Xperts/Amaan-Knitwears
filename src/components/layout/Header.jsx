import { AnimatePresence, m } from 'framer-motion';
import { Mail, Menu, Phone, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { contact, nav } from '../../config/site.js';
import { useActiveSection, useBodyLock, useFocusTrap, useScrolled } from '../../lib/hooks.js';
import { Button } from '../ui/Button.jsx';
import { Logo } from '../ui/Logo.jsx';

// Every top-level section is observed; sections without their own nav item highlight a parent (`also`) or nothing.
const SECTION_IDS = ['home', 'about', 'services', 'process', 'infrastructure', 'machinery', 'quality', 'industries', 'sustainability', 'why-us', 'gallery', 'it-services', 'quote', 'contact'];
const navFor = (section) => nav.find((n) => n.id === section || n.also?.includes(section))?.id ?? null;

export function Header() {
  const scrolled = useScrolled(40);
  const active = navFor(useActiveSection(SECTION_IDS));
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const close = useCallback(() => setOpen(false), []);
  useBodyLock(open);
  useFocusTrap(panelRef, open, close);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1280px)');
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled ? 'border-line bg-white/90 shadow-[0_8px_30px_-18px_rgb(13_27_41/0.35)] backdrop-blur-md' : 'border-transparent bg-white'
      }`}
    >
      <div className={`container-x flex items-center justify-between gap-6 transition-[height] duration-300 ${scrolled ? 'h-16' : 'h-20'}`}>
        <a href="#home" className="shrink-0 rounded-sm" aria-label="Amaan Knitwears home">
          <Logo compact={scrolled} />
        </a>

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center">
            {nav.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative inline-flex h-11 items-center px-3 text-[0.875rem] font-medium whitespace-nowrap transition-colors duration-200 ${
                      isActive ? 'text-navy' : 'text-muted hover:text-navy'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 bottom-1.5 h-0.5 origin-left rounded-full bg-teal transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden sm:block">
            <Button href="#quote" arrow>
              Request a Quote
            </Button>
          </span>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-md text-navy transition-colors hover:bg-navy/5 xl:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <Menu className="size-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      {createPortal(
      <AnimatePresence>
        {open && (
          <>
            <m.div
              key="scrim"
              className="fixed inset-0 z-40 bg-navy-deep/60 backdrop-blur-sm xl:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={close}
              aria-hidden="true"
            />
            <m.div
              key="panel"
              id="mobile-menu"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              tabIndex={-1}
              className="on-dark fixed inset-y-0 right-0 z-50 flex w-[min(88vw,380px)] flex-col bg-navy-deep text-white xl:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
                <Logo tone="light" />
                <button
                  type="button"
                  onClick={close}
                  className="inline-flex size-11 cursor-pointer items-center justify-center rounded-md text-white/80 hover:bg-white/10 hover:text-white"
                  aria-label="Close menu"
                >
                  <X className="size-6" aria-hidden="true" />
                </button>
              </div>
              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-6">
                <ul className="space-y-1">
                  {nav.map((item, i) => (
                    <m.li
                      key={item.id}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.06 + i * 0.035, duration: 0.3 }}
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={close}
                        aria-current={active === item.id ? 'true' : undefined}
                        className={`flex min-h-12 items-center justify-between rounded-md px-3 font-display text-lg font-semibold transition-colors ${
                          active === item.id ? 'bg-white/10 text-white' : 'text-white/75 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        {item.label}
                        {active === item.id && <span className="size-1.5 rounded-full bg-copper" aria-hidden="true" />}
                      </a>
                    </m.li>
                  ))}
                </ul>
              </nav>
              <div className="space-y-3 border-t border-white/10 p-6">
                <Button href="#quote" onClick={close} variant="copper" className="w-full" arrow>
                  Request a Quote
                </Button>
                <div className="flex flex-col gap-1 pt-2 text-sm text-white/70">
                  {contact.phone && (
                    <a href={`tel:${contact.phoneHref}`} className="inline-flex min-h-11 items-center gap-2 hover:text-white">
                      <Phone className="size-4 text-copper" aria-hidden="true" /> {contact.phone}
                    </a>
                  )}
                  <a href={`mailto:${contact.email}`} className="inline-flex min-h-11 items-center gap-2 hover:text-white">
                    <Mail className="size-4 text-copper" aria-hidden="true" /> {contact.email}
                  </a>
                </div>
              </div>
            </m.div>
          </>
        )}
      </AnimatePresence>,
      document.body,
      )}
    </header>
  );
}
