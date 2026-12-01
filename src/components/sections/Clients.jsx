import { clients } from '../../config/site.js';
import { Reveal } from '../ui/Reveal.jsx';

/** Logo strip. Renders nothing until real client logos are added in site.js. */
export function Clients() {
  if (!clients.logos.length) return null;
  return (
    <section aria-label={clients.title} className="border-b border-line bg-white py-12">
      <div className="container-x">
        <Reveal>
          <p className="text-center text-sm font-medium text-muted">{clients.title}</p>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-8">
            {clients.logos.map((l) => (
              <li key={l.name}>
                <img
                  src={l.src}
                  alt={l.name}
                  loading="lazy"
                  className="h-10 w-auto max-w-[140px] object-contain opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0"
                />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
