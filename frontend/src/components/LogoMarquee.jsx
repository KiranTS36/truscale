import React from 'react';
import { motion } from 'framer-motion';
import { clientLogos } from '../data/mock';

export const LogoMarquee = () => {
  // Duplicate logos for seamless loop
  const logos = [...clientLogos, ...clientLogos];

  return (
    <section className="py-20 overflow-hidden" style={{backgroundColor: '#FFFFFF', borderTop: '1px solid #E5E5E5', borderBottom: '1px solid #E5E5E5'}}>
      <div className="mb-12 text-center">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm font-semibold tracking-wider uppercase"
          style={{color: '#999999'}}
        >
          Trusted by ambitious brands
        </motion.p>
      </div>

      <div className="relative">
        <div className="flex">
          <motion.div
            className="flex gap-16 items-center"
            animate={{
              x: [0, -50 * clientLogos.length * 16], // approximate calculation
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 30,
                ease: "linear",
              },
            }}
          >
            {logos.map((logo, index) => (
              <div
                key={index}
                className="flex-shrink-0 grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-300"
              >
                <img
                  src={logo.image}
                  alt={logo.name}
                  className="h-10 w-auto object-contain"
                />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Gradient overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent pointer-events-none" />
      </div>
    </section>
  );
};