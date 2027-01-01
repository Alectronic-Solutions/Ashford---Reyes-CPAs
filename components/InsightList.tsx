import Image from 'next/image';
import Link from 'next/link';
import { formatDate, type Insight } from '@/lib/insights';
import { Rise, RiseGroup } from './Reveal';
import { Tilt } from './Depth';
import { textLink } from './Button';

/** The newest article gets the big photograph; the rest sit beside it as a list. */
export function InsightCards({ items, heading: Title = 'h3' }: { items: Insight[]; heading?: 'h2' | 'h3' }) {
  const alone = items.length === 1;
  return (
    <RiseGroup as="ul" className={`grid gap-x-12 gap-y-12 ${alone ? '' : 'md:grid-cols-12'}`}>
      {items.map((a, i) => {
        const lead = i === 0;
        return (
          <Rise
            as="li"
            key={a.slug}
            className={
              alone
                ? ''
                : lead
                  ? 'md:col-span-7 md:row-span-2'
                  : 'grid content-start gap-6 border-t border-ink/25 pt-6 sm:grid-cols-[9rem_minmax(0,1fr)] md:col-span-5 md:grid-cols-1 lg:grid-cols-[9rem_minmax(0,1fr)]'
            }
          >
            <Tilt max={lead ? 4 : 6}>
              <Link
                prefetch={false}
                href={`/insights/${a.slug}`}
                tabIndex={-1}
                aria-hidden="true"
                className={`relative block overflow-hidden rounded-2xl bg-surface shadow-rest ${lead ? 'aspect-[3/2]' : 'aspect-[3/2] sm:aspect-square md:aspect-[3/2] lg:aspect-square'}`}
              >
                <Image
                  src={a.photo.src}
                  alt=""
                  fill
                  sizes={lead ? '(min-width: 768px) 56vw, 100vw' : '(min-width: 1024px) 9rem, (min-width: 768px) 40vw, (min-width: 640px) 9rem, 100vw'}
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </Link>
            </Tilt>
            <div>
              <Title className={lead ? 'mt-7 text-h3 md:text-h2' : 'text-h3'}>
                <Link
                  prefetch={false}
                  href={`/insights/${a.slug}`}
                  className="hover:underline hover:decoration-accent hover:decoration-2 hover:underline-offset-4"
                >
                  {a.title}
                </Link>
              </Title>
              <p className="mt-4 max-w-[52ch]">{a.summary}</p>
              <p className="mt-4 text-small">
                <span className="font-medium text-accent">{a.topic}</span>. <time dateTime={a.date}>{formatDate(a.date)}</time>,{' '}
                {a.minutes} minute read
              </p>
            </div>
          </Rise>
        );
      })}
    </RiseGroup>
  );
}

/** The home page's look at the latest three articles, on a step of tone. */
export function InsightsTeaser({ items }: { items: Insight[] }) {
  return (
    <section id="insights" aria-labelledby="insights-title" className="slab scroll-mt-24 bg-surface px-5 py-24 md:px-8 md:py-40">
      <div className="mx-auto max-w-[90rem]">
        <RiseGroup>
          <div className="mb-12 grid gap-8 text-center md:mb-20 md:grid-cols-12 md:gap-8 md:text-left">
            <Rise className="md:col-span-5" mask>
              <h2 id="insights-title" className="text-h2">
                Insights
              </h2>
            </Rise>
            <Rise className="md:col-span-7 md:pt-3">
              <p className="mx-auto max-w-[36ch] text-statement md:mx-0">Short pieces on what to do this season, written for Lodi.</p>
              <Link prefetch={false} href="/insights" className={`${textLink} mt-4`}>
                All insights
              </Link>
            </Rise>
          </div>
        </RiseGroup>
        <InsightCards items={items} />
      </div>
    </section>
  );
}
