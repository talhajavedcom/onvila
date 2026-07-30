import ContactContent from '@/components/contact/ContactContent';
import JsonLd from '@/shared/JsonLd';
import { pageMetadata } from '@/utils/seo';
import { getBreadcrumbSchema } from '@/utils/jsonLdSchemas';

export const metadata = pageMetadata({
  title: 'Contact Onvila Ltd',
  description:
    'Contact Onvila Ltd in Ilford Essex. Call 07940773134 or email alvarezbeatriuvila@gmail.com for commercial cleaning, end-of-tenancy, and deep clean quotes.',
  path: '/contact',
});

export default function ContactPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Contact Us', path: '/contact' },
  ]);

  return (
    <>
      <JsonLd schema={breadcrumbSchema} />
      <ContactContent />
    </>
  );
}
