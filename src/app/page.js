import Hero from '@/components/home/Hero';
import StatsBar from '@/components/home/StatsBar';
import CoreServices from '@/components/home/CoreServices';
import DetailedServices from '@/components/home/DetailedServices';
import HowWeWork from '@/components/home/HowWeWork';
import Testimonials from '@/components/home/Testimonials';
import CallToAction from '@/components/home/CallToAction';
import { pageMetadata } from '@/utils/seo';

export const metadata = pageMetadata({
  title: 'Professional Security & Cleaning Services Ilford Essex',
  description:
    'Onvila Ltd — expert security services, K9 support, commercial cleaning, end-of-tenancy, deep cleaning, and post-construction cleaning in Ilford, Essex, and East London. Call 07940773134.',
  path: '/',
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <CoreServices />
      <DetailedServices />
      <HowWeWork />
      <Testimonials />
      <CallToAction />
    </>
  );
}
