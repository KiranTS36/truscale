import React from 'react';
import { Linkedin, Twitter, Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';
import { contactData } from '../data/mock';

export const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden" style={{backgroundColor: '#FFFFFF', borderTop: '1px solid #E5E5E5'}}>
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, rgba(0, 212, 255, 0.3) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div>
              <h3 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-lime-400 bg-clip-text text-transparent mb-3">
                TruScale
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Transforming brands through data-driven marketing strategies that deliver real, measurable results.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex gap-3">
              <button className="w-10 h-10 bg-white hover:bg-cyan-500 border border-gray-200 hover:border-cyan-400 rounded-lg flex items-center justify-center transition-all duration-300 group">
                <Linkedin className="w-5 h-5 text-gray-600 group-hover:text-black transition-colors" />
              </button>
              <button className="w-10 h-10 bg-white hover:bg-cyan-500 border border-gray-200 hover:border-cyan-400 rounded-lg flex items-center justify-center transition-all duration-300 group">
                <Twitter className="w-5 h-5 text-gray-600 group-hover:text-black transition-colors" />
              </button>
              <button className="w-10 h-10 bg-white hover:bg-lime-500 border border-gray-200 hover:border-lime-400 rounded-lg flex items-center justify-center transition-all duration-300 group">
                <Instagram className="w-5 h-5 text-gray-600 group-hover:text-black transition-colors" />
              </button>
              <button className="w-10 h-10 bg-white hover:bg-lime-500 border border-gray-200 hover:border-lime-400 rounded-lg flex items-center justify-center transition-all duration-300 group">
                <Facebook className="w-5 h-5 text-gray-600 group-hover:text-black transition-colors" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Services', 'Team', 'Portfolio', 'Contact'].map((link) => (
                <li key={link}>
                  <button
                    onClick={() => scrollToSection(link.toLowerCase())}
                    className="text-gray-600 hover:text-cyan-400 transition-colors duration-300 text-sm group"
                  >
                    <span className="relative">
                      {link}
                      <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-lg">Services</h4>
            <ul className="space-y-3">
              {['Digital Marketing', 'Brand Strategy', 'Data Analytics', 'Creative Design', 'Social Media', 'Content Creation'].map((service) => (
                <li key={service}>
                  <button className="text-gray-600 hover:text-lime-400 transition-colors duration-300 text-sm group">
                    <span className="relative">
                      {service}
                      <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-lime-400 group-hover:w-full transition-all duration-300"></span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-lg">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <Mail className="w-5 h-5 text-cyan-400 mt-0.5 group-hover:scale-110 transition-transform" />
                <a href={`mailto:${contactData.email}`} className="text-gray-600 hover:text-cyan-400 transition-colors text-sm">
                  {contactData.email}
                </a>
              </li>
              <li className="flex items-start gap-3 group">
                <Phone className="w-5 h-5 text-lime-400 mt-0.5 group-hover:scale-110 transition-transform" />
                <a href={`tel:${contactData.phone}`} className="text-gray-600 hover:text-lime-400 transition-colors text-sm">
                  {contactData.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 group">
                <MapPin className="w-5 h-5 text-cyan-400 mt-0.5 group-hover:scale-110 transition-transform" />
                <p className="text-gray-600 text-sm leading-relaxed">
                  {contactData.address}
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {currentYear} TruScale. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <button className="text-gray-500 hover:text-cyan-400 transition-colors duration-300">
                Privacy Policy
              </button>
              <button className="text-gray-500 hover:text-cyan-400 transition-colors duration-300">
                Terms of Service
              </button>
              <button className="text-gray-500 hover:text-cyan-400 transition-colors duration-300">
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Line - TruScale Brand Colors */}
      <div className="h-1 bg-gradient-to-r from-[#3D5AFE] via-[#AAFF00] to-[#3D5AFE]"></div>
    </footer>
  );
};
