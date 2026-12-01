import { AnimatePresence, m } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { useScrolled } from '../../lib/hooks.js';

export function BackToTop() {
  const show = useScrolled(900);
  return (
    <AnimatePresence>
      {show && (
        <m.a
          href="#home"
          aria-label="Back to top"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.2 }}
          className="fixed right-5 bottom-5 z-40 inline-flex size-12 items-center justify-center rounded-md bg-navy text-white shadow-[0_12px_30px_-10px_rgb(13_27_41/0.6)] transition-colors hover:bg-teal sm:right-8 sm:bottom-8"
          style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
        >
          <ArrowUp className="size-5" aria-hidden="true" />
        </m.a>
      )}
    </AnimatePresence>
  );
}
