import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';
import { trackEvent } from '../lib/analytics';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const initialFormState = {
  name: '',
  email: '',
  company: '',
  message: ''
};

export const ContactMinimal = () => {
  const [formData, setFormData] = useState(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateField = (field, value) => {
    setFormData((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await axios.post(`${BACKEND_URL}/api/contact/submit`, formData);

      if (response.data.success) {
        toast.success('Message sent!', {
          description: response.data.message
        });
        trackEvent('form_submit_success', { form: 'contact', company: formData.company || 'unknown' });
        setFormData(initialFormState);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      trackEvent('form_submit_error', { form: 'contact' });
      toast.error('Failed to send message', {
        description: 'Please try again or email us directly.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-white py-24 sm:py-32 lg:py-40" data-testid="contact-section">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-16 xl:px-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:sticky lg:top-32 lg:self-start"
        >
          <div className="section-label mb-6">Contact</div>
          <h2 className="text-4xl font-extrabold leading-[1.02] tracking-tight text-[#0A0A0A] sm:text-5xl lg:text-6xl">
            Let's talk growth.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#667085]">
            Book a 30-minute call. No pitch. Just an honest conversation about where growth is leaking.
          </p>

          <div className="mt-12 space-y-6">
            <a href="mailto:kiran@adrecipes.com" data-testid="contact-email-link" className="group flex items-center gap-4 text-[#0A0A0A]">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ECEFFE] text-[#3D5AFE] transition-colors group-hover:bg-[#AAFF00] group-hover:text-[#0A0A0A]">
                <Mail className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-[0.18em] text-[#98A2B3]">Email</span>
                <span className="mt-1 block font-semibold">kiran@adrecipes.com</span>
              </span>
            </a>

            <a href="tel:+919811456892" data-testid="contact-phone-link" className="group flex items-center gap-4 text-[#0A0A0A]">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ECEFFE] text-[#3D5AFE] transition-colors group-hover:bg-[#AAFF00] group-hover:text-[#0A0A0A]">
                <Phone className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-[0.18em] text-[#98A2B3]">Phone</span>
                <span className="mt-1 block font-semibold">+91 98114 56892</span>
              </span>
            </a>

            <div className="flex items-center gap-4 text-[#0A0A0A]">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#ECEFFE] text-[#3D5AFE]">
                <MapPin className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs font-bold uppercase tracking-[0.18em] text-[#98A2B3]">Location</span>
                <span className="mt-1 block font-semibold">Gurugram, Haryana</span>
              </span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="premium-card p-6 sm:p-10"
        >
          <form onSubmit={handleSubmit} className="space-y-5" data-testid="contact-form">
            <div className="grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-[#0A0A0A]">Name</span>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(event) => updateField('name', event.target.value)}
                  required
                  placeholder="Your name"
                  data-testid="contact-name-input"
                  className="h-14 w-full rounded-2xl border border-[#D0D5DD] bg-[#F8F9FA] px-5 text-base text-[#0A0A0A] outline-none transition-colors placeholder:text-[#98A2B3] focus:border-[#3D5AFE] focus:bg-white"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-[#0A0A0A]">Email</span>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  required
                  placeholder="you@company.com"
                  data-testid="contact-email-input"
                  className="h-14 w-full rounded-2xl border border-[#D0D5DD] bg-[#F8F9FA] px-5 text-base text-[#0A0A0A] outline-none transition-colors placeholder:text-[#98A2B3] focus:border-[#3D5AFE] focus:bg-white"
                />
              </label>
            </div>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#0A0A0A]">Company</span>
              <input
                type="text"
                value={formData.company}
                onChange={(event) => updateField('company', event.target.value)}
                placeholder="Company name"
                data-testid="contact-company-input"
                className="h-14 w-full rounded-2xl border border-[#D0D5DD] bg-[#F8F9FA] px-5 text-base text-[#0A0A0A] outline-none transition-colors placeholder:text-[#98A2B3] focus:border-[#3D5AFE] focus:bg-white"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-[#0A0A0A]">Growth challenge</span>
              <textarea
                value={formData.message}
                onChange={(event) => updateField('message', event.target.value)}
                required
                rows={7}
                placeholder="Tell us what's blocking your next stage of growth..."
                data-testid="contact-message-input"
                className="w-full resize-none rounded-2xl border border-[#D0D5DD] bg-[#F8F9FA] px-5 py-4 text-base text-[#0A0A0A] outline-none transition-colors placeholder:text-[#98A2B3] focus:border-[#3D5AFE] focus:bg-white"
              />
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              data-testid="contact-form-submit-button"
              className="group inline-flex w-full items-center justify-center rounded-full bg-[#3D5AFE] px-8 py-4 text-base font-bold text-white shadow-[0_18px_45px_rgba(61,90,254,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2A46E2] disabled:cursor-not-allowed disabled:opacity-60 md:w-auto"
            >
              {isSubmitting ? 'Sending...' : 'Send message'}
              <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export const FooterMinimal = () => {
  return (
    <footer className="border-t border-[#E4E7EC] bg-[#F8F9FA] py-14" data-testid="footer">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16 xl:px-24">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="text-3xl font-extrabold tracking-tight text-[#0A0A0A]">TruScale</div>
            <div className="mt-2 text-sm text-[#667085]">Growth that compounds.</div>
          </div>

          <nav className="flex flex-wrap gap-6" aria-label="Footer navigation">
            <a href="#services" data-testid="footer-link-services" className="text-sm font-semibold text-[#667085] transition-colors hover:text-[#3D5AFE]">
              Services
            </a>
            <a href="#team" data-testid="footer-link-team" className="text-sm font-semibold text-[#667085] transition-colors hover:text-[#3D5AFE]">
              Team
            </a>
            <a href="#results" data-testid="footer-link-results" className="text-sm font-semibold text-[#667085] transition-colors hover:text-[#3D5AFE]">
              Results
            </a>
            <a href="#contact" data-testid="footer-link-contact" className="text-sm font-semibold text-[#667085] transition-colors hover:text-[#3D5AFE]">
              Contact
            </a>
          </nav>
        </div>

        <div className="mt-12 border-t border-[#E4E7EC] pt-8 text-sm text-[#98A2B3]">
          © {new Date().getFullYear()} TruScale. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
