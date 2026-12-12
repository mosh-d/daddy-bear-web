import type { Metadata } from 'next';
import { Section } from '@/components/Section';
import { TallyEmbed } from '@/components/TallyEmbed';
import { WhatsAppChat } from '@/components/WhatsAppLinks';
import { TALLY_REQUEST_EMBED_URL, TALLY_REQUEST_FORM_URL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Request a Screening',
  description: 'Ask for a Daddy Bear screening in your city.',
};

const CHAT_MESSAGE = 'Hello Daddy Bear team, I would like to watch Daddy Bear in my city.';

export default function RequestScreeningPage() {
  return (
    <>
      <Section tone="ember" eyebrow="Request a screening" eyebrowIcon="ticket" image={{ src: '/heroes/screenings.webp' }}>
        <h1 className="max-w-2xl font-display text-4xl font-semibold sm:text-5xl">
          Bring Daddy Bear to your city.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-cream-100/90">
          You do not need to run a screening to ask for one. Tell us where you are and who you would
          watch it with, and we&apos;ll take it to the team that plans the dates.
        </p>
      </Section>

      <Section tone="cream">
        <div className="mx-auto max-w-2xl">
          <TallyEmbed src={TALLY_REQUEST_EMBED_URL} title="Request a Daddy Bear screening in your city" />
          <p className="mt-6 text-sm text-ink/70">
            Form not showing?{' '}
            <a
              href={TALLY_REQUEST_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink underline underline-offset-4 hover:text-ember-600"
            >
              Open it in a new tab
            </a>
            .
          </p>
          <div className="mt-8">
            <WhatsAppChat message={CHAT_MESSAGE} label="Rather just message us? Chat on WhatsApp" />
          </div>
        </div>
      </Section>
    </>
  );
}
