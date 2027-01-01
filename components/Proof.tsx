import Image from 'next/image';
import Link from 'next/link';
import { Rise, RiseGroup } from './Reveal';
import { CountUp, Tilt } from './Depth';
import { sampleNote, type Story, type Testimonial } from '@/lib/proof';
import { industry } from '@/lib/industries';
import css from './alive.module.css';

/** Before, what we did, and the result. The first story is set large; the rest sit beside it. */
export function Stories({
  stories,
  title = 'Client stories',
  lede = 'Three clients, three problems, and what changed once we fixed them.',
  linkOut = true,
}: {
  stories: Story[];
  title?: string;
  lede?: string;
  /** Off on an industry page, where the link would lead back to the same page. */
  linkOut?: boolean;
}) {
  const [lead, ...rest] = stories;

  return (
    <section aria-labelledby="stories-title" className="slab bg-accent px-5 py-24 text-bg md:px-8 md:py-28">
      <div className="mx-auto max-w-[90rem]">
        <RiseGroup>
          <div className="grid gap-8 text-center md:grid-cols-12 md:gap-8 md:text-left">
            <Rise className="md:col-span-5" mask>
              <h2 id="stories-title" className="text-h2">
                {title}
              </h2>
            </Rise>
            <Rise className="md:col-span-7 md:pt-3">
              <p className="mx-auto max-w-[36ch] text-statement md:mx-0">{lede}</p>
              <p className="mx-auto mt-4 max-w-[46ch] whitespace-pre-line text-small md:mx-0">{sampleNote}</p>
            </Rise>
          </div>
        </RiseGroup>

        <RiseGroup className="mt-12 grid gap-12 md:mt-20 md:gap-8 lg:grid-cols-12">
          <Tilt max={4} className={rest.length ? 'lg:col-span-7' : 'lg:col-span-12'}>
            <Rise className="grid h-full overflow-hidden rounded-lg bg-bg text-ink shadow-lift md:grid-cols-2">
              <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[32rem]">
                <Image
                  src={lead.photo.src}
                  alt={lead.photo.alt}
                  fill
                  sizes="(min-width: 1024px) 45vw, (min-width: 768px) 75vw, 112vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col items-center p-6 text-center md:items-stretch md:p-10 md:text-left">
                <CountUp
                  value={lead.result}
                  className="block font-display text-h2 font-semibold text-accent"
                />
                <p className="mt-3 max-w-[28ch] font-medium">{lead.resultLabel}</p>
                <h3 className="mt-10 text-h3">{lead.title}</h3>
                <p className="mt-1 text-small">{lead.client}</p>
                <p className="mt-4 max-w-[52ch]">{lead.text}</p>
                {linkOut && (
                  <Link prefetch={false}
                    href={`/industries/${lead.industry}`}
                    className="mt-auto inline-block self-center pt-6 md:self-start font-medium underline decoration-accent decoration-2 underline-offset-8 hover:decoration-ink"
                  >
                    More on {industry(lead.industry)?.name.toLowerCase()}
                  </Link>
                )}
              </div>
            </Rise>
          </Tilt>
          {rest.length > 0 && (
            <div className="grid gap-12 md:grid-cols-2 md:gap-8 lg:col-span-5 lg:grid-cols-1">
              {rest.map((s) => (
                <Tilt key={s.title} max={5}>
                  <Rise className="flex h-full flex-col items-center rounded-lg bg-ink p-6 text-center text-bg shadow-lift md:items-stretch md:p-8 md:text-left">
                    <CountUp value={s.result} className="block font-display text-h2 font-semibold" />
                    <p className="mt-2 max-w-[30ch] font-medium">{s.resultLabel}</p>
                    <h3 className="mt-6 text-h3">{s.title}</h3>
                    <p className="mt-1 text-small">{s.client}</p>
                    <p className="mt-3 max-w-[52ch]">{s.text}</p>
                    {linkOut && (
                      <Link prefetch={false}
                        href={`/industries/${s.industry}`}
                        className="mt-auto inline-block self-center pt-5 md:self-start font-medium underline decoration-bg/60 decoration-2 underline-offset-8 hover:decoration-bg"
                      >
                        More on {industry(s.industry)?.name.toLowerCase()}
                      </Link>
                    )}
                  </Rise>
                </Tilt>
              ))}
            </div>
          )}
        </RiseGroup>
      </div>
    </section>
  );
}

/** One quote set large on ink, the rest in a row beneath it. */
export function Testimonials({ quotes }: { quotes: Testimonial[] }) {
  const [lead, ...rest] = quotes;
  return (
    <section aria-labelledby="quotes-title" className="slab bg-ink px-5 py-24 text-bg md:px-8 md:py-28">
      <div className="mx-auto max-w-[90rem]">
        <RiseGroup>
          <div className="grid gap-8 text-center md:grid-cols-12 md:gap-8 md:text-left">
            <Rise className="md:col-span-5" mask>
              <h2 id="quotes-title" className="text-h2">
                In their words
              </h2>
              <p className="mx-auto mt-4 max-w-[40ch] text-small md:mx-0">
                Sample quotes for demonstration. These people are not real clients.
              </p>
            </Rise>
            <Rise className="md:col-span-7">
              <figure>
                <blockquote className="mx-auto max-w-[30ch] font-display text-h3 font-semibold md:mx-0">
                  <p>“{lead.quote}”</p>
                </blockquote>
                <figcaption className="mt-6">
                  <span className="block font-medium">{lead.name}</span>
                  <span className="block text-small">{lead.role} (sample quote)</span>
                </figcaption>
              </figure>
            </Rise>
          </div>
        </RiseGroup>
        {rest.length > 0 && (
          <ul className="mt-16 md:mt-24">
            {rest.map((t) => (
              <li key={t.name} className={`${css.item} relative py-7 md:py-9`}>
                <span aria-hidden="true" className={css.rule} />
                <figure className="flex flex-col-reverse gap-4 text-center md:grid md:grid-cols-12 md:gap-8 md:text-left">
                  <figcaption className="md:col-span-5">
                    <span className="block font-medium">{t.name}</span>
                    <span className="block text-small">{t.role} (sample quote)</span>
                  </figcaption>
                  <blockquote className="mx-auto max-w-[52ch] md:col-span-7 md:mx-0">
                    <p>“{t.quote}”</p>
                  </blockquote>
                </figure>
              </li>
            ))}
            <li aria-hidden="true" className={css.item}>
              <span className={css.total} />
            </li>
          </ul>
        )}
      </div>
    </section>
  );
}
