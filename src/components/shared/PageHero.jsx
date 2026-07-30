import Container from '@/shared/Container';
import Image from 'next/image';

export default function PageHero({ title, description, image = '/images/hero.jpg', eyebrow }) {
  return (
    <section className="relative flex items-center overflow-hidden bg-brand-bg-dark pt-20 sm:pt-24">
      <Image
        src={image}
        alt=""
        fill
        className="object-cover object-center opacity-25"
        sizes="100vw"
        aria-hidden="true"
      />

      <div
        className="absolute inset-0 bg-gradient-to-r from-brand-bg-dark/90 via-brand-bg-dark/70 to-brand-bg-dark/40"
        aria-hidden="true"
      />

      <div
        className="absolute left-0 top-0 bottom-0 w-1.5 bg-brand-accent hidden lg:block z-10"
        aria-hidden="true"
      />

      <Container className="relative z-10 py-10 sm:py-14 md:py-16">
        <div className="max-w-2xl">
          {eyebrow && (
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <div className="h-px w-8 sm:w-12 bg-brand-accent" aria-hidden="true" />
              <span className="text-brand-accent font-body font-semibold text-xs uppercase tracking-[0.25em]">
                {eyebrow}
              </span>
            </div>
          )}

          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-extrabold text-brand-text-on-dark leading-tight mb-2 sm:mb-3">
            {title}
          </h1>

          {description && (
            <p className="font-body text-brand-text-on-dark/70 text-sm sm:text-base leading-relaxed max-w-xl">
              {description}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
