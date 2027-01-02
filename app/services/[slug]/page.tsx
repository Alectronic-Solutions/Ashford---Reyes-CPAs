import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { pageMetadata } from '@/lib/metadata';
import { service, services } from '@/lib/services';
import { industries } from '@/lib/industries';
import { glue } from '@/lib/text';
import { insight } from '@/lib/insights';
import { person } from '@/lib/people';
import { PageHeader } from '@/components/PageHeader';
import { PersonCard } from '@/components/PersonCard';
import { InsightCards } from '@/components/InsightList';
import { Rise, RiseGroup } from '@/components/Reveal';
import { Contact } from '@/components/Contact';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = service(slug);
  if (!s) return {};
  return pageMetadata({
    title: s.name,
    description: `${s.lede} ${s.blurb}`,
    path: `/services/${s.slug}`,
    image: '/services/opengraph-image.png',
  });
}

const subhead = 'text-h2';

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const s = service(slug);
  if (!s) notFound();
  const forWhom = industries.filter((i) => i.services.includes(s.slug));
  const reading = s.insight ? insight(s.insight) : undefined;

  return (
    <>
      <PageHeader title={s.name} lede={s.lede} photo={s.photo} />

      <section aria-labelledby="included-title" className="mx-auto max-w-page px-5 pb-24 md:px-8 md:pb-28">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <RiseGroup className="md:col-span-5">
            <div className="md:sticky md:top-28">
              <Rise mask>
                <h2 id="included-title" className={subhead}>
                  What is included
                </h2>
              </Rise>
              <Rise className="mt-8 md:mt-12 md:pr-8">
                <PersonCard person={person(s.contact)} />
              </Rise>
            </div>
          </RiseGroup>
          <RiseGroup as="ul" className="grid gap-10 md:col-span-7 md:gap-12 lg:grid-cols-2 lg:gap-x-8">
            {s.included.map((item) => (
              <Rise as="li" key={item.name} className="border-t border-ink/25 pt-5">
                <h3 className="font-display text-h3">
                  {item.name}
                </h3>
                <p className="mt-3 max-w-[44ch]">{item.text}</p>
              </Rise>
            ))}
          </RiseGroup>
        </div>
      </section>

      <section aria-labelledby="for-whom-title" className="slab bg-surface px-5 py-24 md:px-8 md:py-32">
        <div className="mx-auto max-w-[90rem]">
          <RiseGroup>
            <Rise mask>
              <h2 id="for-whom-title" className={subhead}>
                Who we do this for
              </h2>
            </Rise>
          </RiseGroup>
          <RiseGroup as="ul" className="mt-10 border-t border-ink/30 md:mt-14">
            {forWhom.map((i) => (
              <Rise as="li" key={i.slug}>
                <Link href={`/industries/${i.slug}`} className="group grid items-center gap-5 border-b border-ink/30 py-6 sm:grid-cols-[13rem_1fr] md:gap-10 lg:grid-cols-[16rem_1fr]">
                  <span className="relative block aspect-[3/2] overflow-hidden rounded-md">
                    <Image
                      src={i.photo.src}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 16rem, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </span>
                  <span className="block">
                    <span className="block font-display text-h3 font-semibold group-hover:text-accent">
                      {i.name}
                    </span>
                    <span className="mt-2 block">{i.blurb}</span>
                    <span className="mt-4 block font-medium underline decoration-accent decoration-2 underline-offset-8">
                      {glue(`How we work with ${i.name.toLowerCase()}`)}
                    </span>
                  </span>
                </Link>
              </Rise>
            ))}
          </RiseGroup>
        </div>
      </section>

      <section aria-labelledby="questions-title" className="mx-auto max-w-page px-5 py-24 md:px-8 md:py-28">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <RiseGroup className="md:col-span-5">
            <Rise mask>
              <h2 id="questions-title" className={subhead}>
                Common questions
              </h2>
            </Rise>
          </RiseGroup>
          <RiseGroup className="md:col-span-7">
            <dl className="grid gap-10">
              {s.questions.map((item) => (
                <Rise key={item.q}>
                  <dt className="font-display text-h3 font-semibold">
                    {item.q}
                  </dt>
                  <dd className="mt-3 max-w-[60ch]">{item.a}</dd>
                </Rise>
              ))}
            </dl>
          </RiseGroup>
        </div>
        {reading && (
          <div className="mt-24 grid gap-10 md:mt-32 md:grid-cols-12 md:gap-8">
            <RiseGroup className="md:col-span-5">
              <Rise mask>
                <h2 className="text-h2">Further reading</h2>
              </Rise>
            </RiseGroup>
            <div className="md:col-span-7">
              <InsightCards items={[reading]} />
            </div>
          </div>
        )}
      </section>

      <Contact />
    </>
  );
}
