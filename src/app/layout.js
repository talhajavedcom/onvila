import './globals.css';
import Header from '@/theme/header/Header';
import Footer from '@/theme/footer/Footer';
import QuoteModal from '@/components/QuoteModal';
import JsonLd from '@/shared/JsonLd';
import { Outfit, DM_Sans } from 'next/font/google';

import { getWebSiteSchema, getLocalBusinessSchema } from '@/utils/jsonLdSchemas';
import { rootMetadata } from '@/utils/seo';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['700', '800'],
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['400', '500'],
  display: 'swap',
});

export const metadata = rootMetadata();

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-GB"
      className={`${outfit.variable} ${dmSans.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-screen font-body antialiased bg-brand-bg text-brand-text overflow-x-clip">
        <JsonLd schema={getWebSiteSchema()} />
        <JsonLd schema={getLocalBusinessSchema()} />
        <Header />
        <main>{children}</main>
        <Footer />
        <QuoteModal />
      </body>
    </html>
  );
}
