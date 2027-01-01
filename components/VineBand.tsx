'use client';

import { useEffect, useRef } from 'react';
import type { PhotoHandle } from './PhotoScene';
import { Vineyard } from './Vineyard';

/** A stretch of the vineyard in one season, for the pages with no photograph. You walk a few steps as it scrolls by. */
export function VineBand({ season }: { season: number }) {
  const box = useRef<HTMLDivElement>(null);
  const scene = useRef<PhotoHandle>(null);
  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, 1 - (r.top + r.height) / (window.innerHeight + r.height)));
      scene.current?.to(season, (season + p) / 6);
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
  }, [season]);
  return (
    <div ref={box} className="mt-14 md:mt-20">
      <Vineyard handle={scene} first={season} className="h-[44svh] rounded-2xl md:h-[58svh]" />
    </div>
  );
}
