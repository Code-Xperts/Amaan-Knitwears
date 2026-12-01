import { company } from '../../config/site.js';

/**
 * Amaan Knitwears logo lockup ("AMAAN Knitwears / The Quality Conscious people").
 * tone="dark"  → original colours, for light backgrounds
 * tone="light" → white/grey text variant, for dark backgrounds
 * Source artwork: public/brand/amaan-logo.svg (aspect ratio ≈ 105 : 51)
 */
export function Logo({ tone = 'dark', compact = false, className = '' }) {
  const src = tone === 'light' ? '/brand/amaan-logo-light.svg' : '/brand/amaan-logo.svg';
  const size = compact ? 'h-11' : 'h-14';
  return (
    <img
      src={src}
      alt={company.name}
      width="105"
      height="51"
      className={`${size} w-auto transition-[height] duration-300 ${className}`}
      decoding="async"
    />
  );
}
