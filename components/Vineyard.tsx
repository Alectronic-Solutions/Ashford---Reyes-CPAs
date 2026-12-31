import type { Ref } from 'react';
import { SceneFrames, type SceneHandle } from './SceneFrames';
import css from './Vineyard.module.css';

/*
  The vineyard the firm keeps time by: one walk down a row that lasts a year, rendered as a set of
  pictures (public/scenes/vineyard). Seasons: 0 bare, 1 bud break, 2 bloom, 3 veraison, 4 harvest, 5 leaf fall.
*/
export const SHOTS = 36;
/** The picture in the middle of a season. */
export const midSeason = (season: number) => Math.round(((season + 0.5) / 6) * (SHOTS - 1));

export function Vineyard({ handle, first = 0, range, className = '' }: { handle: Ref<SceneHandle>; first?: number; range?: [number, number]; className?: string }) {
  return <SceneFrames handle={handle} dir="vineyard" count={SHOTS} first={first} range={range} width={1440} height={900} phone="(max-aspect-ratio: 4/5)" className={`${css.scene} ${className}`} />;
}
