import Link from 'next/link';
import { buttonClass, textLink } from './Button';
import { YearRing } from './YearRing';
import type { Ymd } from './yearAheadRules';

/** The headline and the way in, beside the firm's whole year on one ring. */
export function Hero({ buildToday }: { buildToday: Ymd }) {
  return (
    <section aria-labelledby="hero-title" className="px-5 pb-16 pt-8 md:px-8 md:pb-20 lg:pt-6">
      <div className="mx-auto grid max-w-[90rem] items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="text-center lg:col-span-6 lg:text-left">
          <h1
            id="hero-title"
            className="mx-auto max-w-[10ch] font-display leading-[0.98] tracking-[-0.03em] lg:mx-0"
            style={{ fontSize: 'clamp(2.75rem, 7.6vw, 7.5rem)' }}
          >
            Steady books, every season.
          </h1>
          <p className="mx-auto mt-5 max-w-[36ch] text-statement lg:mx-0 lg:mt-8">
            Tax, books and advice for Lodi farms, wineries, businesses and families, timed to the year you actually have.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 lg:mt-10 lg:justify-start">
            <a href="#contact" className={buttonClass}>
              Book a consultation
            </a>
            <Link prefetch={false} href="/#year-ahead" className={textLink}>
              See the year month by month
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6">
          <YearRing buildToday={buildToday} />
        </div>
      </div>
    </section>
  );
}
