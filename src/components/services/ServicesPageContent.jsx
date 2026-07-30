'use client';

import { ArrowRight, CheckCircle2, Shield, Leaf, Clock, BadgeCheck } from 'lucide-react';
import Container from '@/shared/Container';
import PageHero from '@/components/shared/PageHero';
import DetailedServices from '@/components/home/DetailedServices';
import HowWeWork from '@/components/home/HowWeWork';

const trustItems = [
  { label: 'DBS Checked', icon: BadgeCheck },
  { label: 'Fully Insured', icon: Shield },
  { label: 'Eco Products', icon: Leaf },
  { label: 'Same-Day Quotes', icon: Clock },
];

export default function ServicesPageContent() {
  const openQuoteModal = () => window.dispatchEvent(new Event('open-quote-modal'));

  return (
    <div className="bg-brand-bg text-brand-text">
      <PageHero
        eyebrow="Services"
        title="Our Security & Cleaning Services"
        description="Security, K9 support, and specialist cleaning services across Essex and East London"
        image="/images/hero.jpg"
      />

      <DetailedServices />

      <section className="py-12 md:py-16 bg-brand-bg-alt border-y border-brand-primary/8">
        <Container>
          <h2 className="font-display font-extrabold text-brand-primary text-2xl md:text-3xl text-center mb-8">
            All Services Include
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {trustItems.map(({ label, icon: Icon }) => (
              <div key={label} className="flex flex-col items-center text-center gap-3 p-4">
                <div className="w-12 h-12 rounded-xl bg-brand-accent/10 text-brand-accent flex items-center justify-center">
                  <Icon size={22} />
                </div>
                <span className="font-body font-semibold text-brand-text text-sm">{label}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <HowWeWork />

      <section className="py-14 md:py-20 bg-white">
        <Container>
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="font-display font-extrabold text-brand-primary text-2xl md:text-3xl mb-4">
              Need a security or cleaning quote?
            </h2>
            <p className="font-body text-brand-text-body text-sm sm:text-base mb-7">
              Tell us about your security, K9, or cleaning requirements — we respond within 24 hours.
            </p>
            <button
              onClick={openQuoteModal}
              className="inline-flex items-center justify-center gap-2 bg-brand-accent text-white rounded-lg px-8 py-4 min-h-12 text-sm font-body font-bold hover:bg-brand-secondary transition-colors cursor-pointer shadow-md"
            >
              Get a Free Quote <ArrowRight size={16} />
            </button>
            <p className="mt-4 flex items-center justify-center gap-2 text-brand-text-muted text-xs font-body">
              <CheckCircle2 size={14} className="text-brand-accent" />
              No obligation · Fast response · Ilford based
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
}
