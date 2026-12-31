import css from './Vineyard.module.css';

/*
  The vineyard the firm keeps time by, drawn once and shown in any season: 0 bare, 1 bud break,
  2 bloom, 3 veraison, 4 harvest, 5 leaf fall. No images and no 3D library.
*/
const GAP = 300;
// Repeatable scatter, so the server and the browser draw the same leaves.
const rnd = (n: number) => {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const scatter = (count: number, seed: number, w: number, top: number, h: number) =>
  Array.from({ length: count }, (_, i) => ({
    x: +(150 + (rnd(seed + i) - 0.5) * w * (0.75 + 0.25 * rnd(seed + i + 9))).toFixed(1),
    y: +(top + rnd(seed + i + 50) * h).toFixed(1),
    r: +(0.8 + rnd(seed + i + 90) * 0.55).toFixed(2),
    a: Math.round(rnd(seed + i + 130) * 360),
    c: Math.floor(rnd(seed + i + 170) * 4),
  }));
const LEAF = 'M0-20C5-15 9-17 17-15 14-8 20-3 18 5 11 5 9 12 0 19-9 12-11 5-18 5-20-3-14-8-17-15-9-17-5-15 0-20Z';
const leaves = (list: ReturnType<typeof scatter>, colors: string[]) =>
  list.map((l, i) => <path key={i} d={LEAF} fill={colors[l.c]} transform={`translate(${l.x} ${l.y})rotate(${l.a})scale(${l.r})`} />);
const bunch = (x: number, y: number, colors: string[]) =>
  [[-9, 0], [0, -2], [9, 0], [-5, 9], [5, 9], [-9, 8], [10, 9], [0, 17], [-5, 18], [5, 19], [0, 27]].map(([dx, dy], i) => (
    <circle key={`${x}-${i}`} cx={x + dx} cy={y + dy} r="6" fill={colors[i % colors.length]} />
  ));
const BUNCHES = [[92, 168], [124, 182], [158, 170], [190, 184], [214, 166]];

/** The drawings every vine reuses. Render once per page, before any vine. */
function VineShapes() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <g id="v-wood">
          <path d="M150 300C146 262 156 236 149 200 147 186 151 172 150 160" fill="none" stroke="#4b3a2d" strokeWidth="15" strokeLinecap="round" />
          <path d="M150 170C120 160 96 166 62 158M150 170C182 158 206 166 240 158" fill="none" stroke="#5a4535" strokeWidth="9" strokeLinecap="round" />
          <path d="M84 160V132M112 163V126M136 164V136M168 163V128M194 162V134M220 160V126" fill="none" stroke="#6d5441" strokeWidth="5" strokeLinecap="round" />
          <path d="M30 60H270M30 104H270" stroke="#7c8480" strokeWidth="1.5" />
          <path d="M44 300V48M256 300V48" stroke="#75624c" strokeWidth="7" />
        </g>
        <g id="v-bud">{leaves(scatter(22, 3, 190, 92, 62), ['#a9c47f', '#bcd18f', '#98b66d', '#c9d9a0'])}</g>
        <g id="v-leaf">{leaves(scatter(64, 21, 240, 34, 138), ['#3f6b45', '#4f7d4f', '#5c8c55', '#356040'])}</g>
        <g id="v-fall">{leaves(scatter(34, 77, 236, 44, 120), ['#c47a2e', '#d99a3a', '#a8482c', '#8f3324'])}{leaves(scatter(12, 140, 280, 284, 14), ['#c47a2e', '#d99a3a', '#a8482c', '#8f3324'])}</g>
        <g id="v-bloom">{BUNCHES.map(([x, y]) => bunch(x, y - 6, ['#f0eccb', '#e3e2b0', '#d2d99b']))}</g>
        <g id="v-green">{BUNCHES.map(([x, y], i) => bunch(x, y, i % 2 ? ['#8fae5b', '#7a9c4c', '#85476a'] : ['#8fae5b', '#a3bd6c', '#7a9c4c']))}</g>
        <g id="v-ripe">{BUNCHES.map(([x, y]) => bunch(x, y, ['#3d1838', '#57234a', '#4a1d40', '#6b3160']))}</g>
      </defs>
    </svg>
  );
}

export function Vineyard({ season, depth = 9, walk = 3.2, className }: { season: number; depth?: number; walk?: number; className?: string }) {
  const rows = [-720, 720, -250, 250];
  return (
    <div className={`${css.scene} ${className ?? ''}`} data-s={season} data-scene aria-hidden="true" style={{ '--walk': `${walk * GAP}px` } as React.CSSProperties}>
      <VineShapes />
      <div className={`${css.sky} ${css.sky0}`} />
      <div className={`${css.sky} ${css.sky1}`} />
      <div className={`${css.sky} ${css.sky3}`} />
      <div className={`${css.sky} ${css.sky5}`} />
      <svg className={css.hill} viewBox="0 0 1200 100" preserveAspectRatio="none">
        <path d="M0 100V62C140 20 260 48 380 40S620 4 760 30s260 12 440 34V100Z" fill="#7f9a97" />
        <path d="M0 100V84c200-26 340-8 520-14s420-20 680 6v24Z" fill="#5f7d6b" />
      </svg>
      <div className={css.ground}>
        <svg className={css.soil} viewBox="-100 0 200 100" preserveAspectRatio="none">
          <path d="M0 0L-34 100H34Z" fill="#a19c68" />
          <path d="M0 0L-160 100H-96ZM0 0L160 100H96Z" fill="#a19c68" />
        </svg>
      </div>
      {/* Far to near, so the closer vine is painted on top. */}
      {Array.from({ length: depth }, (_, k) => depth - 1 - k).map((d) =>
        rows.map((x, r) => (
          <div key={`${d}-${x}`} className={`${css.vine} ${r < 2 ? css.far : ''}`} style={{ '--x': `${x}px`, '--z': `${-d * GAP - 60}px` } as React.CSSProperties}>
            <svg viewBox="0 0 300 300">
              <use href="#v-wood" className={css.wood} />
              <use href="#v-bud" className={css.bud} />
              <use href="#v-leaf" className={css.leaf} />
              <use href="#v-fall" className={css.fall} />
              <use href="#v-bloom" className={css.bloom} />
              <use href="#v-green" className={css.green} />
              <use href="#v-ripe" className={css.ripe} />
            </svg>
          </div>
        )),
      )}
    </div>
  );
}
