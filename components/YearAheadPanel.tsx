'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Rise, RiseGroup } from './Reveal';
import {
  audiences,
  daysAwayText,
  deadlinesInMonth,
  defaultAudience,
  icsFor,
  localToday,
  monthName,
  monthNames,
  monthNotes,
  type Audience,
  type Ymd,
} from './yearAheadRules';

const iso = ({ y, m, d }: Ymd) => `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
const wrap = (n: number) => ((n % 12) + 12) % 12;

/** Arrow keys, Home and End over a row of radio-style buttons. Returns the index to move to, or -1. */
function arrowTarget(key: string, index: number, last: number) {
  if (key === 'ArrowRight' || key === 'ArrowDown') return index === last ? 0 : index + 1;
  if (key === 'ArrowLeft' || key === 'ArrowUp') return index === 0 ? last : index - 1;
  if (key === 'Home') return 0;
  if (key === 'End') return last;
  return -1;
}

export function YearAheadPanel({ buildToday }: { buildToday: Ymd }) {
  const [audience, setAudience] = useState<Audience>(defaultAudience);
  // The status line stays silent until the visitor changes something, so nothing is read out on load.
  const [changed, setChanged] = useState(false);
  const pickAudience = (next: Audience) => {
    setChanged(true);
    setAudience(next);
  };
  const [today, setToday] = useState<Ymd>(buildToday);
  // `turns` counts steps without wrapping, so December to January turns forward.
  const [turns, setTurns] = useState(buildToday.m - 1);
  const month = wrap(turns) + 1;
  const audienceRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const monthRefs = useRef<(HTMLButtonElement | null)[]>([]);
  // The build date is only a default. From here on the visitor's own date decides.
  useEffect(() => {
    const now = localToday();
    setToday(now);
    setTurns(now.m - 1);
  }, []);

  function turnTo(next: number) {
    setChanged(true);
    setTurns(next);
  }

  /** Go to a month by the shortest way round. */
  function goToMonth(m: number) {
    let delta = wrap(m - 1 - turns);
    if (delta > 6) delta -= 12;
    turnTo(turns + delta);
  }

  function onAudienceKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = arrowTarget(event.key, index, audiences.length - 1);
    if (next < 0) return;
    event.preventDefault();
    pickAudience(audiences[next].id);
    audienceRefs.current[next]?.focus();
  }

  function onMonthKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = arrowTarget(event.key, index, 11);
    if (next < 0) return;
    event.preventDefault();
    goToMonth(next + 1);
    monthRefs.current[next]?.focus();
  }

  function download() {
    const blob = new Blob([icsFor(audience, today)], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ashford-reyes-${audience}-dates.ics`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const deadlines = deadlinesInMonth(audience, today, month);
  const year = month >= today.m ? today.y : today.y + 1;
  const who = audiences.find((a) => a.id === audience)!.label.toLowerCase();

  return (
    <section
      id="year-ahead"
      aria-labelledby="year-ahead-title"
      className="slab scroll-mt-24 overflow-hidden bg-delta px-5 pb-20 pt-24 text-bg md:px-8 md:pb-32 md:pt-28"
    >
      <RiseGroup className="mx-auto max-w-[90rem]">
        <div className="grid gap-8 text-center md:grid-cols-12 md:gap-8 md:text-left">
          <Rise className="md:col-span-5" mask>
            <h2 id="year-ahead-title" className="text-h2">
              The year ahead
            </h2>
          </Rise>
          <Rise className="md:col-span-7 md:pt-3">
            <p className="mx-auto max-w-[38ch] text-statement md:mx-0">
              Pick any month and see what it asks of you, and what we do about it.
            </p>
          </Rise>
        </div>

        <Rise className="mt-10 md:mt-14">
          <div role="radiogroup" aria-label="Who the dates are for" className="flex flex-wrap justify-center gap-2 md:justify-start">
            {audiences.map((a, i) => {
              const selected = a.id === audience;
              return (
                <button
                  key={a.id}
                  ref={(el) => {
                    audienceRefs.current[i] = el;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => pickAudience(a.id)}
                  onKeyDown={(e) => onAudienceKey(e, i)}
                  className={`min-h-12 rounded-md px-5 py-3 font-medium shadow-rest transition-colors duration-200 active:translate-y-px ${
                    selected ? 'bg-bg text-delta' : 'bg-bg/10 text-bg hover:bg-bg/20'
                  }`}
                >
                  {a.label}
                </button>
              );
            })}
          </div>
        </Rise>
      </RiseGroup>

      <RiseGroup className="mx-auto max-w-[90rem]">
        <Rise className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 md:mt-12 md:justify-start">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => turnTo(turns - 1)}
              aria-label="Previous month"
              className="flex h-12 w-12 items-center justify-center rounded-md bg-bg text-delta shadow-key transition hover:brightness-95 active:translate-y-px"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M11 3L5 9l6 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => turnTo(turns + 1)}
              aria-label="Next month"
              className="flex h-12 w-12 items-center justify-center rounded-md bg-bg text-delta shadow-key transition hover:brightness-95 active:translate-y-px"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M7 3l6 6-6 6" />
              </svg>
            </button>
          </div>
          <div
            role="radiogroup"
            aria-label="Month"
            className="grid w-full grid-cols-6 gap-1 md:flex md:w-auto"
          >
            {monthNames.map((name, i) => {
              const selected = i + 1 === month;
              return (
                <button
                  key={name}
                  ref={(el) => {
                    monthRefs.current[i] = el;
                  }}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  aria-label={name}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => goToMonth(i + 1)}
                  onKeyDown={(e) => onMonthKey(e, i)}
                  className={`min-h-12 min-w-12 rounded-md px-2 font-medium shadow-rest transition-colors duration-200 ${
                    selected ? 'bg-bg text-delta' : 'text-bg hover:bg-bg/15'
                  }`}
                >
                  {name.slice(0, 3)}
                </button>
              );
            })}
          </div>
        </Rise>

        <Rise className="mt-12 md:mt-16">
          <p role="status" className="sr-only">
            {changed
              ? `${monthNames[month - 1]} ${year}: ${deadlines.length === 0 ? 'no federal dates' : deadlines.length === 1 ? '1 federal date' : `${deadlines.length} federal dates`} for a ${who}.`
              : ''}
          </p>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="text-center lg:col-span-5 lg:text-left">
              <h3 className="text-h2">
                {monthNames[month - 1]} {year}
              </h3>
              <p className="mx-auto mt-5 max-w-[40ch] text-statement lg:mx-0">{monthNotes[audience][month - 1]}</p>
            </div>
            <div className="min-w-0 lg:col-span-7">
              {deadlines.length === 0 ? (
                <p className="rounded-md bg-bg/10 p-6 text-center md:p-8 md:text-left">
                  No federal deadlines for a {who} in {monthNames[month - 1]}. A good month to get ahead of the next one.
                </p>
              ) : (
                <ol className="grid gap-4">
                  {deadlines.map((d) => (
                    <li key={d.id} className="grid gap-4 rounded-md bg-bg p-6 text-center text-ink shadow-rest md:grid-cols-[9rem_1fr] md:gap-8 md:p-8 md:text-left">
                      <div>
                        <time dateTime={iso(d.date)} className="block font-display text-h3 font-semibold">
                          {monthName(d.date.m)} {d.date.d}
                        </time>
                        <p className="mt-1 text-small">
                          {d.weekday}, {daysAwayText(d.daysAway)}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-display text-h3 font-semibold">{d.label}</h4>
                        <p className="mx-auto mt-3 max-w-[56ch] md:mx-0">{d.handles}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              )}
              <button
                type="button"
                onClick={download}
                className="mt-6 flex items-center justify-center gap-3 py-3 text-left font-medium lg:inline-flex lg:justify-start underline decoration-bg/60 decoration-2 underline-offset-8 hover:decoration-bg"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="2.5" y="4" width="15" height="13.5" />
                  <path d="M2.5 8h15M6.5 2v4M13.5 2v4" />
                </svg>
                Add the next twelve months to your calendar
              </button>
            </div>
          </div>
        </Rise>

        <Rise className="mt-14 text-center md:mt-20 md:text-left">
          <p className="mx-auto max-w-[60ch] text-small md:mx-0">
            Sample dates for demonstration. A CPA must verify deadlines before launch. Federal dates only, and a date
            that falls on a weekend moves to the next Monday.
          </p>
        </Rise>
      </RiseGroup>
    </section>
  );
}
