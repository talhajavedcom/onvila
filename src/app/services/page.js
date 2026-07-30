import ServicesPageContent from '@/components/services/ServicesPageContent';
import { pageMetadata } from '@/utils/seo';

export const metadata = pageMetadata({
  title: 'Security & Cleaning Services — Ilford, Essex',
  description:
    'Onvila Ltd offers security services, K9 support, commercial cleaning, end-of-tenancy, deep cleaning, and post-construction cleaning across Ilford, Essex, and East London. SIC 80100 and 81210.',
  path: '/services',
});

export default function ServicesPage() {
  return <ServicesPageContent />;
}
