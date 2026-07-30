import { siteConfig } from '@/config/config';

const DEFAULT_OG_IMAGE = '/images/hero.jpg';

function trimDescription(description, maxLength = 155) {
  if (description.length <= maxLength) return description;
  const trimmed = description.slice(0, maxLength - 1);
  const lastSpace = trimmed.lastIndexOf(' ');
  return `${(lastSpace > 100 ? trimmed.slice(0, lastSpace) : trimmed).trim()}…`;
}

function buildAbsoluteUrl(path) {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${siteConfig.url}${normalizedPath === '/' ? '/' : normalizedPath.replace(/\/$/, '') + '/'}`;
}

export function pageMetadata({ title, description, path, ogImage = DEFAULT_OG_IMAGE, robots }) {
  const canonicalPath = path.startsWith('/') ? path : `/${path}`;
  const pageUrl = buildAbsoluteUrl(canonicalPath);
  const metaDescription = trimDescription(description);

  return {
    title,
    description: metaDescription,
    alternates: { canonical: canonicalPath },
    openGraph: {
      title,
      description: metaDescription,
      url: pageUrl,
      siteName: siteConfig.name,
      locale: 'en_GB',
      type: 'website',
      images: [
        {
          url: ogImage,
          width: 1600,
          height: 900,
          alt: `${siteConfig.name} — ${title}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: metaDescription,
      images: [ogImage],
    },
    ...(robots ? { robots } : {}),
  };
}

export function rootMetadata() {
  const title = 'Professional Cleaning Services Ilford Essex';
  const description =
    'Onvila Ltd delivers expert commercial cleaning, end-of-tenancy, deep cleaning, and post-construction cleaning across Ilford, Essex, and East London.';
  return {
    title: { default: `${siteConfig.name} — ${title}`, template: `%s | ${siteConfig.name}` },
    description: trimDescription(description),
    metadataBase: new URL(siteConfig.url),
    alternates: { canonical: '/' },
    openGraph: {
      siteName: siteConfig.name,
      url: siteConfig.url,
      locale: 'en_GB',
      type: 'website',
      title: `${siteConfig.name} — ${title}`,
      description: trimDescription(description),
      images: [
        {
          url: '/images/hero.jpg',
          width: 1600,
          height: 900,
          alt: `${siteConfig.name} Ilford Essex`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${siteConfig.name} — ${title}`,
      description: trimDescription(description),
      images: ['/images/hero.jpg'],
    },
    robots: { index: true, follow: true },
    manifest: '/site.webmanifest',
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '32x32' },
        { url: '/favicon-48.png', sizes: '48x48', type: 'image/png' },
        { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      ],
      apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
    },
  };
}
