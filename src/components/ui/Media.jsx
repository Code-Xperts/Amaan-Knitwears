import { needsAttribution } from '../../lib/credits.js';

export function CreditBadge({ credit, className = '' }) {
  if (!needsAttribution(credit)) return null;
  return (
    <a
      href={credit.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`absolute right-2 bottom-2 z-10 rounded-sm bg-navy-deep/75 px-2 py-1 text-[0.65rem] leading-none text-white/85 backdrop-blur hover:text-white ${className}`}
    >
      Photo: {credit.author} · {credit.license}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

/**
 * Image with reserved aspect ratio (no layout shift), responsive srcset,
 * lazy loading and optional hover zoom. Accepts config objects:
 * { src, srcSet?, alt, kind, credit? }.
 */
export function Media({ image, ratio = '4/3', className = '', imgClassName = '', zoom = false, priority = false, sizes, children }) {
  return (
    <div className={`relative overflow-hidden bg-navy-deep ${className}`} style={ratio ? { aspectRatio: ratio } : undefined}>
      <img
        src={image.src}
        srcSet={image.srcSet}
        sizes={image.srcSet ? sizes ?? '100vw' : undefined}
        alt={image.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        className={`absolute inset-0 size-full object-cover ${zoom ? 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]' : ''} ${imgClassName}`}
      />
      {children}
      <CreditBadge credit={image.credit} />
    </div>
  );
}
