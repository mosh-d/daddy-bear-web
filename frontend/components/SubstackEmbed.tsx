import { SUBSTACK_EMBED_URL } from '@/content/links';

/**
 * Substack's own signup box, so people can subscribe without leaving the page.
 *
 * It loads straight away rather than behind a tap: the signup field is the
 * point of the block, and asking people to tap a frame before they can see it
 * lost more subscribers than the download saved. The 220px box is reserved up
 * front, so nothing shifts when the embed arrives.
 */
export function SubstackEmbed() {
  return (
    <div className="h-[220px] overflow-hidden rounded-card border border-ink-800 bg-cream-50">
      <iframe
        src={SUBSTACK_EMBED_URL}
        title="Subscribe to the Daddy Bear newsletter on Substack"
        width="100%"
        height="220"
        className="block border-0 bg-cream-50"
      />
    </div>
  );
}
