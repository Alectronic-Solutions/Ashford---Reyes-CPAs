'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import {
  audiences,
  daysAwayText,
  localToday,
  monthNames,
  nextDeadlines,
  type Audience,
  type Ymd,
} from './yearAheadRules';

/*
  The firm's year drawn as one ring: the vineyard's seasons inside, the federal tax dates outside,
  and a hand at today. January starts at the top and the year runs clockwise.
  Plain SVG and buttons, so it is complete before any script runs.
*/
const C = 300;
const starts = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
const dayAngle = (m: number, d: number) => ((starts[m - 1] + d - 1) / 365) * 360;
// Rounded so the server and the browser print the same number.
const point = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return { x: +(C + r * Math.cos(a)).toFixed(2), y: +(C + r * Math.sin(a)).toFixed(2) };
};
const arc = (from: number, to: number, r: number, reverse = false) => {
  const [a, b] = reverse ? [point(to, r), point(from, r)] : [point(from, r), point(to, r)];
  return `M${a.x} ${a.y}A${r} ${r} 0 ${to - from > 180 ? 1 : 0} ${reverse ? 0 : 1} ${b.x} ${b.y}`;
};

// What the Lodi vineyards are doing. `flip` runs the words the other way so they read upright at the bottom.
const seasons = [
  { name: 'Pruning', from: 1.5, to: 70, color: '#C9D2C4', text: '#15201B' },
  { name: 'Bud break', from: 73, to: 117, color: '#8FB09A', text: '#15201B' },
  { name: 'Bloom', from: 120, to: 164, color: '#5F8C72', text: '#15201B', flip: true },
  { name: 'Veraison', from: 167, to: 208, color: '#2E5B52', text: '#F3F5F0', flip: true },
  { name: 'Harvest and crush', from: 211, to: 300, color: '#7A1F34', text: '#F3F5F0', flip: true },
  { name: 'Leaf fall', from: 303, to: 358.5, color: '#A86A4B', text: '#15201B' },
];

