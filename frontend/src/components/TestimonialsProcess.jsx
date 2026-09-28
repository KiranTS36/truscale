import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { testimonialData, processData } from '../data/mock';
import { Quote, Calendar, CheckCircle2 } from 'lucide-react';

export const TestimonialsSection = () => {
  const containerRef = useRef(null);
  const { scrollXProgress } = useScroll({ container: containerRef });

  return (
    <section className="py-32 relative overflow-hidden" style={{backgroundColor: '#FFFFFF'}}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full mb-6" style={{
            background: 'rgba(184, 240, 0, 0.08)',
            border: '1px solid rgba(184, 240, 0, 0.15)'
          }}>
            <span className="text-sm font-semibold" style={{color: '#AAFF00'}}>Testimonials</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black mb-6" style={{color: '#2E2E2E', fontFamily: 'Poppins, sans-serif'}}>
            Don't take our word for it.
            <br />
            <span className="gradient-text-lime">Take theirs.</span>
          </h2>
        </motion.div>

        {/* Horizontal Scroll Container */}
        <div 
          ref={containerRef}
          className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide"
          style={{
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          {testimonialData.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="flex-shrink-0 w-full md:w-[480px] p-8 rounded-2xl"
              style={{
                background: '#FFFFFF',
                border: '2px solid #E8E8E8',
                scrollSnapAlign: 'start',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.04)'
              }}
            >
              <Quote className="w-10 h-10 mb-6" style={{color: '#3D5AFE', opacity: 0.2}} />
              
              <p className="text-lg mb-8" style={{color: '#2E2E2E', lineHeight: '1.8', fontStyle: 'italic'}}>
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.author}
                  className="w-14 h-14 rounded-full object-cover"
                  style={{border: '2px solid #3D5AFE'}}
                />
                <div>
                  <div className="font-bold" style={{color: '#2E2E2E'}}>
                    {testimonial.author}
                  </div>
                  <div className="text-sm" style={{color: '#6B6B6B'}}>
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-8">
          <div className="flex gap-2">
            {testimonialData.map((_, index) => (
              <div
                key={index}
                className="w-2 h-2 rounded-full transition-all duration-300"
                style={{
                  backgroundColor: index === 0 ? '#3D5AFE' : '#E8E8E8'
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export const ProcessSection = () => {
  return (
    <section className="py-32 relative overflow-hidden" style={{backgroundColor: '#000000'}}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full mb-6" style={{
            background: 'rgba(43, 78, 255, 0.1)',
            border: '1px solid rgba(43, 78, 255, 0.2)'
          }}>
            <span className="text-sm font-semibold" style={{color: '#3D5AFE'}}>Our Process</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black mb-6" style={{color: '#FFFFFF', fontFamily: 'Poppins, sans-serif'}}>
            Your 6-month
            <span className="gradient-text-multi"> growth journey</span>
          </h2>
          
          <p className="text-xl max-w-3xl mx-auto" style={{color: '#A8A8A8'}}>
            Predictable. Repeatable. Scalable. Here's exactly what happens.
          </p>
        </motion.div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {processData.map((phase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              className="relative p-8 rounded-2xl group hover:scale-105 transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.02) 100%)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}
            >
              {/* Month Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4" style={{
                background: index % 2 === 0 ? 'rgba(43, 78, 255, 0.15)' : 'rgba(184, 240, 0, 0.15)',
                border: `1px solid ${index % 2 === 0 ? 'rgba(43, 78, 255, 0.3)' : 'rgba(184, 240, 0, 0.3)'}`
              }}>
                <Calendar className="w-4 h-4" style={{color: index % 2 === 0 ? '#3D5AFE' : '#AAFF00'}} />
                <span className="text-sm font-semibold" style={{color: index % 2 === 0 ? '#3D5AFE' : '#AAFF00'}}>
                  {phase.month}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold mb-4" style={{color: '#FFFFFF'}}>
                {phase.title}
              </h3>

              {/* Tasks */}
              <ul className="space-y-3">
                {phase.tasks.map((task, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" style={{color: '#AAFF00'}} />
                    <span className="text-sm" style={{color: '#A8A8A8'}}>
                      {task}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Connection Line (except last) */}
              {index < processData.length - 1 && (
                <div 
                  className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5"
                  style={{
                    background: 'linear-gradient(90deg, rgba(184, 240, 0, 0.5) 0%, rgba(184, 240, 0, 0) 100%)'
                  }}
                />
              )}
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-xl mb-6" style={{color: '#A8A8A8'}}>
            Ready to get started?
          </p>
          <motion.button
            className="px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300"
            style={{
              background: 'linear-gradient(135deg, #3D5AFE 0%, #304FFE 100%)',
              color: '#FFFFFF',
              border: 'none',
              boxShadow: '0 10px 40px rgba(43, 78, 255, 0.3)'
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Book Your Free Audit
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};