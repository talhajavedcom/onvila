import FaqsContent from '@/components/faqs/FaqsContent';
import JsonLd from '@/shared/JsonLd';
import { pageMetadata } from '@/utils/seo';
import { getFaqPageSchema } from '@/utils/jsonLdSchemas';

export const metadata = pageMetadata({
  title: 'Frequently Asked Questions',
  description:
    'FAQs about Onvila Ltd cleaning services in Ilford and Essex — commercial cleaning, end-of-tenancy, deep cleaning, and post-construction cleaning.',
  path: '/faqs',
});

export default function FaqsPage() {
  return (
    <>
      <JsonLd schema={getFaqPageSchema()} />
      <FaqsContent />
    </>
  );
}
