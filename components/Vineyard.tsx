import type { Ref } from 'react';
import type { Path } from '@/lib/photo-gl';
import { PhotoScene, type PhotoHandle } from './PhotoScene';
import css from './Vineyard.module.css';

/*
  The vineyard the firm keeps time by: one real photograph per season, each walked into as the page scrolls
  (public/photos/vineyard). Seasons: 0 bare, 1 bud break, 2 bloom, 3 veraison, 4 harvest, 5 leaf fall.
*/
export const SEASONS = 6;

/** Each photo has its own stretch of the page. The camera steps forward through it, then starts the next one from the back. */
const walk: Path = (i, p) => ({ z: 0.5 * Math.min(1.1, Math.max(0, p * SEASONS - i + 0.12)) });

/** Stay with a season, then turn to the next one around the edge between them. */
export function photoAt(p: number) {
  const at = p * SEASONS - 0.5;
  const from = Math.floor(at);
  const t = Math.min(1, Math.max(0, (at - from - 0.38) / 0.24));
  return Math.min(SEASONS - 1, Math.max(0, from + t));
}

export function Vineyard({ handle, first = 0, lazy, className = '' }: { handle: Ref<PhotoHandle>; first?: number; lazy?: boolean; className?: string }) {
  return <PhotoScene handle={handle} dir="vineyard" count={SEASONS} first={first} path={walk} lazy={lazy} className={`${css.scene} ${className}`} />;
}
