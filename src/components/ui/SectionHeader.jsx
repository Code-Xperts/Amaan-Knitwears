import { Reveal } from './Reveal.jsx';

export function SectionHeader({ id, eyebrow, title, description, align = 'left', className = '', children }) {
  const center = align === 'center';
  return (
    <Reveal className={`${center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}>
      {eyebrow && <p className={`eyebrow ${center ? 'justify-center' : ''}`}>{eyebrow}</p>}
      <h2 id={id} className="h-section mt-5">
        {title}
      </h2>
      {description && <p className="lead mt-5 max-w-2xl">{description}</p>}
      {children}
    </Reveal>
  );
}
