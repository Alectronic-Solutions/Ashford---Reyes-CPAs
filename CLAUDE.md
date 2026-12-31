# Project rules (these override any skill defaults)
- Business: Ashford & Reyes CPAs, a fictional CPA and tax advisory firm in Lodi, California
- Stack: Next.js 14 App Router, TypeScript, Tailwind CSS, Framer Motion, static export to Cloudflare Pages
- No em dashes anywhere in copy or code comments
- No overline pill labels above headings
- next/image only, never raw <img> tags
- Mobile parallax disabled under 768px via useMediaQuery
- Forms use FormSubmit
- Photography from Pexels
- Footer credit linking to alectronicsolutions.com
- Plan first and wait for my approval before building each stage
- Ask before installing any new npm package

## The vineyard

`components/Vineyard.tsx` plays one walk down a vine row that lasts a year. It is 36 pictures rendered in Blender (`public/scenes/vineyard`, `d` for computers and `p` for upright screens), drawn on a canvas by `components/SceneFrames.tsx` and `lib/frames.ts`. The home page walks it through six seasons on scroll (`VineyardYear`), and pages without a header photo show one season (`PageHeader season={0..5}`). Reduced motion keeps the seasons but not the walk.
