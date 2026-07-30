'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Check } from 'lucide-react';

const trustItems = ['DBS Checked', 'Eco-Friendly', 'Fully Insured', 'Ilford & Essex'];

export default function Hero() {
  const openQuoteModal = () => window.dispatchEvent(new Event('open-quote-modal'));

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Full-bleed photo */}
      <Image
        src="/images/hero.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
        aria-hidden="true"
      />

      {/* Soft vignette — readable edges, no harsh split */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-brand-bg-dark/35 via-transparent to-brand-bg-dark/50"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-brand-bg-dark/55 to-transparent"
        aria-hidden="true"
      />

      {/* Inset green content card — sits below the header, right-aligned */}
      <div className="relative z-10 w-full min-h-screen flex items-center justify-end px-4 sm:px-6 lg:px-10 xl:px-14 py-24 sm:py-28">
        <div className="relative w-full max-w-md lg:max-w-lg xl:max-w-xl bg-brand-primary rounded-2xl shadow-2xl border border-white/10 overflow-hidden">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-brand-accent" aria-hidden="true" />

          <div className="px-7 sm:px-9 lg:px-11 py-9 sm:py-11">
            <span className="inline-flex items-center bg-white/10 text-white text-xs font-body font-bold uppercase tracking-widest rounded-md px-3 py-1.5 mb-5 border border-white/20">
              Ilford · Essex · IG3
            </span>

            <h1 className="font-display font-extrabold text-white leading-tight text-[1.75rem] sm:text-[2.25rem] md:text-[2.75rem] mb-4">
              Expert Cleaning Services
              <span className="block text-brand-accent mt-1">Across Essex & East London</span>
            </h1>

            <p className="font-body text-white/75 text-sm sm:text-base leading-relaxed mb-7">
              Onvila Ltd delivers professional commercial cleaning, end-of-tenancy, deep cleaning,
              and post-construction cleaning — DBS-checked, eco-friendly, and fully insured.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-7">
              <button
                onClick={openQuoteModal}
                className="inline-flex items-center justify-center gap-2 bg-brand-accent text-white rounded-lg px-6 py-3.5 min-h-12 text-sm font-body font-bold hover:bg-white hover:text-brand-primary transition-colors cursor-pointer shadow-md w-full sm:w-auto"
              >
                Get a Free Quote <ArrowRight size={16} />
              </button>
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 border-2 border-white/25 text-white rounded-lg px-6 py-3.5 min-h-12 text-sm font-body font-bold hover:border-brand-accent hover:text-brand-accent transition-colors w-full sm:w-auto"
              >
                Our Services
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {trustItems.map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-1.5 text-white/70 text-xs font-body"
                >
                  <Check size={12} className="text-brand-accent shrink-0" /> {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
