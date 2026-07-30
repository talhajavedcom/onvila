'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Check, Shield, Sparkles } from 'lucide-react';
import Container from '@/shared/Container';

const trustItems = ['K9 Security', 'DBS Checked', 'Fully Insured', 'Ilford & Essex'];
const serviceTags = ['Security Services', 'K9 Support', 'Commercial Cleaning', 'Deep Cleaning'];

export default function Hero() {
  const openQuoteModal = () => window.dispatchEvent(new Event('open-quote-modal'));

  return (
    <section className="relative overflow-hidden bg-brand-bg pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
      <div
        className="absolute top-0 right-0 w-xl h-144 rounded-full bg-brand-bg-alt blur-3xl opacity-90"
        aria-hidden="true"
      />
      <div
        className="absolute left-0 top-24 w-24 h-88 bg-brand-accent/10 rounded-r-full"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center bg-brand-accent/10 text-brand-accent text-xs font-body font-bold uppercase tracking-widest rounded-md px-3 py-1.5 mb-5 border border-brand-accent/15">
              Ilford · Essex · East London
            </span>

            <h1 className="font-display font-extrabold text-brand-primary leading-[1.05] text-[2.2rem] sm:text-[3rem] lg:text-[4rem] mb-5">
              Security and
              <span className="block text-brand-text">Cleaning Services</span>
              <span className="block text-brand-accent mt-2 text-[1.35rem] sm:text-[1.8rem] lg:text-[2.1rem]">
                Professional cover for sites, premises, and properties
              </span>
            </h1>

            <p className="font-body text-brand-text-body text-sm sm:text-base leading-relaxed mb-7 max-w-xl">
              Onvila Ltd provides manned guarding, K9 security support, commercial cleaning,
              end-of-tenancy cleans, deep cleans, and post-construction services across Ilford,
              Essex, and East London.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-7">
              <button
                onClick={openQuoteModal}
                className="inline-flex items-center justify-center gap-2 bg-brand-accent text-white rounded-lg px-7 py-3.5 min-h-12 text-sm font-body font-bold hover:bg-brand-primary transition-colors cursor-pointer shadow-md w-full sm:w-auto"
              >
                Get a Free Quote <ArrowRight size={16} />
              </button>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 border border-brand-primary/20 text-brand-primary rounded-lg px-7 py-3.5 min-h-12 text-sm font-body font-bold hover:border-brand-accent hover:text-brand-accent transition-colors w-full sm:w-auto"
              >
                Our Services
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-7">
              {trustItems.map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-2 text-brand-text-body text-sm font-body"
                >
                  <Check size={14} className="text-brand-accent shrink-0" />
                  {item}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {serviceTags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full bg-white border border-brand-primary/10 px-3 py-2 text-xs font-body font-semibold text-brand-text shadow-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative">
              <div className="relative overflow-hidden rounded-4xl border border-brand-primary/10 shadow-2xl bg-white">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-brand-accent z-10" />
                <div className="relative aspect-4/3 lg:aspect-16/11">
                  <Image
                    src="/images/hero.jpg"
                    alt="Modern commercial premises in Essex and East London"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-brand-primary p-5 text-white shadow-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                      <Shield size={18} className="text-brand-accent" />
                    </span>
                    <span className="font-display font-bold text-lg">Security First</span>
                  </div>
                  <p className="font-body text-sm text-white/75 leading-relaxed">
                    Manned guarding and K9 support for visible deterrence and reliable on-site cover.
                  </p>
                </div>

                <div className="rounded-2xl bg-white border border-brand-primary/10 p-5 shadow-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-10 h-10 rounded-xl bg-brand-accent/10 flex items-center justify-center">
                      <Sparkles size={18} className="text-brand-accent" />
                    </span>
                    <span className="font-display font-bold text-lg text-brand-primary">
                      Specialist Cleaning
                    </span>
                  </div>
                  <p className="font-body text-sm text-brand-text-body leading-relaxed">
                    Commercial, end-of-tenancy, deep, and post-construction cleaning tailored to your property.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
