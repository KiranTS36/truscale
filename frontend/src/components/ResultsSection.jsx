import React from 'react';
import { motion } from 'framer-motion';
import { resultsData } from '../data/mock';
import { TrendingUp, ArrowUpRight } from 'lucide-react';

export const ResultsSection = () => {
  return (
    <section className="py-32 relative overflow-hidden" style={{backgroundColor: '#0A0A0A'}}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full mb-6" style={{
            background: 'rgba(184, 240, 0, 0.1)',
            border: '1px solid rgba(184, 240, 0, 0.2)'
          }}>
            <span className="text-sm font-semibold" style={{color: '#B8F000'}}>Our Work</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black mb-6" style={{color: '#FFFFFF', fontFamily: 'Poppins, sans-serif'}}>
            Real brands.
            <span className="gradient-text-lime"> Real results.</span>
          </h2>
          
          <p className="text-xl max-w-3xl mx-auto" style={{color: '#A8A8A8'}}>
            We don't do case studies. We create success stories.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {resultsData.map((result, index) => (
            <motion.div
              key={result.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              whileHover={{ y: -10 }}
            >
              {/* Background Image */}
              <div className="relative h-80 overflow-hidden">
                <motion.img
                  src={result.image}
                  alt={result.brand}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-semibold" style={{
                  backgroundColor: '#B8F000',
                  color: '#000000'
                }}>
                  {result.category}
                </div>

                {/* Main Metric */}
                <div className="absolute top-4 right-4 text-right">
                  <div className="flex items-center gap-1 px-3 py-1.5 rounded-full backdrop-blur-xl" style={{
                    background: 'rgba(43, 78, 255, 0.9)',
                  }}>
                    <TrendingUp className="w-4 h-4" style={{color: '#B8F000'}} />
                    <span className="text-sm font-bold" style={{color: '#FFFFFF'}}>
                      {result.metric}
                    </span>
                  </div>
                  <span className="text-xs mt-1 inline-block" style={{color: '#A8A8A8'}}>
                    {result.metricLabel}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6" style={{backgroundColor: '#141414'}}>
                <h3 className="text-2xl font-bold mb-2 group-hover:text-[#B8F000] transition-colors" style={{color: '#FFFFFF'}}>
                  {result.brand}
                </h3>
                
                <p className="mb-4" style={{color: '#A8A8A8', lineHeight: '1.6'}}>
                  {result.description}
                </p>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-4 pt-4" style={{borderTop: '1px solid rgba(255, 255, 255, 0.1)'}}>
                  {result.stats.map((stat, i) => (
                    <div key={i} className="text-center">
                      <div className="text-lg font-bold gradient-text-multi">
                        {stat.value}
                      </div>
                      <div className="text-xs" style={{color: '#6B6B6B'}}>
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* View Case Study Link */}
                <motion.button
                  className="mt-4 w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all duration-300"
                  style={{
                    border: '1px solid rgba(184, 240, 0, 0.3)',
                    color: '#B8F000',
                    backgroundColor: 'transparent'
                  }}
                  whileHover={{
                    backgroundColor: 'rgba(184, 240, 0, 0.1)',
                    borderColor: '#B8F000'
                  }}
                >
                  View Full Case Study
                  <ArrowUpRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};