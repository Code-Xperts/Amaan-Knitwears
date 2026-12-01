import { useCallback, useMemo, useState } from 'react';
import { QuoteContext } from './quoteStore.js';

/** Lets "Learn More" on a service card pre-select that service in the quote form. */
export function QuoteProvider({ children }) {
  const [service, setService] = useState('');
  const requestQuote = useCallback((serviceId = '') => {
    setService(serviceId);
    const el = document.getElementById('quote-form');
    if (el) {
      el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      window.setTimeout(() => document.getElementById('fullName')?.focus({ preventScroll: true }), 600);
    }
  }, []);
  const value = useMemo(() => ({ service, setService, requestQuote }), [service, requestQuote]);
  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}
