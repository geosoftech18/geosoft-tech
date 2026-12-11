import { NAGPUR_SERVICE_PAGES } from '@/core/page/Services/webdevelopment/nagpur/service-pages-data';

export type EngagementTheme = {
  headerFrom: string;
  headerVia: string;
  headerTo: string;
  bodyBg: string;
  buttonFrom: string;
  buttonTo: string;
  buttonHoverFrom: string;
  buttonHoverTo: string;
  focusBorder: string;
  focusRing: string;
  dropdownBg: string;
};

export type EngagementContext = {
  serviceName: string;
  formEyebrow: string;
  formTitle: string;
  formDescription: string;
  whatsappMessage: string;
  whatsappBlurb: string;
  theme: EngagementTheme;
};

const solarTheme: EngagementTheme = {
  headerFrom: '#f97316',
  headerVia: '#f59e0b',
  headerTo: '#ea580c',
  bodyBg: '#0d1629',
  buttonFrom: '#f97316',
  buttonTo: '#f59e0b',
  buttonHoverFrom: '#fb923c',
  buttonHoverTo: '#fbbf24',
  focusBorder: 'rgba(249, 115, 22, 0.5)',
  focusRing: 'rgba(249, 115, 22, 0.3)',
  dropdownBg: '#0d1629',
};

const webTheme: EngagementTheme = {
  headerFrom: '#00bf62',
  headerVia: '#00a857',
  headerTo: '#00994e',
  bodyBg: '#0b1f17',
  buttonFrom: '#00bf62',
  buttonTo: '#00994e',
  buttonHoverFrom: '#00d46e',
  buttonHoverTo: '#00bf62',
  focusBorder: 'rgba(0, 191, 98, 0.55)',
  focusRing: 'rgba(0, 191, 98, 0.3)',
  dropdownBg: '#0b1f17',
};

const seoTheme: EngagementTheme = {
  headerFrom: '#2563eb',
  headerVia: '#1d4ed8',
  headerTo: '#059669',
  bodyBg: '#0f172a',
  buttonFrom: '#2563eb',
  buttonTo: '#059669',
  buttonHoverFrom: '#3b82f6',
  buttonHoverTo: '#10b981',
  focusBorder: 'rgba(37, 99, 235, 0.55)',
  focusRing: 'rgba(37, 99, 235, 0.3)',
  dropdownBg: '#0f172a',
};

const socialTheme: EngagementTheme = {
  headerFrom: '#1447e6',
  headerVia: '#1d4ed8',
  headerTo: '#0f3cc7',
  bodyBg: '#0b1224',
  buttonFrom: '#1447e6',
  buttonTo: '#1d4ed8',
  buttonHoverFrom: '#2563eb',
  buttonHoverTo: '#1447e6',
  focusBorder: 'rgba(20, 71, 230, 0.55)',
  focusRing: 'rgba(20, 71, 230, 0.3)',
  dropdownBg: '#0b1224',
};

const defaultTheme: EngagementTheme = {
  headerFrom: '#0ea5e9',
  headerVia: '#0284c7',
  headerTo: '#0369a1',
  bodyBg: '#0f172a',
  buttonFrom: '#0ea5e9',
  buttonTo: '#0284c7',
  buttonHoverFrom: '#38bdf8',
  buttonHoverTo: '#0ea5e9',
  focusBorder: 'rgba(14, 165, 233, 0.55)',
  focusRing: 'rgba(14, 165, 233, 0.3)',
  dropdownBg: '#0f172a',
};

function cityFromPath(pathname: string) {
  if (pathname.includes('nagpur') || pathname.includes('development-in-nagpur')) return 'Nagpur';
  if (pathname.includes('mumbai')) return 'Mumbai';
  if (pathname.includes('pune')) return 'Pune';
  if (pathname.includes('jaipur')) return 'Jaipur';
  if (pathname.includes('surat')) return 'Surat';
  return '';
}

