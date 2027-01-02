'use client';

import { useState } from 'react';

// The federal two-thirds test: farming share of gross income, in this year or last year.
const YEARS = [
  { id: 'this', label: 'This year', farm: 210000, other: 70000 },
  { id: 'last', label: 'Last year', farm: 150000, other: 95000 },
];
const clean = (text: string) => Math.min(99999999, Number(text.replace(/\D/g, '')) || 0);
const show = (n: number) => n.toLocaleString('en-US');

export function FarmTest() {
  const [rows, setRows] = useState(YEARS);
  const shares = rows.map((r) => (r.farm + r.other ? r.farm / (r.farm + r.other) : 0));
  const passes = rows.some((r) => r.farm > 0 && r.farm * 3 >= (r.farm + r.other) * 2);
  const set = (i: number, key: 'farm' | 'other', text: string) =>
    setRows((all) => all.map((r, n) => (n === i ? { ...r, [key]: clean(text) } : r)));

  return (
    <section aria-labelledby="farm-test" className="mt-14 bg-surface p-5 md:p-10">
      <h2 id="farm-test" className="text-h3">Try the two-thirds test</h2>
      <p className="mt-3 max-w-[56ch]">Use gross income, before expenses. On a joint return, count both spouses.</p>
      <div className="mt-8 grid gap-10">
        {rows.map((r, i) => (
          <fieldset key={r.id}>
            <legend className="font-display text-statement">{r.label}</legend>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              {(['farm', 'other'] as const).map((key) => (
                <label key={key} className="block text-small font-medium">
                  {key === 'farm' ? 'Income from farming' : 'Everything else'}
                  <span className="mt-1 flex items-center border border-ink/65 bg-bg pl-4 text-body shadow-well focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-accent">
                    <span aria-hidden="true">$</span>
                    <input inputMode="numeric" autoComplete="off" value={show(r[key])} onChange={(e) => set(i, key, e.target.value)} className="min-h-12 w-full bg-transparent px-2 tabular-nums outline-none" />
                  </span>
                </label>
              ))}
            </div>
            <div aria-hidden="true" className="relative mt-5 h-8 bg-bg">
              <span className="block h-full origin-left bg-delta transition-transform duration-500 motion-reduce:transition-none" style={{ transform: `scaleX(${shares[i]})` }} />
              <span className="absolute -inset-y-2 left-2/3 w-0.5 bg-accent" />
            </div>
            <p className="mt-3 text-small"><b className="tabular-nums">{Math.floor(shares[i] * 1000) / 10}%</b> from farming. The line is two-thirds.</p>
          </fieldset>
        ))}
      </div>
      <div role="status" className="mt-8 min-h-[9rem] border-t-2 border-accent pt-5">
        <p className="font-display text-h3">{passes ? 'The farmer rule likely applies' : 'The regular schedule likely applies'}</p>
        <p className="mt-2 max-w-[60ch]">
          {passes
            ? 'One of the two years is enough. You could make a single estimate by January 15, or file and pay by March 1.'
            : 'Neither year reaches two-thirds, so plan on quarterly estimates, or ask us about the other ways to avoid a penalty.'}
        </p>
      </div>
      <p className="mt-4 text-small">A quick check, not tax advice. What counts as farm income has its own rules. Nothing you type leaves this page.</p>
    </section>
  );
}
