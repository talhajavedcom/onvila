'use client';

import { ArrowRight } from 'lucide-react';

export default function QuoteButton({ label = 'Get a Free Quote', className = '' }) {
  const openQuoteModal = (e) => {
    e.preventDefault();
    window.dispatchEvent(new Event('open-quote-modal'));
  };

  return (
    <button
      onClick={openQuoteModal}
      className={[
        'inline-flex items-center justify-center gap-2 bg-brand-primary text-white rounded-xl px-8 py-4 min-h-13 text-sm font-body font-semibold hover:bg-brand-secondary transition-colors cursor-pointer shadow-lg',
        className,
      ].join(' ')}
    >
      {label} <ArrowRight size={16} />
    </button>
  );
}
