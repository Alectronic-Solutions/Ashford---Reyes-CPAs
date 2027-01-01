import Link from 'next/link';
import { buttonClass } from './Button';
import { OpeningVideo } from './OpeningVideo';
import { YearRing } from './YearRing';
import type { Ymd } from './yearAheadRules';

/** The headline over a walk down the row, then the firm's whole year on one ring. */
export function Hero({ buildToday }: { buildToday: Ymd }) {
  return (
    <>
      <section aria-labelledby="hero-title" className="opening">
        <OpeningVideo />
        <div className="opening-words text-center lg:text-left">
          <h1
            id="hero-title"
            className="mx-auto max-w-[10ch] font-display leading-[0.98] tracking-[-0.03em] lg:mx-0"
            style={{ fontSize: 'clamp(3rem, 8vw, 7.75rem)' }}
          >
            Steady books, every season.
          </h1>
          <p className="mx-auto mt-5 max-w-[36ch] text-statement lg:mx-0 lg:mt-7">
            Tax, books and advice for Lodi farms, wineries, businesses and families, timed to the year you actually have.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 lg:mt-9 lg:justify-start">
            <a href="#contact" className={buttonClass}>
              Book a consultation
            </a>
            <Link prefetch={false} href="/#year-ahead" className="inline-flex min-h-11 items-center font-medium underline underline-offset-4">
              See the year month by month
            </Link>
          </div>
        </div>
      </section>
      <section aria-labelledby="ring-title" className="follow px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto grid max-w-[90rem] items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="text-center lg:col-span-5 lg:text-left">
            <h2 id="ring-title" className="mx-auto max-w-[14ch] text-h2 lg:mx-0">Your whole tax year on one ring</h2>
            <p className="mx-auto mt-5 max-w-[38ch] text-statement lg:mx-0">
              The vineyard turns inside and the filing dates sit outside. Pick who you are, then press a date to see what is due.
            </p>
          </div>
          <div className="lg:col-span-7">
            <YearRing buildToday={buildToday} />
          </div>
        </div>
      </section>
    </>
  );
}
