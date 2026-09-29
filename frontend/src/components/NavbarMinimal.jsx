import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';

export const NavbarMinimal = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { label: 'Services', id: 'services' },
    { label: 'Team', id: 'team' },
    { label: 'Results', id: 'results' },
    { label: 'Contact', id: 'contact' }
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 right-0 top-0 z-50 transition-all duration-300"
      style={{
        backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.9)' : 'rgba(255, 255, 255, 0.72)',
        backdropFilter: 'blur(14px)',
        borderBottom: isScrolled ? '1px solid #E4E7EC' : '1px solid transparent'
      }}
      data-testid="main-navbar"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16 xl:px-24">
        <div className="flex h-20 items-center justify-between">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-2xl font-extrabold tracking-tight text-[#0A0A0A] transition-colors hover:text-[#3D5AFE]"
            data-testid="nav-logo-button"
          >
            <img src="/brand/truscale-logo.png" alt="TruScale" className="h-8 w-auto" />
          </button>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className="group relative text-sm font-semibold text-[#667085] transition-colors duration-300 hover:text-[#0A0A0A]"
                data-testid={`nav-link-${link.id}`}
              >
                {link.label}
                <span className="absolute -bottom-2 left-0 h-0.5 w-0 rounded-full bg-[#AAFF00] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          <div className="hidden md:block">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="rounded-full bg-[#3D5AFE] px-5 py-3 text-sm font-bold text-white shadow-[0_12px_30px_rgba(61,90,254,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2A46E2]"
              data-testid="nav-cta-button"
            >
              Book a call
            </button>
          </div>

          <button
            type="button"
            className="text-[#0A0A0A] transition-colors md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="mobile-menu-button"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="border-t border-[#E4E7EC] bg-white/95 backdrop-blur-xl md:hidden"
          data-testid="mobile-menu"
        >
          <div className="space-y-4 px-6 py-6">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className="block w-full py-2 text-left text-base font-semibold text-[#667085] transition-colors hover:text-[#0A0A0A]"
                data-testid={`mobile-nav-link-${link.id}`}
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="w-full rounded-full bg-[#3D5AFE] px-5 py-3 text-sm font-bold text-white"
              data-testid="mobile-nav-cta-button"
            >
              Book a call
            </button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};
