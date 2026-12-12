import { Container } from './Container';
import { featuredIn } from '@/content/home';

/**
 * The "Featured in" band at the foot of the Home page: publications that have
 * covered the film, each name a link to the piece. A muted Ember band with the
 * names in the display face, so it reads as part of the film's site rather than
 * a strip of borrowed logos. Names come from `featuredIn` in content/home.ts.
 */
export function FeaturedIn() {
  return (
    <section
      aria-label="As featured in"
      className="border-t border-cream-50/15 bg-ember-950 py-12 text-cream-50 sm:py-16"
    >
      <Container>
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-gold-400 sm:text-sm">
          As featured in
        </p>
        {/* Wrapping, centred rows: two names, then the long one across the
            line, then two. A slightly smaller size on phones keeps every name
            on one line, so the band stays even. From xl up the names sit on
            one line, as a band. */}
        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:mt-8 sm:gap-x-8">
          {featuredIn.map((item) => (
            <li key={item.href} className="text-center">
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline-grow inline-block py-2 font-display text-sm font-semibold uppercase tracking-wide text-cream-100 transition-colors hover:text-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-4 focus-visible:ring-offset-ember-950 sm:text-lg"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
