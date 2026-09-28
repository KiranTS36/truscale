import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

export const ContactMinimal = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Track form submission event
      await axios.post(`${BACKEND_URL}/api/contact/analytics`, {
        event_type: 'form_submit',
        page: window.location.pathname,
        data: { form: 'contact', company: formData.company }
      });

      // Submit contact form
      const response = await axios.post(`${BACKEND_URL}/api/contact/submit`, formData);
      
      if (response.data.success) {
        toast.success('Message sent!', {
          description: response.data.message
        });
        setFormData({ name: '', email: '', company: '', message: '' });
      }
    } catch (error) {
      console.error('Form submission error:', error);
      toast.error('Failed to send message', {
        description: 'Please try again or email us directly.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-32" style={{backgroundColor: '#FFFFFF'}}>
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6" style={{
            color: '#1A1A1A',
            fontFamily: 'Poppins, sans-serif',
            lineHeight: '1.1'
          }}>
            Let's talk growth.
          </h2>
          <p className="text-xl" style={{color: '#666666'}}>
            Book a 30-minute call. No pitch. Just honest conversation.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <form onSubmit={handleSubmit} className="space-y-6 mb-16">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
                className="h-14 text-base rounded-xl"
                style={{
                  backgroundColor: '#FAFAFA',
                  borderColor: '#E5E5E5',
                  color: '#1A1A1A'
                }}
              />
              <Input
                type="email"
                placeholder="Your email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
                className="h-14 text-base rounded-xl"
                style={{
                  backgroundColor: '#FAFAFA',
                  borderColor: '#E5E5E5',
                  color: '#1A1A1A'
                }}
              />
            </div>

            <Input
              placeholder="Company name"
              value={formData.company}
              onChange={(e) => setFormData({...formData, company: e.target.value})}
              className="h-14 text-base rounded-xl"
              style={{
                backgroundColor: '#FAFAFA',
                borderColor: '#E5E5E5',
                color: '#1A1A1A'
              }}
            />

            <Textarea
              placeholder="Tell us about your growth challenges..."
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              required
              rows={6}
              className="text-base rounded-xl resize-none"
              style={{
                backgroundColor: '#FAFAFA',
                borderColor: '#E5E5E5',
                color: '#1A1A1A'
              }}
            />

            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="w-full md:w-auto text-white border-0 text-base px-8 py-6 rounded-full font-medium transition-all duration-300 hover:scale-105 group"
              style={{
                background: '#3D5AFE',
                boxShadow: '0 4px 20px rgba(61, 90, 254, 0.2)'
              }}
            >
              {isSubmitting ? 'Sending...' : 'Send message'}
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16" style={{borderTop: '1px solid #E5E5E5'}}>
            <div>
              <Mail className="w-6 h-6 mb-3" style={{color: '#3D5AFE'}} />
              <div className="text-sm" style={{color: '#999999'}}>Email</div>
              <a href="mailto:kiran@adrecipes.com" className="text-base font-medium" style={{color: '#1A1A1A'}}>
                kiran@adrecipes.com
              </a>
            </div>
            <div>
              <Phone className="w-6 h-6 mb-3" style={{color: '#3D5AFE'}} />
              <div className="text-sm" style={{color: '#999999'}}>Phone</div>
              <a href="tel:+919811456892" className="text-base font-medium" style={{color: '#1A1A1A'}}>
                +91 98114 56892
              </a>
            </div>
            <div>
              <MapPin className="w-6 h-6 mb-3" style={{color: '#3D5AFE'}} />
              <div className="text-sm" style={{color: '#999999'}}>Location</div>
              <div className="text-base font-medium" style={{color: '#1A1A1A'}}>
                Gurugram, Haryana
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export const FooterMinimal = () => {
  return (
    <footer className="py-16" style={{backgroundColor: '#FAFAFA', borderTop: '1px solid #E5E5E5'}}>
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          {/* Logo */}
          <div>
            <div className="text-2xl font-bold mb-2" style={{
              color: '#1A1A1A',
              fontFamily: 'Poppins, sans-serif'
            }}>
              TruScale
            </div>
            <div className="text-sm" style={{color: '#999999'}}>
              Growth that compounds.
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-8">
            <a href="#services" className="text-sm transition-colors" style={{color: '#666666'}}>
              Services
            </a>
            <a href="#team" className="text-sm transition-colors" style={{color: '#666666'}}>
              Team
            </a>
            <a href="#results" className="text-sm transition-colors" style={{color: '#666666'}}>
              Results
            </a>
            <a href="#contact" className="text-sm transition-colors" style={{color: '#666666'}}>
              Contact
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 text-center text-sm" style={{
          borderTop: '1px solid #E5E5E5',
          color: '#999999'
        }}>
          © {new Date().getFullYear()} TruScale. All rights reserved.
        </div>
      </div>
    </footer>
  );
};