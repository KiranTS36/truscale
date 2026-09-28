import React from 'react';
import { motion } from 'framer-motion';

const clientLogos = [
  { name: 'Zavya', src: '/logos/Zavya-Logo.png' },
  { name: 'Propelld', src: '/logos/Propelld Logo.jpeg' },
  { name: 'Trisu', src: '/logos/Trisu_Logo.png' },
  { name: 'Somer Sault', src: '/logos/Somer-Sault-Logo.png' },
  { name: 'Guugly Wuugly', src: '/logos/Guugly-Wuugly-Logo.png' },
  { name: 'Cranberry', src: '/logos/Cranberry_Logo.png' },
  { name: 'Moe Puppy', src: '/logos/MoePuppyLogo.png' },
  { name: 'Shoet', src: '/logos/SHOET-Logo.png' },
  { name: 'Material Kart', src: '/logos/Materiall-Kart-Logo.png' },
  { name: 'Karta', src: '/logos/Karta Logo.png' },
  { name: 'Axten', src: '/logos/AXTEN-LOGO.png' },
  { name: 'Indus Roots', src: '/logos/IndusRoots_Logo.png' },
  { name: 'Pedal Invest', src: '/logos/PedalInvest_Logo.png' },
  { name: 'Purple', src: '/logos/Purple LOGO.png' },
  { name: 'Sadhana', src: '/logos/Sadhana-Logo.png' }
];

export const ClientLogos = () => {
  // Duplicate for seamless loop
  const logos = [...clientLogos, ...clientLogos];

  return (
    <section className="py-20" style={{backgroundColor: '#FFFFFF', borderTop: '1px solid #E5E5E5', borderBottom: '1px solid #E5E5E5'}}>
      <div className="max-w-6xl mx-auto px-6 lg:px-12 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-4" style={{
            border: '1px solid #E5E5E5',
            color: '#666666'
          }}>
            Clients
          </div>
          <p className="text-sm" style={{color: '#999999', textTransform: 'uppercase', letterSpacing: '0.1em'}}>
            Trusted by 20+ D2C and B2B brands
          </p>
        </motion.div>
      </div>

      <div className="relative overflow-hidden">
        <div className="flex">
          <motion.div
            className="flex gap-16 items-center px-8"
            animate={{
              x: [0, -50 * clientLogos.length * 8],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 40,
                ease: "linear",
              },
            }}
          >
            {logos.map((logo, index) => (
              <div
                key={`${logo.name}-${index}`}
                className="flex-shrink-0 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              >
                <img
                  src={logo.src}
                  alt={logo.name}
                  className="h-12 w-auto object-contain"
                  style={{ maxWidth: '140px' }}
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