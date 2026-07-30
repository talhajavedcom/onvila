'use client';

import { useState, useEffect } from 'react';
import { X, Send } from 'lucide-react';
import { siteConfig } from '@/config/config';
import { FORM_SERVICE_OPTIONS } from '@/constants';

export default function QuoteModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener('open-quote-modal', handleOpen);
    return () => window.removeEventListener('open-quote-modal', handleOpen);
  }, []);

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
          message: 'Message sent successfully! We will contact you soon.',
        });
        setTimeout(() => {
          setIsOpen(false);
          setSubmitStatus({ type: '', message: '' });
          e.target.reset();
        }, 3000);
      } else {
        setSubmitStatus({ type: 'error', message: 'Something went wrong. Please try again.' });
      }
    } catch (error) {
      setSubmitStatus({ type: 'error', message: 'Network error. Please try again later.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  const inputClasses =
    'w-full px-4 py-3 min-h-11 rounded-lg border border-white/15 bg-white/5 text-white placeholder-white/30 focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-brand-primary/60 focus:border-brand-primary transition-colors text-base';

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-6">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={() => setIsOpen(false)}
      />

      {/* Modal */}
      <div className="relative w-full sm:max-w-2xl bg-brand-bg-dark rounded-t-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92dvh] sm:max-h-[90vh] border border-brand-accent/20">
        <div className="h-1 bg-brand-accent w-full rounded-t-2xl shrink-0" aria-hidden="true" />

        <div className="flex items-start justify-between gap-3 p-4 sm:p-6 border-b border-white/10 shrink-0">
          <div className="min-w-0 pr-2">
            <h2 className="text-lg sm:text-xl md:text-2xl font-display font-bold text-white">
              Get a Quote
            </h2>
            <p className="text-white/60 text-xs sm:text-sm mt-1">
              Describe your cleaning requirement and we&apos;ll respond within 24 hours.
            </p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="shrink-0 min-w-11 min-h-11 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors focus:outline-none"
            aria-label="Close"
          >
            <X size={22} />
          </button>
        </div>

        <div className="p-4 sm:p-6 md:p-8 overflow-y-auto overscroll-contain">
          {submitStatus.message && (
            <div
              className={`p-4 rounded-xl mb-6 font-body ${submitStatus.type === 'success' ? 'bg-green-500/10 text-green-300 border border-green-500/30' : 'bg-red-500/10 text-red-300 border border-red-500/30'}`}
            >
              {submitStatus.message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="modal-name"
                  className="block text-sm font-medium text-white/75 mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  type="text"
                  id="modal-name"
                  name="name"
                  required
                  className={inputClasses}
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label
                  htmlFor="modal-company"
                  className="block text-sm font-medium text-white/75 mb-1.5"
                >
                  Company Name *
                </label>
                <input
                  type="text"
                  id="modal-company"
                  name="company"
                  required
                  className={inputClasses}
                  placeholder="Your Company Ltd"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="modal-email"
                  className="block text-sm font-medium text-white/75 mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  type="email"
                  id="modal-email"
                  name="email"
                  required
                  className={inputClasses}
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label
                  htmlFor="modal-phone"
                  className="block text-sm font-medium text-white/75 mb-1.5"
                >
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="modal-phone"
                  name="phone"
                  required
                  className={inputClasses}
                  placeholder="07400 000000"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="modal-service"
                className="block text-sm font-medium text-white/75 mb-1.5"
              >
                Service Required *
              </label>
              <select
                id="modal-service"
                name="service"
                required
                defaultValue=""
                className={`${inputClasses} appearance-none [&>option]:bg-brand-bg-dark [&>option]:text-white`}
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
            </div>

            <div>
              <label
                htmlFor="modal-message"
                className="block text-sm font-medium text-white/75 mb-1.5"
              >
                Message / Requirements
              </label>
              <textarea
                id="modal-message"
                name="message"
                rows="3"
                className={`${inputClasses} resize-none`}
                placeholder="Tell us about your needs..."
              ></textarea>
            </div>

            <div className="flex items-start gap-2 pt-2">
              <input
                type="checkbox"
                id="modal-terms"
                name="terms"
                required
                className="mt-1 w-5 h-5 shrink-0 rounded border-white/30 accent-brand-primary"
              />
              <label htmlFor="modal-terms" className="text-sm text-white/60 leading-relaxed">
                I agree to the{' '}
                <a
                  href="/terms-and-conditions"
                  className="text-brand-accent hover:underline font-semibold"
                  onClick={() => setIsOpen(false)}
                >
                  Terms &amp; Conditions
                </a>{' '}
                and consent to having my data collected to respond to my inquiry as per the{' '}
                <a
                  href="/privacy-policy"
                  className="text-brand-accent hover:underline font-semibold"
                  onClick={() => setIsOpen(false)}
                >
                  Privacy Policy
                </a>
                .
              </label>
            </div>

            <div className="pt-4 border-t border-white/10">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 min-h-11 rounded-xl bg-brand-accent text-white font-bold hover:bg-brand-secondary transition-colors disabled:opacity-70 disabled:cursor-not-allowed shadow-md text-base cursor-pointer"
              >
                {isSubmitting ? 'Sending...' : 'Send Request'}
                {!isSubmitting && <Send size={18} />}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
