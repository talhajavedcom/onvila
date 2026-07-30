import Image from 'next/image';
import Link from 'next/link';
import Container from '@/shared/Container';
import { Leaf, Handshake, Users, MapPin, ShieldCheck, Sprout } from 'lucide-react';
import PageHero from '@/components/shared/PageHero';
import JsonLd from '@/shared/JsonLd';
import { FEATURES } from '@/constants';
import { pageMetadata } from '@/utils/seo';
import { getBreadcrumbSchema } from '@/utils/jsonLdSchemas';

export const metadata = pageMetadata({
  title: 'About Onvila Ltd',
  description:
    'About Onvila Ltd — professional cleaning company based in Ilford IG3, serving Essex and East London with eco-friendly, DBS-checked cleaning services.',
  path: '/about',
  ogImage: '/images/service-commercial.jpg',
});

const values = [
  {
    title: 'Reliability',
    desc: 'We show up on time, every time, and deliver cleaning standards you can count on — no shortcuts.',
    icon: Handshake,
  },
  {
    title: 'Eco-Friendly',
    desc: 'We prioritise environmentally responsible, non-toxic cleaning products on every job.',
    icon: Leaf,
  },
  {
    title: 'Community',
    desc: 'Based in Ilford IG3, we are proud to serve Essex and East London neighbourhoods as a local partner.',
    icon: Users,
  },
];

const featureIcons = {
  ilford: MapPin,
  dbs: ShieldCheck,
  eco: Sprout,
};

export default function AboutPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
  ]);

  return (
    <div className="pb-12 md:pb-16 bg-brand-bg text-brand-text">
      <JsonLd schema={breadcrumbSchema} />
      <PageHero
        eyebrow="About Us"
        title="About Onvila Ltd"
        description="Professional cleaning company based in Ilford IG3 — eco-friendly, DBS-checked, and serving Essex and East London."
        image="/images/hero.jpg"
      />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center mt-12 md:mt-16 mb-16 md:mb-24">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3] sm:aspect-[4/5] lg:aspect-auto lg:h-[600px]">
            <Image
              src="/images/service-commercial.jpg"
              alt="Onvila Ltd professional cleaning team"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div>
            <div className="w-12 h-1 bg-brand-accent rounded-full mb-5" aria-hidden="true" />
            <h2 className="font-display font-extrabold text-brand-primary text-3xl md:text-4xl mb-6">
              Company Story
            </h2>
            <p className="font-body text-brand-text-body text-base md:text-lg leading-relaxed mb-6">
              Onvila Ltd is a female-led cleaning company based in Ilford IG3. We specialise in
              commercial and office cleaning, end-of-tenancy cleans, deep cleaning, and
              post-construction cleaning across Essex and East London (SIC 81210).
            </p>
            <p className="font-body text-brand-text-body text-base md:text-lg leading-relaxed mb-10">
              Every operative is DBS-checked and fully insured. We use eco-friendly products, work
              around your schedule, and treat every property with care — whether it is an office in
              Barking or a newly built flat in Goodmayes.
            </p>

            <div className="space-y-8">
              {values.map((value) => (
                <div key={value.title} className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-accent/10 flex items-center justify-center shrink-0">
                    <value.icon className="text-brand-accent" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold text-brand-primary mb-2">
                      {value.title}
                    </h3>
                    <p className="font-body text-brand-text-body">{value.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-16 md:mb-24">
          <div className="max-w-2xl mb-12">
            <span className="text-brand-accent font-body font-bold text-xs uppercase tracking-widest mb-3 block">
              Why Choose Us
            </span>
            <h2 className="font-display font-extrabold text-brand-primary text-3xl md:text-4xl">
              Why Choose Onvila
            </h2>
            <div className="w-12 h-1 bg-brand-accent rounded-full mt-3" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {FEATURES.map((feature) => {
              const Icon = featureIcons[feature.id] || ShieldCheck;
              return (
                <div
                  key={feature.id}
                  className="bg-brand-bg-alt p-8 rounded-2xl border border-brand-primary/10"
                >
                  <Icon size={28} className="text-brand-accent mb-4" />
                  <h3 className="text-xl font-display font-bold text-brand-primary mb-3">
                    {feature.title}
                  </h3>
                  <p className="font-body text-brand-text-body text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-brand-accent text-white font-body font-semibold hover:bg-brand-secondary transition-colors"
          >
            Work With Us
          </Link>
        </div>
      </Container>
    </div>
  );
}
