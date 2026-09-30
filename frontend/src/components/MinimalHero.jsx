import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { heroData, statsData } from '../data/truscale-mock';

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 34 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

export const MinimalHero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-white" data-testid="hero-section">
      <div className="absolute inset-0 subtle-grid opacity-60" />
      <div className="absolute inset-0 noise-bg pointer-events-none" />
      <div className="absolute top-24 right-0 h-72 w-72 rounded-sm bg-[#ECEFFE] blur-3xl opacity-80" />
      <div className="absolute bottom-24 left-[-6rem] h-80 w-80 rounded-sm bg-[#AAFF00] blur-3xl opacity-20" />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl items-center px-6 pb-20 pt-32 sm:px-10 lg:px-16 xl:px-24">
        <div className="grid w-full items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <motion.div variants={container} initial="hidden" animate="show" className="max-w-4xl">
            <motion.div variants={item} className="section-label mb-8" data-testid="hero-badge">
              {heroData.badge}
            </motion.div>

            <motion.h1
              variants={item}
              className="max-w-5xl text-5xl font-black leading-[0.96] tracking-tight text-[#0A0A0A] sm:text-6xl md:text-7xl lg:text-7xl 2xl:text-8xl"
            >
              Not an agency. <span className="lime-highlight">Your growth team.</span>
            </motion.h1>

            <motion.p variants={item} className="mt-8 max-w-2xl text-xl font-medium leading-relaxed text-[#4A5568] sm:text-2xl">
              {heroData.subtitle}
            </motion.p>

            <motion.p variants={item} className="mt-4 max-w-xl text-base leading-relaxed text-[#667085] sm:text-lg">
              {heroData.description}
            </motion.p>

            <motion.div variants={item} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <motion.button
                type="button"
                onClick={() => scrollToSection('contact')}
                data-testid="hero-cta-button"
                className="group inline-flex items-center justify-center rounded-sm bg-[#3D5AFE] px-7 py-4 text-base font-semibold text-white shadow-[0_18px_45px_rgba(61,90,254,0.24)] transition-transform duration-300 hover:-translate-y-1 hover:bg-[#2A46E2]"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {heroData.cta}
                <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.button>

              <button
                type="button"
                onClick={() => scrollToSection('services')}
                data-testid="hero-secondary-cta"
                className="group inline-flex items-center justify-center rounded-sm border border-[#D0D5DD] bg-white/80 px-7 py-4 text-base font-semibold text-[#0A0A0A] backdrop-blur transition-colors duration-300 hover:border-[#3D5AFE] hover:text-[#3D5AFE]"
              >
                {heroData.secondaryCta}
                <ArrowUpRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </button>
            </motion.div>

            <motion.div variants={item} className="mt-14 grid max-w-2xl grid-cols-2 gap-8 border-t border-[#E4E7EC] pt-8 sm:grid-cols-4">
              {statsData.map((stat) => (
                <div key={stat.label} data-testid={`hero-stat-${stat.label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>
                  <div className="text-3xl font-extrabold tracking-tight text-[#0A0A0A] sm:text-4xl">{stat.value}</div>
                  <div className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8C98A4]">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
            data-testid="hero-visual-card"
          >
            <div className="absolute -left-8 top-10 z-20 rounded-sm bg-[#AAFF00] px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#0A0A0A] shadow-[0_16px_40px_rgba(170,255,0,0.28)]">
              Compounding
            </div>
            <div className="relative overflow-hidden rounded-[2.5rem] border border-[#E4E7EC] bg-white shadow-[0_40px_120px_rgba(10,10,10,0.12)]">
              <img src={heroData.image} alt="TruScale growth team workspace" className="h-[560px] w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/55 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-[1.5rem] border border-white/40 bg-white/88 p-6 backdrop-blur-xl">
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#667085]">Operating rhythm</div>
                <div className="mt-3 flex items-end justify-between gap-4">
                  <div>
                    <div className="text-3xl font-extrabold text-[#0A0A0A]">Weekly output</div>
                    <div className="mt-1 text-sm text-[#667085]">Strategy, creative, media, analytics.</div>
                  </div>
                  <div className="rounded-sm bg-[#3D5AFE] p-3 text-white">
                    <ArrowUpRight className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToSection('problem')}
        data-testid="hero-scroll-cue"
        className="absolute bottom-8 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-3 rounded-sm border border-[#E4E7EC] bg-white/85 px-4 py-3 text-xs font-bold uppercase tracking-[0.18em] text-[#667085] backdrop-blur transition-colors hover:border-[#3D5AFE] hover:text-[#3D5AFE] md:inline-flex"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        Scroll
        <ArrowDown className="h-4 w-4" />
      </motion.button>
    </section>
  );
};
