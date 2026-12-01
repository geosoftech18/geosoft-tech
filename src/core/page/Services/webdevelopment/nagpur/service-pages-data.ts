export type NagpurServiceSlug =
  | 'corporate'
  | 'ecommerce'
  | 'responsive'
  | 'wordpress-cms'
  | 'landing-pages'
  | 'redesign'
  | 'maintenance';

export type NagpurServicePage = {
  slug: NagpurServiceSlug;
  title: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string;
  bullets: string[];
};

export const NAGPUR_SERVICE_PAGES: NagpurServicePage[] = [
  {
    slug: 'corporate',
    title: 'Corporate Website Design',
    metaTitle: 'Corporate Website Design in Nagpur | GEO Softech',
    metaDescription:
      'Professional corporate website design in Nagpur for companies and institutions. Brand-led, SEO-ready sites that build trust and generate enquiries.',
    headline: 'Corporate Website Design for Nagpur Businesses',
    intro:
      'We design and build brand-aligned corporate websites for Nagpur companies, institutions, and service firms that need credibility online. Typical clients include manufacturers, clinics, coaching centres, and professional services looking for a clear digital presence that converts visitors into enquiries.',
    bullets: [
      'Brand-led UI/UX with clear service and trust messaging',
      'SEO-ready structure and fast Core Web Vitals',
      'CMS so your team can update content without developers',
      'Lead forms, WhatsApp CTAs, and enquiry workflows',
    ],
  },
  {
    slug: 'ecommerce',
    title: 'E-commerce Website Development',
    metaTitle: 'E-commerce Website Development in Nagpur | GEO Softech',
    metaDescription:
      'E-commerce website development in Nagpur with secure payments, inventory, and conversion-focused product pages on Shopify, WooCommerce, or custom stacks.',
    headline: 'E-commerce Website Development in Nagpur',
    intro:
      'From retail stores in Sitabuldi to manufacturers selling dealer-direct, we build online stores that handle payments, inventory, and mobile shopping smoothly. Deliverables typically include catalogue setup, checkout flows, and admin training so your team can run the store day to day.',
    bullets: [
      'WooCommerce, Shopify, Magento, or custom storefronts',
      'Payment gateway and shipping integrations',
      'Mobile commerce and conversion-focused product pages',
      'Inventory, order, and customer management',
    ],
  },
  {
    slug: 'responsive',
    title: 'Responsive Web Design',
    metaTitle: 'Responsive Web Design in Nagpur | GEO Softech',
    metaDescription:
      'Mobile-first responsive web design in Nagpur. Fast, touch-friendly layouts that work cleanly across phones, tablets, and desktops.',
    headline: 'Responsive Web Design Built for Mobile-First Audiences',
    intro:
      'Most Nagpur customers browse on phones first. We design responsive layouts that stay readable and fast on every screen size, with touch-friendly navigation and consistent branding from mobile to desktop.',
    bullets: [
      'Mobile-first layouts and flexible grids',
      'Cross-browser and device testing',
      'Touch-optimised navigation and forms',
      'Performance-focused image and asset delivery',
    ],
  },
  {
    slug: 'wordpress-cms',
    title: 'WordPress & CMS Development',
    metaTitle: 'WordPress & CMS Development in Nagpur | GEO Softech',
    metaDescription:
      'WordPress and custom CMS development in Nagpur so your team can publish updates, blogs, and pages without waiting on a developer.',
    headline: 'WordPress & CMS Development in Nagpur',
    intro:
      'We build WordPress and custom CMS websites for Nagpur SMEs that need independence after launch. You get a flexible admin, clean theme structure, and training so marketing or office staff can update pages and blogs themselves.',
    bullets: [
      'WordPress or custom CMS architecture',
      'Easy content editing for non-technical teams',
      'Secure hosting-ready setup and plugin hygiene',
      'Scalable structure for blogs, services, and landing pages',
    ],
  },
  {
    slug: 'landing-pages',
    title: 'Landing Page Design & Development',
    metaTitle: 'Landing Page Design in Nagpur | GEO Softech',
    metaDescription:
      'High-converting landing page design in Nagpur for ads, product launches, and lead generation campaigns with clear CTAs and tracking.',
    headline: 'Landing Pages That Convert Campaign Traffic',
    intro:
      'When Nagpur businesses run Google or Meta ads, a weak landing page wastes spend. We design focused pages for campaigns and launches with one clear offer, strong CTAs, and tracking ready for your marketing team.',
    bullets: [
      'Conversion-focused layouts and messaging',
      'Lead forms and WhatsApp actions',
      'A/B-test friendly sections',
      'Campaign UTM and pixel-ready setup',
    ],
  },
  {
    slug: 'redesign',
    title: 'Website Redesign Services',
    metaTitle: 'Website Redesign Services in Nagpur | GEO Softech',
    metaDescription:
      'Website redesign in Nagpur that modernises UI/UX and speed while protecting SEO equity with redirects and on-page foundations.',
    headline: 'Website Redesign Without Losing Your Rankings',
    intro:
      'Outdated sites lose trust and leads. Our redesign process for Nagpur businesses refreshes design and performance while protecting SEO equity through URL audits, redirects, and improved on-page structure.',
    bullets: [
      'Modern UI/UX and mobile experience',
      'SEO migration plan and redirects',
      'Speed and Core Web Vitals improvements',
      'Content and conversion upgrades',
    ],
  },
  {
    slug: 'maintenance',
    title: 'Website Maintenance & Support',
    metaTitle: 'Website Maintenance in Nagpur | GEO Softech',
    metaDescription:
      'Website maintenance contracts in Nagpur covering updates, security, backups, bug fixes, and performance monitoring.',
    headline: 'Website Maintenance & Support Contracts',
    intro:
      'After launch, sites need updates, security patches, and monitoring. We offer maintenance contracts for Nagpur clients covering backups, bug fixes, uptime checks, and content support so your site stays reliable.',
    bullets: [
      'Regular updates and security patches',
      'Backups and uptime monitoring',
      'Bug fixes and small content changes',
      'Performance reviews and reporting',
    ],
  },
];

export function getNagpurServiceBySlug(slug: string) {
  return NAGPUR_SERVICE_PAGES.find((service) => service.slug === slug) || null;
}

export function nagpurServiceHref(slug: NagpurServiceSlug) {
  return `/services/webdevelopment/services/${slug}`;
}
