import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  NAGPUR_SERVICE_PAGES,
  getNagpurServiceBySlug,
} from '@/core/page/Services/webdevelopment/nagpur/service-pages-data';
import { canonicalAlternates } from '@/seo/site';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return NAGPUR_SERVICE_PAGES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = getNagpurServiceBySlug(slug);
  if (!service) return {};

  return {
    title: { absolute: service.metaTitle },
    description: service.metaDescription,
    ...canonicalAlternates(`/services/webdevelopment/services/${service.slug}`),
  };
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const service = getNagpurServiceBySlug(slug);
  if (!service) notFound();

  return (
    <main className="min-h-screen bg-white pt-28 pb-16">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="mb-4 text-sm text-muted-foreground">
          <Link href="/services/webdevelopment" className="text-[#00bf62] hover:underline">
            Web Development
          </Link>
          {' / '}
          <Link
            href="/services/webdevelopment/development-in-nagpur"
            className="text-[#00bf62] hover:underline"
          >
            Nagpur
          </Link>
          {' / '}
          <span>{service.title}</span>
        </p>

        <h1 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl">{service.headline}</h1>
        <p className="mb-8 text-base leading-relaxed text-muted-foreground sm:text-lg">{service.intro}</p>

        <ul className="mb-10 space-y-3">
          {service.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3 text-muted-foreground">
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#00bf62]" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/services/webdevelopment/development-in-nagpur#contact"
            className="inline-flex items-center rounded-xl bg-[#00bf62] px-5 py-3 text-sm font-semibold text-white hover:bg-[#00994e]"
          >
            Get a free Nagpur consultation
          </Link>
          <Link
            href="/services/webdevelopment/development-in-nagpur#services"
            className="inline-flex items-center rounded-xl border border-[#00bf62]/30 px-5 py-3 text-sm font-semibold text-foreground hover:bg-[#00bf62]/5"
          >
            Back to Nagpur services
          </Link>
        </div>
      </div>
    </main>
  );
}
