import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Plus } from 'lucide-react';
import { servicesData } from '../data/truscale-mock';

export const ServicesEpicslope = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = servicesData[activeIndex] || servicesData[0];

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="bg-white py-24 sm:py-32 lg:py-40" data-testid="services-section">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16 xl:px-24">
        <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="section-label mb-6">Services</div>
            <h2 className="max-w-4xl text-4xl font-extrabold leading-[1.02] tracking-tight text-[#0A0A0A] sm:text-5xl lg:text-6xl">
              Everything you need to scale. Nothing you don't.
            </h2>
          </motion.div>

          <motion.button
            type="button"
            onClick={scrollToContact}
            data-testid="services-cta-button"
            className="group inline-flex w-fit items-center rounded-full bg-[#0A0A0A] px-6 py-4 text-sm font-bold text-white transition-colors duration-300 hover:bg-[#3D5AFE]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            Build my growth plan
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </motion.button>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-[#E4E7EC]"
          >
            {servicesData.map((service, index) => {
              const isActive = activeIndex === index;
              return (
                <div key={service.id} className="border-b border-[#E4E7EC]">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    aria-expanded={isActive}
                    data-testid={`service-item-${service.id}`}
                    className="group flex w-full items-center gap-5 py-7 text-left sm:gap-8"
                  >
                    <span className={`text-sm font-black tracking-[0.2em] transition-colors ${isActive ? 'text-[#3D5AFE]' : 'text-[#98A2B3]'}`}>
                      0{index + 1}
                    </span>
                    <span className="flex-1">
                      <span className="block text-xs font-bold uppercase tracking-[0.22em] text-[#98A2B3]">{service.eyebrow}</span>
                      <span className={`mt-2 block text-2xl font-bold tracking-tight transition-colors sm:text-4xl ${isActive ? 'text-[#3D5AFE]' : 'text-[#0A0A0A]'}`}>
                        {service.title}
                      </span>
                    </span>
                    <motion.span
                      animate={{ rotate: isActive ? 45 : 0, backgroundColor: isActive ? '#AAFF00' : '#F2F4F7' }}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#0A0A0A] transition-colors"
                    >
                      <Plus className="h-5 w-5" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-6 pb-8 sm:pl-[4.5rem]">
                          <p className="max-w-2xl text-base leading-relaxed text-[#667085] sm:text-lg">
                            {service.summary}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {service.items.map((item) => (
                              <span key={item} className="rounded-full border border-[#D0D5DD] bg-white px-3 py-1.5 text-xs font-semibold text-[#4A5568]">
                                {item}
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center gap-3 text-sm font-bold text-[#0A0A0A]">
                            <span className="h-2 w-2 rounded-full bg-[#AAFF00]" />
                            {service.outcome}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block"
          >
            <div className="sticky top-28">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 20, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -16, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden rounded-[2.5rem] border border-[#E4E7EC] bg-white shadow-[0_35px_110px_rgba(10,10,10,0.12)]"
                  data-testid="service-preview-card"
                >
                  <img src={activeService.image} alt={`${activeService.title} preview`} className="h-[520px] w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/70 via-[#0A0A0A]/10 to-transparent" />
                  <div className="absolute left-6 top-6 rounded-full bg-[#AAFF00] px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-[#0A0A0A]">
                    {activeService.eyebrow}
                  </div>
                  <div className="absolute bottom-6 left-6 right-6 rounded-[1.75rem] bg-white/92 p-7 backdrop-blur-xl">
                    <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#667085]">Active service</div>
                    <div className="mt-3 text-3xl font-extrabold tracking-tight text-[#0A0A0A]">{activeService.title}</div>
                    <div className="mt-3 text-sm leading-relaxed text-[#667085]">{activeService.outcome}</div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
