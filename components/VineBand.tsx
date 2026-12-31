'use client';

import { useEffect, useRef } from 'react';
import type { SceneHandle } from './SceneFrames';
import { SHOTS, Vineyard, midSeason } from './Vineyard';

/** A stretch of the vineyard in one season, for the pages with no photograph. You walk a few steps as it scrolls by. */
export function VineBand({ season }: { season: number }) {
  const box = useRef<HTMLDivElement>(null);
  const scene = useRef<SceneHandle>(null);
  const from = Math.max(0, midSeason(season) - 2);
  const to = Math.min(SHOTS - 1, from + 4);
  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, 1 - (r.top + r.height) / (window.innerHeight + r.height)));
      scene.current?.to(from + p * (to - from));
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
  }, [from, to]);
  return (
    <div ref={box} className="mt-14 md:mt-20">
      <Vineyard handle={scene} first={midSeason(season)} range={[from, to]} className="h-[44svh] rounded-2xl md:h-[58svh]" />
    </div>
  );
}
