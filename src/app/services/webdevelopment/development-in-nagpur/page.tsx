import { Metadata } from 'next';
import NagpurPage from '@/core/page/Services/webdevelopment/nagpur';
import { PageReviewSchema } from '@/seo/PageReviewSchema';
import { SITE_URL, canonicalAlternates, canonicalUrl } from '@/seo/site';

const PAGE_PATH = '/services/webdevelopment/development-in-nagpur';
const PAGE_URL = canonicalUrl(PAGE_PATH);

const PAGE_TITLE = 'Website Designing Company In Nagpur | GEO Softech';
const PAGE_DESCRIPTION =
  'Custom, mobile-friendly, SEO-ready websites for Nagpur businesses. 300+ projects since 2018. Get a free consultation.';

const OG_IMAGE = {
  url: `${SITE_URL}/services/webdevelopment/business-meeting.jpg`,
  width: 1200,
  height: 630,
  alt: 'Website designing company in Nagpur — GEO Softech custom web design team',
};

export const metadata: Metadata = {
  // absolute avoids the root title template so the tag stays under 60 characters
  title: {
    absolute: PAGE_TITLE,
  },
  description: PAGE_DESCRIPTION,
  ...canonicalAlternates(PAGE_PATH),
  // index, follow, max-image-preview:large — no noimageindex / nocache
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-image-preview': 'large',
      'max-video-preview': -1,
      'max-snippet': -1,
    },
  },
  // Clear inherited keywords / category / placeholder verification for this page only
  keywords: null,
  category: null,
  verification: {},
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: 'GEO Softech',
    locale: 'en_IN',
    type: 'website',
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export default function Page() {
  return (
    <>
      <PageReviewSchema page="nagpur" />
      <NagpurPage />
    </>
  );
}
