import { siteConfig } from '@/config/config';
import { FAQ_CATEGORIES } from '@/constants';

function absoluteUrl(path) {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${siteConfig.url}${normalized === '/' ? '/' : `${normalized.replace(/\/$/, '')}/`}`;
}

export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: 'en-GB',
    potentialAction: {
      '@type': 'ContactAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteConfig.url}/contact/`,
      },
    },
  };
}

export function getLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${siteConfig.url}/#organization`,
    name: siteConfig.fullName,
    url: siteConfig.url,
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    logo: `${siteConfig.url}/logo.png`,
    image: `${siteConfig.url}/images/hero.jpg`,
    priceRange: '££',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '07:00',
        closes: '19:00',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Flat 10 25a Goodmayes Road',
      addressLocality: 'Ilford',
      addressRegion: 'Essex',
      postalCode: 'IG3 9FH',
      addressCountry: 'GB',
    },
    geo: { '@type': 'GeoCoordinates', latitude: 51.5613, longitude: 0.1086 },
    areaServed: [
      { '@type': 'City', name: 'Ilford' },
      { '@type': 'Place', name: 'Essex' },
      { '@type': 'Country', name: 'United Kingdom' },
    ],
    serviceType: [
      'Security Services',
      'K9 Security',
      'Commercial Cleaning',
      'End-of-Tenancy Cleaning',
      'Deep Cleaning',
      'Post-Construction Cleaning',
      'Contract Cleaning',
    ],
  };
}

export function getFaqPageSchema() {
  const mainEntity = FAQ_CATEGORIES.flatMap(({ items }) =>
    items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: a,
      },
    }))
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${siteConfig.url}/faqs/#faqpage`,
    mainEntity,
  };
}

export function getServiceSchema({ name, description, url, image }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: absoluteUrl(url),
    provider: {
      '@type': 'ProfessionalService',
      '@id': `${siteConfig.url}/#organization`,
      name: siteConfig.fullName,
    },
    areaServed: [
      { '@type': 'City', name: 'Ilford' },
      { '@type': 'Place', name: 'Essex' },
      { '@type': 'Country', name: 'United Kingdom' },
    ],
    ...(image ? { image: `${siteConfig.url}${image}` } : {}),
  };
}

export function getBreadcrumbSchema(crumbs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}
