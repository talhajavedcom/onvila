'use client';

import { useState } from 'react';
import { Mail, /* Phone, */ MapPin, Send, Clock } from 'lucide-react';
import Container from '@/shared/Container';
import PageHero from '@/components/shared/PageHero';
import { siteConfig } from '@/config/config';
import { CONTACT_INFO, FORM_SERVICE_OPTIONS } from '@/constants';

export default function ContactContent() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: '', message: '' });

    try {
      const formData = new FormData(e.target);
      formData.append('access_key', siteConfig.web3forms.accessKey);

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        setSubmitStatus({
          type: 'success',
          message: 'Message sent successfully! We will get back to you soon.',
        });
        e.target.reset();
      } else {
        setSubmitStatus({ type: 'error', message: 'Something went wrong. Please try again.' });
      }
    } catch (error) {
      setSubmitStatus({ type: 'error', message: 'Network error. Please try again later.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pb-16 md:pb-24 bg-brand-bg-alt text-brand-text">
      <PageHero
        eyebrow="Contact"
        title="Contact Us"
        description="Get in touch with our Ilford team. Whether you need security, K9 support, commercial cleaning, end-of-tenancy, deep cleaning, or post-construction services, we respond within 24 hours."
        image="/images/hero.jpg"
      />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 max-w-7xl mx-auto mt-12 md:mt-20">
          {/* Contact Details (Left Column) */}
          <div className="lg:col-span-5 space-y-6 md:space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="bg-brand-bg p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border border-brand-primary/10 shadow-[0_10px_30px_rgba(0,0,0,0.02)]">
                <h2 className="text-2xl font-display font-bold text-brand-text mb-6">
                  Contact Information
                </h2>

                <div className="space-y-6">
                  {/* Phone info temporarily hidden — restore later
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-brand-primary/5 flex items-center justify-center shrink-0 border border-brand-primary/10">
                      <Phone className="text-brand-primary" size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-brand-text-muted font-bold uppercase tracking-wider mb-1">
                        Call Us
                      </p>
                      <a
                        href={`tel:${CONTACT_INFO.phone}`}
                        className="text-lg text-brand-text font-extrabold hover:text-brand-primary transition-colors"
                      >
                        {CONTACT_INFO.phone}
                      </a>
                    </div>
                  </div>
                  */}

                  {/* Email */}
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-brand-primary/5 flex items-center justify-center shrink-0 border border-brand-primary/10">
                      <Mail className="text-brand-primary" size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-brand-text-muted font-bold uppercase tracking-wider mb-1">
                        Email Us
                      </p>
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="text-lg text-brand-text font-extrabold hover:text-brand-primary transition-colors break-all"
                      >
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </div>

                  {/* Head Office Address */}
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-brand-primary/5 flex items-center justify-center shrink-0 border border-brand-primary/10">
                      <MapPin className="text-brand-primary" size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-brand-text-muted font-bold uppercase tracking-wider mb-1">
                        Head Office
                      </p>
                      <p className="text-brand-text font-bold leading-relaxed">
                        {CONTACT_INFO.address}
                      </p>
                    </div>
                  </div>

                  {/* Business Hours */}
                  <div className="flex gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-brand-primary/5 flex items-center justify-center shrink-0 border border-brand-primary/10">
                      <Clock className="text-brand-primary" size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-brand-text-muted font-bold uppercase tracking-wider mb-1">
                        Business Hours
                      </p>
                      <p className="text-brand-text font-bold leading-relaxed">Mon–Sat: 7am–7pm</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Response promise banner */}
              <div className="relative overflow-hidden bg-brand-bg-dark p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl text-white border border-brand-accent/25 shadow-lg">
                <div
                  className="absolute -top-12 -right-12 w-40 h-40 rounded-full pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle, rgba(58,125,68,0.45) 0%, transparent 70%)',
                  }}
                  aria-hidden="true"
                />
                <div className="relative z-10">
                  <h3 className="text-lg font-display font-bold mb-3 text-brand-accent">
                    24-Hour Response
                  </h3>
                  <p className="text-white/75 mb-5 font-body text-sm leading-relaxed">
                    Every security or cleaning enquiry receives a tailored response from our Ilford
                    team within one working day.
                  </p>
                  {/* Call CTA temporarily hidden — restore later
                  <a
                    href={`tel:${CONTACT_INFO.phone}`}
                    className="inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-brand-accent text-white font-bold hover:bg-brand-secondary transition-all duration-300 shadow-md text-sm cursor-pointer"
                  >
                    Call {CONTACT_INFO.phone}
                  </a>
                  */}
                </div>
              </div>
            </div>

            {/* Google Map Card */}
            <div className="bg-brand-bg p-4 rounded-3xl border border-brand-primary/10 shadow-[0_10px_30px_rgba(0,0,0,0.02)] overflow-hidden">
              <iframe
                src="https://www.google.com/maps?q=25a%20Goodmayes%20Road%2C%20Ilford%20IG3%209FH%2C%20UK&output=embed"
                width="100%"
                height="280"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-2xl shadow-inner w-full"
                title="Onvila Ltd Location Map"
              ></iframe>
            </div>
          </div>

          {/* Request a Quote (Right Column) */}
          <div className="lg:col-span-7">
            <div className="bg-brand-bg p-5 sm:p-6 md:p-10 lg:p-12 rounded-2xl sm:rounded-3xl shadow-[0_15px_50px_rgba(0,0,0,0.03)] border border-brand-primary/10">
              <h2 className="text-2xl md:text-3xl font-display font-extrabold text-brand-text mb-2">
                Request a Quote
              </h2>
              <p className="text-brand-text-body font-body text-sm mb-8 leading-relaxed">
                Provide details about your security or cleaning requirements, and our team will get
                back to you with a tailored proposal and pricing.
              </p>

              {submitStatus.message && (
                <div
                  className={`p-4 rounded-xl mb-8 font-body text-sm ${submitStatus.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}
                >
                  {submitStatus.message}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-bold text-brand-text uppercase tracking-wider mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 sm:px-5 py-3 min-h-11 rounded-xl border border-brand-primary/20 bg-brand-bg-alt focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary transition-all duration-300 font-medium text-brand-text text-base"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="company"
                      className="block text-xs font-bold text-brand-text uppercase tracking-wider mb-2"
                    >
                      Company Name *
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      required
                      className="w-full px-4 sm:px-5 py-3 min-h-11 rounded-xl border border-brand-primary/20 bg-brand-bg-alt focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary transition-all duration-300 font-medium text-brand-text text-base"
                      placeholder="Your Company Ltd"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-bold text-brand-text uppercase tracking-wider mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 sm:px-5 py-3 min-h-11 rounded-xl border border-brand-primary/20 bg-brand-bg-alt focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary transition-all duration-300 font-medium text-brand-text text-base"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-bold text-brand-text uppercase tracking-wider mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      className="w-full px-4 sm:px-5 py-3 min-h-11 rounded-xl border border-brand-primary/20 bg-brand-bg-alt focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary transition-all duration-300 font-medium text-brand-text text-base"
                      placeholder="07400 000000"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="service"
                    className="block text-xs font-bold text-brand-text uppercase tracking-wider mb-2"
                  >
                    Service Required *
                  </label>
                  <div className="relative">
                    <select
                      id="service"
                      name="service"
                      required
                      defaultValue=""
                      className="w-full px-5 py-3.5 rounded-xl border border-brand-primary/20 bg-brand-bg-alt focus:bg-white focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/30 outline-none transition-all duration-300 text-brand-text font-bold appearance-none cursor-pointer"
                    >
                      <option value="" disabled>
                        Select a service...
                      </option>
                      {FORM_SERVICE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-brand-primary">
                      <svg
                        className="fill-current h-4 w-4"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-bold text-brand-text uppercase tracking-wider mb-2"
                  >
                    Message / Requirements
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    className="w-full px-5 py-3.5 rounded-xl border border-brand-primary/20 bg-brand-bg-alt focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-primary/30 focus:border-brand-primary transition-all duration-300 resize-none font-medium text-brand-text"
                    placeholder="Tell us about your needs..."
                  ></textarea>
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="terms"
                    name="terms"
                    required
                    className="mt-1 w-5 h-5 rounded border-gray-300 text-brand-primary focus:ring-brand-primary"
                  />
                  <label
                    htmlFor="terms"
                    className="text-sm text-brand-text-body leading-relaxed select-none"
                  >
                    I agree to the{' '}
                    <a
                      href="/terms-and-conditions"
                      className="text-brand-primary hover:text-brand-secondary font-bold hover:underline"
                    >
                      Terms &amp; Conditions
                    </a>{' '}
                    and consent to having my data collected to respond to my inquiry as per the{' '}
                    <a
                      href="/privacy-policy"
                      className="text-brand-primary hover:text-brand-secondary font-bold hover:underline"
                    >
                      Privacy Policy
                    </a>
                    .
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 sm:px-8 py-3 min-h-11 rounded-lg bg-brand-accent text-white font-extrabold hover:bg-brand-secondary transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed shadow-md text-base cursor-pointer group"
                >
                  {isSubmitting ? 'Sending Message...' : 'Send Message'}
                  {!isSubmitting && (
                    <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
