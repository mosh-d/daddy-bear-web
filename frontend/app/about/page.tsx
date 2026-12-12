import type { Metadata } from 'next';
import { Button } from '@/components/Button';

/**
 * The About & Mission content now lives on the Home page (components/
 * AboutMission.tsx). This route stays only so old links to /about still land
 * in the right place: a meta refresh (works without JavaScript, in a static
 * export) plus a visible link. Not in the sitemap, and not indexed.
 */
export const metadata: Metadata = {
  title: 'About & Mission',
  robots: { index: false, follow: true },
};

export default function AboutRedirectPage() {
  return (
    <>
      <meta httpEquiv="refresh" content="0; url=/#about" />
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="font-display text-2xl font-semibold text-ink sm:text-3xl">About &amp; Mission</h1>
        <p className="mt-3 text-base leading-relaxed text-ink/80">
          This section now lives on the Home page.
        </p>
        <div className="mt-8 flex justify-center">
          <Button href="/#about" showArrow>
            Go to About &amp; Mission
          </Button>
        </div>
      </div>
    </>
  );
}
