import Link from 'next/link';
import { ArrowRight, Briefcase, Home, Layers, HardHat, Shield } from 'lucide-react';
import Container from '@/shared/Container';
import { SERVICES } from '@/constants';

const serviceIcons = {
  security: Shield,
  commercial: Briefcase,
  'end-of-tenancy': Home,
  'deep-clean': Layers,
  'post-construction': HardHat,
};

export default function CoreServices() {
  return (
    <section id="services" className="py-14 md:py-20 bg-brand-bg-alt scroll-mt-20 overflow-x-clip">
      <Container>
        <div className="max-w-2xl">
          <span className="text-brand-accent font-body font-bold text-xs uppercase tracking-widest mb-3 block">
            What We Do
          </span>
          <h2 className="font-display font-extrabold text-brand-primary text-3xl md:text-5xl">
            Cleaning & Security Services
          </h2>
          <div className="w-12 h-1 bg-brand-accent rounded-full mt-3" />
          <p className="font-body text-brand-text-body text-sm sm:text-base leading-relaxed mt-4">
            Security, K9 support, and specialist cleaning services for homes and businesses across
            Ilford, Essex, and East London.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-12">
          {SERVICES.map((service) => {
            const Icon = serviceIcons[service.id] || Briefcase;
            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl p-6 sm:p-7 border border-brand-primary/10 hover:border-brand-accent/30 hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-accent/10 text-brand-accent flex items-center justify-center mb-5">
                  <Icon size={22} />
                </div>
                <span className="text-brand-accent text-[10px] uppercase tracking-widest font-body font-bold mb-2 block">
                  SIC {service.sicCode}
                </span>
                <h3 className="font-display font-bold text-brand-primary text-lg mb-2">
                  {service.title}
                </h3>
                <p className="font-body text-sm text-brand-text-body leading-relaxed mb-4">
                  {service.description}
                </p>
                <Link
                  href={service.href}
                  className="inline-flex items-center gap-1.5 text-brand-accent font-body font-semibold text-sm hover:gap-3 transition-all group"
                >
                  Learn More{' '}
                  <ArrowRight
                    size={13}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
