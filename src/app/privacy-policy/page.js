import Container from '@/shared/Container';
import { Shield } from 'lucide-react';
import { siteConfig } from '@/config/config';
import { pageMetadata } from '@/utils/seo';

export const metadata = pageMetadata({
  title: 'Privacy Policy',
  description:
    'Privacy policy for Onvila Ltd — how we collect, use, store, and protect your personal data when you use our website or contact us in Ilford.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <div className="pt-24 pb-20 bg-brand-bg text-brand-text">
      <Container>
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-brand-primary mb-6">
              <Shield size={32} className="text-brand-accent" />
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-extrabold text-brand-primary mb-6">
              Privacy Policy
            </h1>
            <p className="font-body text-brand-text-muted text-lg">
              Last updated:{' '}
              {new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}
            </p>
          </div>

          <div className="prose prose-lg max-w-none text-brand-text-body prose-headings:text-brand-primary prose-a:text-brand-accent">
            <p className="font-body text-lg leading-relaxed mb-6">
              At {siteConfig.fullName}, accessible from {siteConfig.url}, one of our main priorities
              is the privacy of our visitors and clients. This Privacy Policy document contains
              types of information that is collected and recorded by {siteConfig.name} and how we
              use it.
            </p>

            <section className="mb-8 mt-12">
              <h2 className="text-2xl font-bold text-brand-primary mb-4">
                1. Information We Collect
              </h2>
              <p className="font-body leading-relaxed mb-4">
                The personal information that you are asked to provide, and the reasons why you are
                asked to provide it, will be made clear to you at the point we ask you to provide
                your personal information.
              </p>
              <p className="font-body leading-relaxed mb-4">
                If you contact us directly (e.g., through our website forms), we may receive
                additional information about you such as your name, email address, phone number,
                company name, the contents of the message and/or attachments you may send us, and
                any other information you may choose to provide.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-brand-primary mb-4">
                2. How We Use Your Information
              </h2>
              <p className="font-body leading-relaxed mb-4">
                We use the information we collect in various ways, including to:
              </p>
              <ul className="list-disc pl-6 mt-4 space-y-2 font-body text-brand-text-body">
                <li>Provide, operate, and maintain our website and services.</li>
                <li>Improve, personalize, and expand our website and services.</li>
                <li>Understand and analyze how you use our website.</li>
                <li>Develop new products, services, features, and functionality.</li>
                <li>
                  Communicate with you, either directly or through one of our partners, including
                  for customer service, to provide you with updates and other information relating
                  to the website.
                </li>
                <li>Find and prevent fraud.</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-brand-primary mb-4">3. Log Files</h2>
              <p className="font-body leading-relaxed mb-4">
                {siteConfig.name} follows a standard procedure of using log files. These files log
                visitors when they visit websites. The information collected by log files include
                internet protocol (IP) addresses, browser type, Internet Service Provider (ISP),
                date and time stamp, referring/exit pages, and possibly the number of clicks. These
                are not linked to any information that is personally identifiable.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-brand-primary mb-4">
                4. GDPR Data Protection Rights
              </h2>
              <p className="font-body leading-relaxed mb-4">
                We would like to make sure you are fully aware of all of your data protection
                rights. Every user is entitled to the following:
              </p>
              <ul className="list-disc pl-6 mt-4 space-y-2 font-body text-brand-text-body">
                <li>
                  <strong>The right to access</strong> – You have the right to request copies of
                  your personal data.
                </li>
                <li>
                  <strong>The right to rectification</strong> – You have the right to request that
                  we correct any information you believe is inaccurate.
                </li>
                <li>
                  <strong>The right to erasure</strong> – You have the right to request that we
                  erase your personal data, under certain conditions.
                </li>
                <li>
                  <strong>The right to restrict processing</strong> – You have the right to request
                  that we restrict the processing of your personal data, under certain conditions.
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-brand-primary mb-4">5. Contact Information</h2>
              <p className="font-body leading-relaxed mb-4">
                If you have any questions or suggestions about our Privacy Policy, do not hesitate
                to contact us:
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
