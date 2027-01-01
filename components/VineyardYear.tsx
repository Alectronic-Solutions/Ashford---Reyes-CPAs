'use client';

import { useEffect, useRef, useState } from 'react';
import type { PhotoHandle } from './PhotoScene';
import { Vineyard, photoAt } from './Vineyard';
import css from './Vineyard.module.css';

const seasons = [
  { name: 'Pruning', when: 'January to March', vines: 'The vines are bare and cut back.', books: 'W-2s and 1099s go out by January 31. A farm that skipped its estimated payment can file and pay by March 1 instead.' },
  { name: 'Bud break', when: 'March and April', vines: 'The first leaves open.', books: 'Personal returns are due April 15, along with the first estimated payment.' },
  { name: 'Bloom', when: 'May and June', vines: 'Small pale flowers set the size of the crop.', books: 'The second estimated payment is due June 15. We base it on the year you are having.' },
  { name: 'Veraison', when: 'July', vines: 'Green grapes start turning purple.', books: 'The quiet month. We look at the first half of your year while there is still time to change the second.' },
  { name: 'Harvest and crush', when: 'August to October', vines: 'Everything comes in at once.', books: 'So does the money. A payment is due September 15, and extended personal returns are due October 15.' },
  { name: 'Leaf fall', when: 'November and December', vines: 'The leaves turn and drop.', books: 'Equipment, retirement and gifts have to be settled by December 31. This is the meeting that sets your tax bill.' },
];

/** Walk one row through a whole year. Each stretch of scrolling is a season in the vines and on the books. */
export function VineyardYear() {
  const track = useRef<HTMLDivElement>(null);
  const scene = useRef<PhotoHandle>(null);
  const [season, setSeason] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -box.top / (box.height - window.innerHeight)));
      const now = Math.min(5, Math.floor(p * 6));
      setSeason(now);
      // With reduced motion the seasons still change, but nobody walks.
      if (still.matches) scene.current?.to(now, now / 6, true);
      else scene.current?.to(photoAt(p), p);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  function go(index: number) {
    const el = track.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((index + 0.5) / 6) * (el.offsetHeight - window.innerHeight) });
  }

  const now = seasons[season];
  return (
    <section aria-labelledby="walk-title">
      <div ref={track} className={css.track}>
        <div className={css.stage}>
          <Vineyard handle={scene} lazy />
          <div className={css.veil} />
          <div className={`${css.card} mx-auto flex w-full max-w-[90rem] flex-1 flex-col justify-between px-5 pb-24 pt-24 md:px-8 md:pb-10 md:pt-28`}>
            <h2 id="walk-title" className="max-w-[12ch] text-h2 text-ink md:max-w-none">Walk a year in the vines</h2>
            <div className="max-w-[34rem] rounded-2xl bg-bg p-5 text-ink shadow-rest md:p-7">
              <p className="text-small font-medium text-accent">{now.when}</p>
              <h3 className="mt-1 text-h3">{now.name}</h3>
              <p className="mt-2 min-h-[8.5rem] text-body sm:min-h-[7rem]">{now.vines} {now.books}</p>
              <div role="group" aria-label="Go to a season" className="mt-3 grid grid-cols-6 gap-1.5">
                {seasons.map((s, i) => (
                  <button key={s.name} type="button" aria-label={s.name} aria-pressed={i === season} onClick={() => go(i)} className="group flex h-11 items-center">
                    <span className={`block h-2 w-full rounded-full ${i <= season ? 'bg-accent' : 'bg-ink/20 group-hover:bg-ink/40'}`} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
