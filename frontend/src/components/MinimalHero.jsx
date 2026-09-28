import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';
import { heroData, statsData } from '../data/truscale-mock';

export const MinimalHero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center" style={{backgroundColor: '#FFFFFF', paddingTop: '80px'}}>
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }}></div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12 py-20 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block mb-8"
        >
          <div className="px-4 py-2 rounded-full text-sm font-medium" style={{
            border: '1px solid #E5E5E5',
            color: '#666666'
          }}>
            {heroData.badge}
          </div>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-6xl md:text-8xl lg:text-9xl font-bold mb-8"
          style={{
            color: '#1A1A1A',
            fontFamily: 'Poppins, sans-serif',
            lineHeight: '1.1',
            letterSpacing: '-0.02em'
          }}
        >
          {heroData.title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-2xl md:text-3xl mb-4"
          style={{color: '#666666', fontWeight: 500}}
        >
          {heroData.subtitle}
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-xl md:text-2xl mb-12"
          style={{color: '#999999'}}
        >
          {heroData.description}
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20"
        >
          <Button
            onClick={scrollToContact}
            size="lg"
            className="group text-white border-0 text-base px-8 py-6 rounded-full font-medium transition-all duration-300 hover:scale-105"
            style={{
              background: '#3D5AFE',
              boxShadow: '0 4px 20px rgba(61, 90, 254, 0.2)'
            }}
          >
            {heroData.cta}
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 md:grid-cols-4 gap-12 pt-16"
          style={{borderTop: '1px solid #E5E5E5'}}
        >
          {statsData.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2" style={{
                color: '#1A1A1A',
                fontFamily: 'Poppins, sans-serif'
              }}>
                {stat.value}
              </div>
              <div className="text-sm" style={{color: '#999999'}}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};