'use client';

import { ArrowRight, Sparkles } from 'lucide-react';
import Container from '@/shared/Container';
import { siteConfig } from '@/config/config';

export default function CallToAction() {
  const openQuoteModal = (e) => {
    e.preventDefault();
    window.dispatchEvent(new Event('open-quote-modal'));
  };

  return (
    <section className="bg-brand-bg-alt py-14 md:py-20 overflow-x-clip">
      <Container>
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-14 h-14 rounded-2xl bg-brand-primary text-white flex items-center justify-center mx-auto mb-6">
            <Sparkles size={24} />
          </div>
          <h2 className="font-display font-extrabold text-brand-primary text-3xl md:text-4xl mb-4">
            Ready for trusted security and spotless spaces?
          </h2>
          <p className="font-body text-brand-text-body text-sm sm:text-base leading-relaxed mb-8">
            Request a no-obligation quote for security, K9 support, commercial, end-of-tenancy,
            deep, or post-construction services. We respond within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={openQuoteModal}
              className="inline-flex items-center justify-center gap-2 bg-brand-accent text-white rounded-lg px-8 py-4 font-body font-bold text-sm hover:bg-brand-primary transition-colors cursor-pointer shadow-md w-full sm:w-auto"
            >
              Get a Free Quote <ArrowRight size={16} />
            </button>
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center justify-center gap-2 border border-brand-primary/20 text-brand-primary rounded-lg px-8 py-4 font-body font-bold text-sm hover:border-brand-accent hover:text-brand-accent transition-colors w-full sm:w-auto"
            >
              Call {siteConfig.phone}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
