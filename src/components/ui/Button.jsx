import { ArrowRight } from 'lucide-react';

const base =
  'group inline-flex min-h-12 cursor-pointer sm:whitespace-nowrap items-center justify-center gap-2 rounded-md px-6 text-[0.95rem] font-semibold transition-[background-color,color,border-color,box-shadow] duration-200 disabled:cursor-not-allowed disabled:opacity-60';

const variants = {
  primary: 'bg-teal text-white hover:bg-teal-dark shadow-[0_8px_24px_-12px_rgb(22_125_141/0.6)]',
  secondary: 'border border-navy/15 bg-white text-navy hover:border-navy/40',
  light: 'bg-white text-navy hover:bg-copper-light',
  ghostLight: 'border border-white/30 text-white hover:border-white hover:bg-white/5',
  copper: 'bg-copper text-navy-deep hover:bg-copper-light',
};

export function Button({ as = 'a', variant = 'primary', arrow = false, className = '', children, ...props }) {
  const Cmp = as;
  return (
    <Cmp className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />}
    </Cmp>
  );
}
