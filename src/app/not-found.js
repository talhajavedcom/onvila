import Link from 'next/link';
import { Home, ArrowRight } from 'lucide-react';
import Container from '@/shared/Container';
import { pageMetadata } from '@/utils/seo';

export const metadata = pageMetadata({
  title: 'Page Not Found',
  description: 'The page you are looking for could not be found on the Onvila Ltd website.',
  path: '/404',
  robots: { index: false, follow: true },
});

export default function NotFound() {
  return (
    <section className="relative flex min-h-screen items-center bg-brand-bg-dark overflow-hidden pt-20 sm:pt-24">
      <div
        className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(58,125,68,0.35) 0%, transparent 70%)' }}
        aria-hidden="true"
      />
      <Container className="relative z-10 text-center py-16">
        <span className="font-display font-extrabold text-brand-primary text-7xl sm:text-9xl">
          404
        </span>
        <h1 className="mt-4 font-display text-2xl font-bold text-brand-text-on-dark sm:text-3xl">
          Page Not Found
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-brand-text-on-dark/60 font-body">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-brand-primary text-white rounded-xl px-8 py-4 text-sm font-body font-semibold hover:bg-brand-secondary transition-colors w-full sm:w-auto"
          >
            <Home size={16} /> Back Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 border border-white/20 text-brand-text-on-dark/80 rounded-xl px-8 py-4 text-sm font-body font-semibold hover:border-brand-primary hover:text-white transition-colors w-full sm:w-auto"
          >
            Contact Us <ArrowRight size={16} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
