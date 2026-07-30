'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Container from '@/shared/Container';
import PageHero from '@/components/shared/PageHero';
import { FAQ_CATEGORIES } from '@/constants';

export default function FaqsContent() {
  const [openItems, setOpenItems] = useState({});

  const toggleItem = (categoryIndex, itemIndex) => {
    const key = `${categoryIndex}-${itemIndex}`;
    setOpenItems((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="pb-12 md:pb-20 bg-brand-bg text-brand-text">
      <PageHero
        eyebrow="FAQs"
        title="Frequently Asked Questions"
        description="Find answers to common questions about our cleaning services in Ilford and Essex. If you cannot find what you are looking for, feel free to contact us."
        image="/images/hero.jpg"
      />

      <Container>
        <div className="max-w-4xl mx-auto space-y-8 md:space-y-12 mt-12 md:mt-16">
          {FAQ_CATEGORIES.map((category, cIdx) => (
            <div
              key={cIdx}
              className="bg-brand-bg-alt rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-10 shadow-sm border border-brand-primary/10"
            >
              <h2 className="text-2xl font-display font-bold text-brand-text mb-8 pb-4 border-b border-brand-primary/10">
                {category.category}
              </h2>
              <div className="space-y-4">
                {category.items.map((item, iIdx) => {
                  const isOpen = openItems[`${cIdx}-${iIdx}`];
                  return (
                    <div
                      key={iIdx}
                      className={`rounded-2xl transition-all duration-300 ${isOpen ? 'bg-white ring-1 ring-brand-primary/25 shadow-md' : 'bg-white hover:bg-brand-bg'}`}
                    >
                      <button
                        onClick={() => toggleItem(cIdx, iIdx)}
                        className="w-full flex items-center justify-between p-4 sm:p-6 min-h-14 text-left focus:outline-none"
                      >
                        <span
                          className={`text-base sm:text-lg font-semibold pr-4 transition-colors ${isOpen ? 'text-brand-accent' : 'text-brand-text'}`}
                        >
                          {item.q}
                        </span>
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${isOpen ? 'bg-brand-accent text-white rotate-180' : 'bg-brand-bg-alt text-brand-accent'}`}
                        >
                          <ChevronDown size={20} />
                        </div>
                      </button>
                      <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
                      >
                        <p className="px-6 pb-6 font-body text-brand-text-body leading-relaxed border-t border-brand-primary/10 pt-4 mt-2 mx-6">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
