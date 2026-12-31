'use client';

import { useEffect, useRef } from 'react';
import { Vineyard } from './Vineyard';

/** A stretch of the vineyard in one season, for the pages with no photograph. You walk a few vines as it scrolls by. */
export function VineBand({ season }: { season: number }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    const scene = el?.querySelector<HTMLElement>('[data-scene]');
    if (!el || !scene || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, 1 - (r.top + r.height) / (window.innerHeight + r.height)));
      scene.style.setProperty('--p', p.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div ref={box} className="mt-14 md:mt-20">
      <Vineyard season={season} depth={7} walk={2.4} className="h-[44svh] rounded-2xl md:h-[58svh]" />
    </div>
  );
}
