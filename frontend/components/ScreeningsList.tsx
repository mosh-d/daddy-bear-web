'use client';

import { useId, useState } from 'react';
import { ScreeningCard } from './ScreeningCard';
import { ActionButton } from './Button';
import { formatMonth } from '@/lib/dates';
import { isPast, type Screening } from '@/lib/screening-helpers';
import { useTodayInLagos } from '@/lib/use-today';

const ALL = 'all';

function uniqueSorted(values: string[]) {
  return [...new Set(values)].sort();
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-card border border-cream-200 bg-cream-50 px-4 py-3 text-base text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember-500"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

/**
 * The screenings listing with its city and month filters. All filtering
 * happens in the browser, against today's date in Lagos, so a screening
 * drops off the list the day after it happens even if nobody has edited
 * the data file yet. Past screenings always appear, newest first, at the
 * bottom of the page.
 */
export function ScreeningsList({ screenings, buildDay }: { screenings: Screening[]; buildDay: string }) {
  const today = useTodayInLagos(buildDay);
  const [city, setCity] = useState(ALL);
  const [month, setMonth] = useState(ALL);

  const upcomingAll = screenings.filter((s) => !isPast(s, today));
  const past = screenings.filter((s) => isPast(s, today)).reverse();
  const cities = uniqueSorted(upcomingAll.map((s) => s.city));
  const months = uniqueSorted(upcomingAll.map((s) => s.date.slice(0, 7)));
  // A filter can outlive its option (e.g. the last screening in a city drops
  // off the list), so fall back to "all" rather than showing an empty list.
  const activeCity = cities.includes(city) ? city : ALL;
  const activeMonth = months.includes(month) ? month : ALL;

  const upcoming = upcomingAll.filter(
    (s) => (activeCity === ALL || s.city === activeCity) && (activeMonth === ALL || s.date.startsWith(activeMonth)),
  );
  const filtered = activeCity !== ALL || activeMonth !== ALL;

  function clearFilters() {
    setCity(ALL);
    setMonth(ALL);
  }

  return (
    <div>
      {upcomingAll.length > 0 ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 sm:items-end">
            <Select
              label="City"
              value={activeCity}
              onChange={setCity}
              options={[{ value: ALL, label: 'All cities' }, ...cities.map((c) => ({ value: c, label: c }))]}
            />
            <Select
              label="Date"
              value={activeMonth}
              onChange={setMonth}
              options={[
                { value: ALL, label: 'Any date' },
                ...months.map((m) => ({ value: m, label: formatMonth(m) })),
              ]}
            />
          </div>

          <p aria-live="polite" className="mt-6 text-sm text-ink/70">
            {upcoming.length === 1 ? '1 upcoming screening' : `${upcoming.length} upcoming screenings`}
            {activeCity !== ALL ? ` in ${activeCity}` : ''}
            {activeMonth !== ALL ? ` in ${formatMonth(activeMonth)}` : ''}
          </p>
        </>
      ) : null}

      {upcoming.length > 0 ? (
        <div
          key={`${activeCity}-${activeMonth}`}
          className="mt-4 grid animate-[var(--animate-fade)] gap-4 lg:grid-cols-2"
        >
          {upcoming.map((screening) => (
            <ScreeningCard key={screening.id} screening={screening} />
          ))}
        </div>
      ) : filtered ? (
        <div className="mt-4">
          <p className="text-base text-ink/80">No upcoming screenings match those filters.</p>
          <div className="mt-4">
            <ActionButton variant="secondary" onClick={clearFilters}>
              Clear filters
            </ActionButton>
          </div>
        </div>
      ) : (
        <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/80">
          New screening dates are being confirmed. Join the list below and you&apos;ll hear the moment
          tickets are on sale, or bring Daddy Bear to your own community.
        </p>
      )}

      {past.length > 0 ? (
        <div className="mt-12">
          <h2 className="font-display text-xl font-semibold text-ink">Past screenings</h2>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            {past.map((screening) => (
              <ScreeningCard key={screening.id} screening={screening} past />
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
