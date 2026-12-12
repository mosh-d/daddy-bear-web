import { INSTAGRAM_URL } from '@/content/links';
import { InstagramIcon } from './Icons';
import { Button } from './Button';

/**
 * A hand-made panel pointing at the film's Instagram. Instagram's own embed
 * needs a token and adds weight, so this is a designed card with a way out to
 * the profile instead: brand colours, the handle, and one button.
 */
export function InstagramWidget() {
  return (
    <div className="flex h-full flex-col justify-between rounded-card bg-ink p-6 text-cream-50">
      <div>
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
          <InstagramIcon className="h-4 w-4" />
          On Instagram
        </p>
        <p className="mt-4 font-display text-2xl font-semibold">@daddybearfilm</p>
        <p className="mt-2 text-sm leading-relaxed text-cream-100/80">
          Photos from set, the cast, and news from each screening, posted as it happens.
        </p>
      </div>
      <div className="mt-6">
        <Button href={INSTAGRAM_URL} external tone="onDark" showArrow>
          Follow on Instagram
        </Button>
      </div>
    </div>
  );
}
