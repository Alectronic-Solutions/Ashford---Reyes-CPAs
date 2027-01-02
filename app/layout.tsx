import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import './reveal.css';
import './lines.css';
import './scroll.css';
import { Motion } from '@/components/Motion';
import { DemoChat } from '@/components/DemoChat';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { MobileActionBar } from '@/components/MobileActionBar';
import { withBase } from '@/lib/basePath';
import { site } from '@/lib/site';
import SampleBar, { SAMPLE_BAR_JS } from '@/components/SampleBar';
import ThankYou from '@/components/ThankYou';

const fraunces = localFont({
  src: [
    { path: './fonts/fraunces.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-fraunces',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
});

const figtree = localFont({
  src: [
    { path: './fonts/figtree.woff2', weight: '400', style: 'normal' },
    { path: './fonts/figtree.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-figtree',
  display: 'swap',
  adjustFontFallback: 'Arial',
});

export const metadata: Metadata = {
  // Origin only: Next already puts the base path on the card image files, so a path here would double it.
  metadataBase: new URL(new URL(site.url).origin),
  title: {
    default: `${site.name} | Tax and advisory in Lodi, California`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: withBase('/') },
  manifest: withBase('/manifest.webmanifest'),
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: site.locale,
    url: withBase('/'),
    title: `${site.name} | Tax and advisory in Lodi, California`,
    description: site.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} | Tax and advisory in Lodi, California`,
    description: site.description,
  },
  // A demo for a fictional firm: it must never be listed as a real one.
  robots: { index: false, follow: false },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#F3F5F0',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${figtree.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SAMPLE_BAR_JS }} />
      </head>
      <body>
        <noscript>
          <style>{'[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}'}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-5 focus:top-24 focus:z-50 focus:bg-ink focus:px-5 focus:py-3 focus:text-bg"
        >
          Skip to content
        </a>
        <SampleBar />
        <Motion>
          <Navbar />
          <main id="main" tabIndex={-1} className="outline-none focus-visible:shadow-none">{children}</main>
          <Footer />
          <MobileActionBar />
          <ThankYou />
        <DemoChat
            site="ashford-reyes"
            name={site.shortName}
            note="AI assistant for a fictional firm. It gives general information, not tax advice, and it can make mistakes."
            greeting="Hi. Ask me about our services, how we work, or when the federal tax dates fall. What can I help with?"
            starters={['When is my next estimated payment due?', 'What does bookkeeping cost?', 'I am behind on my books']}
            base={withBase('')}
            pages={{
              '/services': 'the Services page',
              '/industries': 'the Who we serve page',
              '/how-it-works': 'the How it works page',
              '/team': 'the Team page',
              '/faq': 'the FAQ page',
              '/client-center': 'the Client center',
              '/contact': 'the Contact page',
            }}
            theme={{
              '--chat-main': '#15201B',
              '--chat-on-main': '#F3F5F0',
              '--chat-paper': '#F3F5F0',
              '--chat-card': '#E3E8DF',
              '--chat-ink': '#15201B',
              '--chat-line': 'rgb(21 32 27 / 0.2)',
              '--chat-radius': '0.75rem',
              '--chat-font': 'var(--font-figtree), system-ui, sans-serif',
              '--chat-head-font': 'var(--font-fraunces), Georgia, serif',
            }}
          />
        </Motion>
      </body>
    </html>
  );
}
