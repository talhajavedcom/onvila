import ServicesPageContent from '@/components/services/ServicesPageContent';
import { pageMetadata } from '@/utils/seo';

export const metadata = pageMetadata({
  title: 'Cleaning Services — Ilford, Essex',
  description:
    'Onvila Ltd offers commercial cleaning, end-of-tenancy, deep cleaning, and post-construction cleaning across Ilford, Essex, and East London. DBS-checked. SIC 81210.',
  path: '/services',
});

export default function ServicesPage() {
  return <ServicesPageContent />;
}
