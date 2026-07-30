'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, ArrowRight, Clock } from 'lucide-react';
import Container from '@/shared/Container';
import { siteConfig } from '@/config/config';
import { FOOTER_COL_1, FOOTER_COL_2, CONTACT_INFO, SIC_CODES } from '@/constants';

export default function Footer() {
  const openQuoteModal = () => window.dispatchEvent(new Event('open-quote-modal'));

  return (
    <footer className="bg-brand-bg-dark text-white/70 relative overflow-hidden">
      {/* Coral top accent */}
      <div className="h-1 w-full bg-brand-accent" aria-hidden="true" />

      {/* Soft green glow */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(58,125,68,0.45) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <Container className="relative pt-12 md:pt-16 pb-8">
        {/* Top band: brand + CTA */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 pb-10 md:pb-12 border-b border-white/10">
          <div className="max-w-xl">
            <Link
              href="/"
              className="mb-5 inline-flex items-center focus-visible:outline-none"
              aria-label="Home"
            >
              <div className="relative w-40 sm:w-48 h-10 sm:h-11">
                <Image
                  src="/logo.png"
                  alt={`${siteConfig.name} Logo`}
                  fill
                  style={{ filter: 'brightness(0) invert(1)' }}
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="font-body text-sm sm:text-base leading-relaxed text-white/65">
              {siteConfig.description}
            </p>
            <p className="mt-3 text-xs text-white/30 font-body">
              SIC {SIC_CODES.map((s) => `${s.code} — ${s.label}`).join(' · ')}
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col gap-3">
            <button
              onClick={openQuoteModal}
              className="inline-flex items-center justify-center gap-2 bg-brand-accent text-white rounded-lg px-6 py-3.5 min-h-12 text-sm font-body font-bold hover:bg-white hover:text-brand-primary transition-colors cursor-pointer shadow-md"
            >
              Get a Free Quote <ArrowRight size={16} />
            </button>
            <a
              href={`tel:${CONTACT_INFO.phone}`}
              className="inline-flex items-center justify-center gap-2 border border-white/20 text-white rounded-lg px-6 py-3.5 min-h-12 text-sm font-body font-bold hover:border-brand-accent hover:text-brand-accent transition-colors"
            >
              <Phone size={16} /> {CONTACT_INFO.phone}
            </a>
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-10 md:py-12">
          <div className="lg:col-span-4">
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-5">
              Contact
            </h3>
            <ul className="space-y-4 text-sm font-body">
              <li className="flex gap-3 items-start">
                <span className="mt-0.5 w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                  <MapPin size={15} className="text-brand-accent" />
                </span>
                <span className="leading-relaxed text-white/65">{CONTACT_INFO.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="flex gap-3 items-center hover:text-brand-accent transition-colors"
                >
                  <span className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                    <Phone size={15} className="text-brand-accent" />
                  </span>
                  <span className="font-semibold text-white">{CONTACT_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex gap-3 items-center hover:text-brand-accent transition-colors break-all"
                >
                  <span className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                    <Mail size={15} className="text-brand-accent" />
                  </span>
                  <span className="font-semibold text-white/85">{CONTACT_INFO.email}</span>
                </a>
              </li>
              <li className="flex gap-3 items-center text-white/55">
                <span className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                  <Clock size={15} className="text-brand-accent" />
                </span>
                <span>Mon–Sat · 7am–7pm</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-5">
              Our Services
            </h3>
            <ul className="space-y-3 text-sm font-body">
              {FOOTER_COL_1.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 py-0.5 hover:text-brand-accent transition-colors font-medium"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent/70 shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-5">
              Company
            </h3>
            <ul className="space-y-3 text-sm font-body">
              {FOOTER_COL_2.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2 py-0.5 hover:text-brand-accent transition-colors font-medium"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent/70 shrink-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-sm text-white/40 font-body">
            © {new Date().getFullYear()} Onvila Ltd. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-white/40 font-body">
            <Link
              href="/terms-and-conditions"
              className="hover:text-brand-accent transition-colors"
            >
              Terms & Conditions
            </Link>
            <Link href="/privacy-policy" className="hover:text-brand-accent transition-colors">
              Privacy Policy
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
