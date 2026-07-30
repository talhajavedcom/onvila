import Container from '@/shared/Container';
import { Shield } from 'lucide-react';
import { siteConfig } from '@/config/config';
import { pageMetadata } from '@/utils/seo';

export const metadata = pageMetadata({
  title: 'Terms and Conditions',
  description:
    'Terms and conditions for using the Onvila Ltd website and services — governing your use of our Ilford cleaning services.',
  path: '/terms-and-conditions',
});

export default function TermsAndConditionsPage() {
  return (
    <div className="pt-24 pb-20 bg-brand-bg text-brand-text">
      <Container>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-primary mb-6">
              <Shield size={32} className="text-brand-accent" />
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-extrabold text-brand-primary mb-6">
              Terms and Conditions
            </h1>
            <p className="font-body text-brand-text-muted text-lg">
              Last updated:{' '}
              {new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
            </p>
          </div>

          <div className="prose prose-lg max-w-none text-brand-text-body prose-headings:text-brand-primary prose-a:text-brand-accent">
            <p className="font-body text-lg leading-relaxed mb-6">
              Welcome to {siteConfig.fullName}. These terms and conditions outline the rules and
              regulations for the use of our website and services.
            </p>

            <section className="mb-8 mt-12">
              <h2 className="text-2xl font-bold text-brand-primary mb-4">1. Acceptance of Terms</h2>
              <p className="font-body leading-relaxed mb-4">
                By accessing this website we assume you accept these terms and conditions in full.
                Do not continue to use {siteConfig.name}&apos;s website if you do not accept all of
                the terms and conditions stated on this page.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-brand-primary mb-4">2. Services Provided</h2>
              <p className="font-body leading-relaxed mb-4">
                {siteConfig.name} provides professional cleaning services including commercial and
                office cleaning, end-of-tenancy cleaning, deep cleaning, post-construction cleaning,
                and contract cleaning. The specific scope, duration, and fees for these services
                will be outlined in a separate Service Level Agreement (SLA) or contract between the
                client and {siteConfig.name}.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-brand-primary mb-4">
                3. License and Website Access
              </h2>
              <p className="font-body leading-relaxed mb-4">
                Unless otherwise stated, {siteConfig.name} and/or its licensors own the intellectual
                property rights for all material on the website. All intellectual property rights
                are reserved. You may view and/or print pages from {siteConfig.url} for your own
                personal use subject to restrictions set in these terms and conditions.
              </p>
              <ul className="list-disc pl-6 mt-4 space-y-2 font-body text-brand-text-body">
                <li>You must not republish material from this website.</li>
                <li>You must not sell, rent or sub-license material from this website.</li>
                <li>You must not reproduce, duplicate or copy material from this website.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-brand-primary mb-4">4. Client Obligations</h2>
              <p className="font-body leading-relaxed mb-4">
                When engaging our cleaning services, clients are expected to provide accurate
                information regarding site access, cleaning schedules, property condition, and
                special instructions. A safe working environment must be maintained for all deployed
                personnel.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-brand-primary mb-4">
                5. Limitation of Liability
              </h2>
              <p className="font-body leading-relaxed mb-4">
                In no event shall {siteConfig.name}, nor any of its officers, directors and
                employees, be held liable for anything arising out of or in any way connected with
                your use of this website. {siteConfig.name} shall not be held liable for any
                indirect, consequential or special liability arising out of or in any way related to
                your use of this website.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-brand-primary mb-4">6. Contact Information</h2>
              <p className="font-body leading-relaxed mb-4">
                If you have any queries regarding any of our terms, please contact us:
              </p>
              <ul className="list-disc pl-6 mt-4 space-y-2 font-body text-brand-text-body">
                <li>Email: {siteConfig.email}</li>
                <li>Phone: {siteConfig.phone}</li>
                <li>Address: {siteConfig.address}</li>
              </ul>
            </section>
          </div>
        </div>
      </Container>
    </div>
  );
}
