'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight, /* Phone, */ Mail } from 'lucide-react';
import { NAV_LINKS } from '@/constants';
import { siteConfig } from '@/config/config';

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const openQuoteModal = (e) => {
    e.preventDefault();
    setMenuOpen(false);
    window.dispatchEvent(new Event('open-quote-modal'));
  };

  const isActive = (href) => pathname === href || (href !== '/' && pathname.startsWith(href + '/'));

  return (
    <header
      className={[
        'fixed top-0 left-0 right-0 z-100 transition-all duration-300',
        scrolled
          ? 'bg-white shadow-sm border-b border-brand-primary/10'
          : 'bg-white/90 backdrop-blur-md border-b border-brand-primary/10',
      ].join(' ')}
    >
      <div className="max-w-[80rem] mx-auto flex h-16 sm:h-18 items-center px-4 sm:px-6 lg:px-8 gap-4">
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="flex-1 min-w-0 overflow-hidden focus-visible:outline-none"
          aria-label="Home"
        >
          <div className="relative h-9 sm:h-10 w-36 sm:w-44">
            <Image
              src="/logo.png"
              alt={`${siteConfig.name} Logo`}
              fill
              className="object-contain object-left"
              style={{ filter: 'none' }}
              priority
            />
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={[
                  'px-4 py-2 text-sm font-body font-semibold transition-colors',
                  scrolled
                    ? active
                      ? 'text-brand-accent'
                      : 'text-brand-text hover:text-brand-accent'
                    : active
                      ? 'text-brand-accent'
                      : 'text-brand-text hover:text-brand-accent',
                ].join(' ')}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <button
          onClick={openQuoteModal}
          className={[
            'hidden lg:inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-body font-semibold transition-all cursor-pointer',
            scrolled
              ? 'bg-brand-accent text-white hover:bg-brand-secondary'
              : 'bg-brand-accent text-white hover:bg-brand-secondary',
          ].join(' ')}
        >
          Get a Quote <ArrowRight size={14} />
        </button>

        <div className="flex lg:hidden items-center gap-2 shrink-0">
          {/* Mobile call button temporarily hidden — restore later
          <a
            href={`tel:${siteConfig.phone}`}
            className={[
              'flex items-center justify-center w-9 h-9 rounded-lg transition-colors',
              scrolled ? 'bg-brand-primary/10 text-brand-primary' : 'bg-brand-primary/10 text-brand-primary',
            ].join(' ')}
            aria-label="Call us"
          >
            <Phone size={16} />
          </a>
          */}
          <button
            onClick={() => setMenuOpen(true)}
            className={[
              'flex items-center gap-1.5 h-9 px-3 rounded-lg text-sm font-semibold transition-colors',
              scrolled ? 'bg-brand-accent text-white' : 'bg-brand-accent text-white',
            ].join(' ')}
            aria-label="Open menu"
          >
            <Menu size={18} />
            <span className="hidden sm:inline">Menu</span>
          </button>
        </div>
      </div>

      <div
        className={[
          'lg:hidden fixed inset-0 z-100 transition-all duration-300',
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0 pointer-events-none',
        ].join(' ')}
        aria-hidden={!menuOpen}
      >
        <div
          className="absolute inset-0 bg-brand-bg-dark/40 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
        />

        <div
          className={[
            'absolute top-0 right-0 h-full w-full max-w-sm bg-brand-bg-dark shadow-2xl flex flex-col transition-transform duration-300 ease-out',
            menuOpen ? 'translate-x-0' : 'translate-x-full',
          ].join(' ')}
        >
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 shrink-0">
            <div>
              <p className="text-brand-accent text-[10px] font-bold uppercase tracking-widest">
                Navigation
              </p>
              <p className="text-white font-display font-bold text-sm mt-0.5">Onvila Ltd</p>
            </div>
            <button
              onClick={() => setMenuOpen(false)}
              className="w-11 h-11 flex items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 transition-colors"
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>

          <nav
            className="flex-1 overflow-y-auto overscroll-contain px-5 py-6"
            aria-label="Mobile navigation"
          >
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className={[
                        'flex items-center justify-between py-4 px-1 border-b border-white/10 text-lg font-display font-bold transition-colors',
                        active ? 'text-brand-accent' : 'text-white hover:text-brand-accent',
                      ].join(' ')}
                    >
                      {link.label}
                      <ArrowRight
                        size={18}
                        className={active ? 'text-brand-accent' : 'text-white/30'}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="shrink-0 px-5 py-5 border-t border-white/10 bg-brand-bg-dark space-y-3">
            {/* Mobile menu phone temporarily hidden — restore later
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-3 text-white/80 text-sm hover:text-brand-accent transition-colors"
            >
              <Phone size={16} className="text-brand-accent shrink-0" />
              {siteConfig.phone}
            </a>
            */}
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-3 text-white/80 text-sm hover:text-brand-accent transition-colors break-all"
            >
              <Mail size={16} className="text-brand-accent shrink-0" />
              {siteConfig.email}
            </a>
            <button
              onClick={openQuoteModal}
              className="flex items-center justify-center gap-2 w-full mt-2 py-3.5 min-h-12 rounded-lg bg-brand-accent text-white font-bold text-sm hover:bg-brand-secondary transition-colors cursor-pointer"
            >
              Get a Quote
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