export function YearRing({ buildToday }: { buildToday: Ymd }) {
  const [today, setToday] = useState(buildToday);
  const [audience, setAudience] = useState<Audience>('farm');
  const [picked, setPicked] = useState(0);
  const [touched, setTouched] = useState(false);
  const pins = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => setToday(localToday()), []);

  const dates = nextDeadlines(audience, today, 40).filter((d) => d.daysAway < 365);
  const active = dates[Math.min(picked, dates.length - 1)];

  function pick(index: number) {
    setTouched(true);
    setPicked(index);
  }

  function onKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = dates.length - 1;
    const to =
      event.key === 'ArrowRight' || event.key === 'ArrowDown'
        ? index === last ? 0 : index + 1
        : event.key === 'ArrowLeft' || event.key === 'ArrowUp'
          ? index === 0 ? last : index - 1
          : -1;
    if (to < 0) return;
    event.preventDefault();
    pick(to);
    pins.current[to]?.focus();
  }

  return (
    <div className="mx-auto w-full max-w-[25rem] sm:max-w-[34rem] lg:max-w-[min(44rem,calc(100svh-19rem))]">
      <div className="relative aspect-square">
        <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx={C} cy={C} r="272" fill="none" stroke="#15201B" strokeOpacity="0.25" />
          {monthNames.map((name, i) => {
            const a = point(dayAngle(i + 1, 1), 272);
            const b = point(dayAngle(i + 1, 1), 258);
            const from = dayAngle(i + 1, 1);
            const to = i === 11 ? 360 : dayAngle(i + 2, 1);
            const flip = i >= 3 && i <= 8;
            return (
              <g key={name}>
                <path d={`M${a.x} ${a.y}L${b.x} ${b.y}`} stroke="#15201B" strokeWidth="1.5" />
                <path id={`ring-m${i}`} d={arc(from, to, flip ? 238 : 222, flip)} fill="none" />
                <text className="fill-ink font-sans text-[24px] sm:text-[19px] font-medium" textAnchor="middle">
                  <textPath href={`#ring-m${i}`} startOffset="50%">{name.slice(0, 3)}</textPath>
                </text>
              </g>
            );
          })}
          {seasons.map((s) => (
            <g key={s.name}>
              <path d={arc(s.from, s.to, 186)} fill="none" stroke={s.color} strokeWidth="38" />
              <path id={`ring-${s.name.slice(0, 3)}`} d={arc(s.from, s.to, s.flip ? 193 : 179, s.flip)} fill="none" />
              <text fill={s.text} className="font-sans text-[21px] sm:text-[17px] font-medium" textAnchor="middle">
                <textPath href={`#ring-${s.name.slice(0, 3)}`} startOffset="50%">{s.name}</textPath>
              </text>
            </g>
          ))}
          {/* The hand swings round to today once the page is up. */}
          <g className="year-hand" style={{ transform: `rotate(${dayAngle(today.m, today.d).toFixed(2)}deg)` }}>
            <path d={`M${C} 160V28`} stroke="#15201B" strokeWidth="3" />
            <path d={`M${C} 158l-7 14h14z`} fill="#15201B" />
          </g>
        </svg>

        <div role="group" aria-label="Federal tax dates. Choose one to read it.">
          {dates.map((d, i) => {
            const p = point(dayAngle(d.date.m, d.date.d), 272);
            const on = d === active;
            return (
              <button
                key={d.id}
                ref={(el) => {
                  pins.current[i] = el;
                }}
                type="button"
                tabIndex={on ? 0 : -1}
                aria-pressed={on}
                aria-label={`${monthNames[d.date.m - 1]} ${d.date.d}: ${d.label}`}
                onClick={() => pick(i)}
                onKeyDown={(e) => onKey(e, i)}
                className="group absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:h-11 sm:w-11"
                style={{ left: `${(p.x / 6).toFixed(2)}%`, top: `${(p.y / 6).toFixed(2)}%`, borderRadius: '50%' }}
              >
                <span
                  className={`flex items-center justify-center rounded-full border-2 font-medium leading-none tabular-nums transition-transform duration-200 ${
                    on
                      ? 'h-8 w-8 border-accent bg-accent text-[14px] text-bg sm:h-11 sm:w-11 sm:text-[18px]'
                      : 'h-7 w-7 border-accent bg-bg text-[13px] text-accent group-hover:scale-110 sm:h-9 sm:w-9 sm:text-[16px]'
                  }`}
                >
                  {d.date.d}
                </span>
              </button>
            );
          })}
        </div>

        <div className="absolute left-1/2 top-1/2 flex w-[50%] -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center" aria-live={touched ? 'polite' : 'off'}>
          <p className="font-display text-[clamp(1.75rem,8vw,3.5rem)] font-semibold leading-none tracking-[-0.03em] lg:text-[clamp(2rem,3.6vw,3.5rem)]">
            {monthNames[active.date.m - 1].slice(0, 3)} {active.date.d}
          </p>
          <p className="mt-2 text-[15px] font-medium leading-snug sm:text-body">{active.label}</p>
          <p className="mt-1 text-[15px] sm:text-body">{daysAwayText(active.daysAway)}</p>
        </div>
      </div>

      <div role="group" aria-label="Whose dates to show" className="mt-5 flex flex-wrap justify-center gap-2">
        {audiences.map((a) => (
          <button
            key={a.id}
            type="button"
            aria-pressed={a.id === audience}
            onClick={() => {
              setAudience(a.id);
              pick(0);
            }}
            className={`min-h-11 rounded-xl px-4 py-2 font-medium transition-colors duration-200 ${
              a.id === audience ? 'bg-ink text-bg' : 'bg-surface text-ink hover:bg-ink/15'
            }`}
          >
            {a.label}
          </button>
        ))}
      </div>
    </div>
  );
}
