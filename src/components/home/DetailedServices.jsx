'use client';

import Image from 'next/image';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Container from '@/shared/Container';
import { SERVICES, SERVICE_FEATURES } from '@/constants';

export default function DetailedServices() {
  return (
    <section className="overflow-x-clip">
      {SERVICES.map((service, idx) => {
        const features = SERVICE_FEATURES[service.id] || [];
        const isAlt = idx % 2 !== 0;
        const imageRight = idx % 2 === 0;
        return (
          <div
            key={service.id}
            id={service.id}
            className={`scroll-mt-20 py-14 md:py-20 border-t border-brand-primary/8 ${isAlt ? 'bg-brand-bg-alt' : 'bg-white'}`}
          >
            <div
              className={`h-1 w-full mb-10 ${idx === 0 ? 'bg-brand-accent' : 'bg-brand-accent/30'}`}
              aria-hidden="true"
            />

            <Container>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-14 items-center">
                <div className={imageRight ? 'order-2' : 'order-2 lg:order-1'}>
                  <div className="relative rounded-2xl overflow-hidden aspect-4/3 shadow-xl border border-brand-primary/8">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>

                <div className={imageRight ? 'order-1' : 'order-1 lg:order-2'}>
                  <span className="text-brand-accent font-body font-bold text-xs uppercase tracking-widest mb-3 block">
                    {`SIC ${service.sicCode} · ${service.id === 'security' ? 'Security Service' : 'Cleaning Service'}`}
                  </span>
                  <h2 className="font-display font-extrabold text-brand-primary text-2xl sm:text-3xl md:text-4xl leading-tight mb-4">
                    {service.title}
                  </h2>
                  <p className="font-body text-brand-text-body text-sm sm:text-base leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-2.5 mb-7">
                    {features.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 size={17} className="text-brand-accent shrink-0 mt-0.5" />
                        <span className="font-body text-brand-text-body text-sm sm:text-base">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => window.dispatchEvent(new Event('open-quote-modal'))}
                    className="inline-flex items-center justify-center gap-2 bg-brand-accent text-white rounded-lg px-6 py-3 min-h-11 text-sm font-body font-bold hover:bg-brand-secondary transition-colors shadow-md cursor-pointer w-full sm:w-auto"
                  >
                    Get a Quote <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </Container>
          </div>
        );
      })}
    </section>
  );
}
