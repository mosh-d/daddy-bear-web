/**
 * Every third-party URL and ID the site uses, read once from env. They're
 * all NEXT_PUBLIC_ because a static export has no runtime environment —
 * Next.js bakes them into the HTML/JS at build time, so changing one in
 * Cloudflare needs a redeploy. Each integration hides itself when its
 * value is unset, rather than shipping a dead link or a broken embed.
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://daddybearfilm.com').replace(/\/+$/, '');

export const CARDINAL_STUDIO_URL = process.env.NEXT_PUBLIC_CARDINAL_STUDIO_URL || 'https://cardinalstudio.ng';

/** Describes public/og.png, the picture shown when a link to the site is shared. */
export const SHARE_IMAGE_ALT = 'Daddy Bear — a film about fathers who show up';

export const WHATSAPP_CHANNEL_URL = process.env.NEXT_PUBLIC_WHATSAPP_CHANNEL_URL || undefined;

export const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || undefined;

export const CF_ANALYTICS_TOKEN = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN || undefined;

/** A Tally form ID from the ID itself or any tally.so/r/… or tally.so/embed/… link. */
function tallyId(rawValue: string | undefined) {
  const raw = rawValue?.trim();
  if (!raw) return undefined;
  return raw.match(/tally\.so\/(?:r|embed)\/([\w-]+)/)?.[1] ?? raw;
}

/**
 * Host-a-screening form. Falls back to the live form Cardinal published on
 * 2026-11-23 (a public link, like the brand links in content/links.ts), so the
 * page works even before the variable is set in Cloudflare.
 */
const TALLY_FORM_ID = tallyId(process.env.NEXT_PUBLIC_TALLY_FORM_ID) ?? 'DqBL7E';

/**
 * Request-a-screening form. Falls back to the live form Cardinal published on
 * 2026-12-12 (a public link, like the brand links in content/links.ts), so the
 * page works even before the variable is set in Cloudflare.
 */
const TALLY_REQUEST_FORM_ID = tallyId(process.env.NEXT_PUBLIC_TALLY_REQUEST_FORM_ID) ?? 'GerJ0k';

function embedUrl(id: string) {
  return `https://tally.so/embed/${id}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`;
}

export const TALLY_EMBED_URL = embedUrl(TALLY_FORM_ID);

/** The same form as a standalone page, for when the embed can't load. */
export const TALLY_FORM_URL = `https://tally.so/r/${TALLY_FORM_ID}`;

export const TALLY_REQUEST_EMBED_URL = `https://tally.so/embed/${TALLY_REQUEST_FORM_ID}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`;

export const TALLY_REQUEST_FORM_URL = `https://tally.so/r/${TALLY_REQUEST_FORM_ID}`;

/**
 * Click-to-chat number in the international format wa.me needs (digits
 * only, no leading + or 0). A local Nigerian number (0803…) is converted,
 * since that's the form most likely to be pasted in.
 */
const WHATSAPP_NUMBER = (() => {
  const digits = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, '');
  if (!digits) return undefined;
  return digits.length === 11 && digits.startsWith('0') ? `234${digits.slice(1)}` : digits;
})();

export function absoluteUrl(path: string) {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Opens a chat with the Daddy Bear number, message prefilled. Undefined until the number is set. */
export function whatsappChatUrl(text: string) {
  return WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}` : undefined;
}

/** Opens WhatsApp's "send to…" picker with the message prefilled. Needs no number. */
export function whatsappShareUrl(text: string) {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

/**
 * Tags an outbound link so the click-through is attributable (e.g. which
 * screening a Tix Africa sale came from). Leaves any UTM params the link
 * already carries alone, so a hand-tagged URL in the data file wins.
 */
export function withUtm(
  url: string,
  params: { source: string; medium: string; campaign: string; content?: string },
) {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return url;
  }
  for (const [key, value] of Object.entries(params)) {
    if (value && !parsed.searchParams.has(`utm_${key}`)) parsed.searchParams.set(`utm_${key}`, value);
  }
  return parsed.toString();
}
