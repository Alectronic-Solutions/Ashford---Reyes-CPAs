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

`components/Vineyard.tsx` shows a year in the vineyard in six photos (`public/photos/vineyard/0..5`, plus `-p` versions for upright screens). Each photo has a small gray depth map (`.d.avif`, bright is near). `components/PhotoScene.tsx` and `lib/photo-gl.ts` use it to move the camera through the photo with WebGL, and the plain picture stays if WebGL is missing. The home page walks through the year on scroll (`VineyardYear`), and pages without a header photo show one season (`PageHeader season={0..5}`). Reduced motion keeps the seasons but not the camera.

## The opening video

`components/OpeningVideo.tsx` plays `public/video/opening.mp4` (and `opening-p.mp4`, an upright cut for phones) behind the home page heading. The first frame is a plain picture (`opening.avif`), so the page is complete without the video. It loads after the page, pauses off screen, has a pause button, and never loads with reduced motion or data saver. Layout is in `opening.css` beside it. The scroll scene sits right below in a `.follow` wrapper that fades it in.