function nagpurSubService(pathname: string) {
  const match = pathname.match(/\/services\/webdevelopment\/services\/([^/]+)/);
  if (!match) return '';
  return NAGPUR_SERVICE_PAGES.find((item) => item.slug === match[1])?.title || '';
}

export function getEngagementContext(pathname: string | null | undefined): EngagementContext {
  const path = (pathname || '/').toLowerCase();

  if (path.includes('solar-project-management')) {
    return {
      serviceName: 'Solar Project Management',
      formEyebrow: 'Free demo',
      formTitle: 'Get Solar Platform Details',
      formDescription: 'Share your details and our team will reach out with a personalised demo.',
      whatsappMessage:
        "Hi! I'm interested in GEO Softech Solar Project Management. I'd like a free demo of the platform.",
      whatsappBlurb:
        'Have questions about Solar Project Management? Message our team on WhatsApp for a quick demo walkthrough.',
      theme: solarTheme,
    };
  }

  if (path.includes('/services/seo') || path.endsWith('/seo')) {
    return {
      serviceName: 'SEO Services',
      formEyebrow: 'Free SEO consultation',
      formTitle: 'Get SEO Growth Details',
      formDescription: 'Share your details and our team will reach out with an SEO plan for your business.',
      whatsappMessage:
        "Hi! I'm interested in GEO Softech SEO services. I'd like to know how you can help improve rankings and leads.",
      whatsappBlurb:
        'Have questions about SEO? Message our team on WhatsApp for a quick discussion about rankings and leads.',
      theme: seoTheme,
    };
  }

  if (path.includes('/services/socialmedia') || path.includes('social-media')) {
    return {
      serviceName: 'Social Media Marketing',
      formEyebrow: 'Free social media consultation',
      formTitle: 'Get Social Media Details',
      formDescription:
        'Share your details and our team will reach out with a social media growth plan.',
      whatsappMessage:
        "Hi! I'm interested in GEO Softech Social Media Marketing. I'd like to know more about campaigns and growth.",
      whatsappBlurb:
        'Have questions about social media marketing? Message our team on WhatsApp for campaign ideas and next steps.',
      theme: socialTheme,
    };
  }

  if (path.includes('/services/webdevelopment') || path.includes('webdevelopment')) {
    const city = cityFromPath(path);
    const subService = nagpurSubService(path);
    const serviceName = subService
      ? `${subService}${city ? ` in ${city}` : ''}`
      : city
        ? `Website Development in ${city}`
        : 'Website Development';

    return {
      serviceName,
      formEyebrow: 'Free web consultation',
      formTitle: city ? `Get ${city} Website Details` : 'Get Website Development Details',
      formDescription: `Share your details and our team will reach out about ${serviceName.toLowerCase()}.`,
      whatsappMessage: `Hi! I'm interested in GEO Softech ${serviceName}. I'd like a consultation for my project.`,
      whatsappBlurb: `Have questions about ${serviceName}? Message our team on WhatsApp for a quick project discussion.`,
      theme: webTheme,
    };
  }

  if (path === '/services' || path.startsWith('/services/')) {
    return {
      serviceName: 'Digital Marketing Services',
      formEyebrow: 'Free consultation',
      formTitle: 'Get Service Details',
      formDescription: 'Share your details and our team will reach out with the right service recommendation.',
      whatsappMessage:
        "Hi! I'm interested in GEO Softech digital marketing services. I'd like to know which service fits my business.",
      whatsappBlurb:
        'Have questions about our services? Message our team on WhatsApp and we will help you get started.',
      theme: webTheme,
    };
  }

  return {
    serviceName: 'GEO Softech Services',
    formEyebrow: 'Free consultation',
    formTitle: 'Get a Free Consultation',
    formDescription: 'Share your details and our team will reach out shortly.',
    whatsappMessage:
      "Hi! I'm interested in GEO Softech services. I'd like to know more about how you can help my business.",
    whatsappBlurb: 'Have a question? Message our team on WhatsApp and we will help you get started.',
    theme: defaultTheme,
  };
}
