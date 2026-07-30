import { MessageSquareQuote, FileCheck, Sparkles, BadgeCheck } from 'lucide-react';
import Container from '@/shared/Container';

const steps = [
  {
    num: '01',
    title: 'Request a Quote',
    desc: 'Contact us via the form, phone, or email with your cleaning type and property.',
    icon: MessageSquareQuote,
  },
  {
    num: '02',
    title: 'We Send a Proposal',
    desc: 'A clear no-obligation quote within 24 hours, tailored to your requirements.',
    icon: FileCheck,
  },
  {
    num: '03',
    title: 'Cleaning Day',
    desc: 'Our DBS-checked team arrives on time, fully equipped, ready to deliver.',
    icon: Sparkles,
  },
  {
    num: '04',
    title: 'We Follow Up',
    desc: 'We confirm you are satisfied and address any concerns immediately.',
    icon: BadgeCheck,
  },
];

export default function HowWeWork() {
  return (
    <section className="py-16 md:py-24 bg-brand-bg overflow-x-clip">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 md:mb-16">
          <div className="max-w-xl">
            <span className="text-brand-accent font-body font-bold text-xs uppercase tracking-widest mb-3 block">
              Our Process
            </span>
            <h2 className="font-display font-extrabold text-brand-primary text-3xl md:text-5xl leading-tight">
              How We Work
            </h2>
            <div className="w-12 h-1 bg-brand-accent rounded-full mt-4" />
          </div>
          <p className="font-body text-brand-text-body text-sm sm:text-base leading-relaxed max-w-md lg:text-right">
            A clear, transparent process from first enquiry to a sparkling finish — simple steps, no
            surprises.
          </p>
        </div>

        {/* Desktop connector line */}
        <div className="relative">
          <div
            className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-brand-primary/15"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <li key={step.num} className="relative">
                  {/* Mobile/tablet vertical connector */}
                  {idx < steps.length - 1 && (
                    <div
                      className="sm:hidden absolute left-[1.625rem] top-16 bottom-[-1.25rem] w-px bg-brand-primary/15"
                      aria-hidden="true"
                    />
                  )}

                  <div className="relative h-full bg-brand-bg-alt rounded-2xl border border-brand-primary/8 p-6 sm:p-7 hover:border-brand-accent/25 hover:shadow-sm transition-all">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="relative z-10 w-[3.25rem] h-[3.25rem] rounded-full bg-brand-primary text-white flex items-center justify-center shadow-md shrink-0">
                        <Icon size={20} strokeWidth={2} />
                      </div>
                      <span className="font-display font-extrabold text-brand-accent text-sm tracking-wider">
                        {step.num}
                      </span>
                    </div>

                    <h3 className="font-display font-bold text-brand-primary text-lg mb-2">
                      {step.title}
                    </h3>
                    <p className="font-body text-brand-text-body text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
