import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { servicesData, teamData, resultsData, testimonialsData } from '../data/truscale-mock';

export const ServicesMinimal = () => {
  return (
    <section className="py-32" style={{backgroundColor: '#FFFFFF'}}>
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-6" style={{
            border: '1px solid #E5E5E5',
            color: '#666666'
          }}>
            Services
          </div>
          <h2 className="text-4xl md:text-5xl font-bold" style={{
            color: '#1A1A1A',
            fontFamily: 'Poppins, sans-serif'
          }}>
            End-to-end growth.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {servicesData.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group p-8 rounded-2xl cursor-pointer transition-all duration-300"
              style={{
                background: '#FAFAFA',
                border: '1px solid transparent'
              }}
              whileHover={{
                backgroundColor: '#FFFFFF',
                borderColor: '#3D5AFE',
                scale: 1.02
              }}
            >
              <div className="flex items-start justify-between mb-6">
                <h3 className="text-xl font-bold" style={{color: '#1A1A1A'}}>
                  {service.title}
                </h3>
                <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" style={{color: '#3D5AFE'}} />
              </div>

              <ul className="space-y-2">
                {service.items.map((item, i) => (
                  <li key={i} className="text-sm" style={{color: '#666666'}}>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const TeamMinimal = () => {
  return (
    <section className="py-32" style={{backgroundColor: '#FAFAFA'}}>
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-6" style={{
            border: '1px solid #E5E5E5',
            color: '#666666'
          }}>
            Team
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6" style={{
            color: '#1A1A1A',
            fontFamily: 'Poppins, sans-serif'
          }}>
            Operators, not MBAs.
          </h2>
          <p className="text-xl" style={{color: '#666666'}}>
            15+ years each. Built and scaled from $0 to $400M.
          </p>
        </motion.div>

        {/* Core Team */}
        <div className="mb-16">
          <h3 className="text-sm font-semibold mb-8" style={{color: '#999999', textTransform: 'uppercase', letterSpacing: '0.1em'}}>
            Core Team
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamData.core.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="p-8 rounded-2xl"
                style={{
                  background: '#FFFFFF',
                  border: '1px solid #E5E5E5'
                }}
              >
                <h4 className="text-2xl font-bold mb-2" style={{color: '#1A1A1A'}}>
                  {member.name}
                </h4>
                <p className="text-base mb-3" style={{color: '#3D5AFE', fontWeight: 500}}>
                  {member.role}
                </p>
                <p className="text-sm mb-4" style={{color: '#666666'}}>
                  {member.background}
                </p>
                <div className="space-y-1">
                  {member.highlights.map((highlight, i) => (
                    <div key={i} className="text-sm" style={{color: '#999999'}}>
                      • {highlight}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Advisory */}
        <div>
          <h3 className="text-sm font-semibold mb-8" style={{color: '#999999', textTransform: 'uppercase', letterSpacing: '0.1em'}}>
            Advisory
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamData.advisory.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="p-6"
              >
                <h4 className="text-xl font-bold mb-2" style={{color: '#1A1A1A'}}>
                  {member.name}
                </h4>
                <p className="text-sm mb-1" style={{color: '#666666'}}>
                  {member.role}
                </p>
                <p className="text-sm" style={{color: '#999999'}}>
                  {member.background}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export const ResultsMinimal = () => {
  return (
    <section className="py-32" style={{backgroundColor: '#FFFFFF'}}>
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-6" style={{
            border: '1px solid #E5E5E5',
            color: '#666666'
          }}>
            Results
          </div>
          <h2 className="text-4xl md:text-5xl font-bold" style={{
            color: '#1A1A1A',
            fontFamily: 'Poppins, sans-serif'
          }}>
            Numbers don't lie.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resultsData.map((result, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="p-8 rounded-2xl"
              style={{
                background: '#FAFAFA',
                border: '1px solid #E5E5E5'
              }}
            >
              <div className="text-sm mb-3" style={{color: '#999999'}}>
                {result.category}
              </div>
              <div className="text-5xl font-bold mb-3" style={{
                color: '#3D5AFE',
                fontFamily: 'Poppins, sans-serif'
              }}>
                {result.metric}
              </div>
              <div className="text-lg font-semibold mb-2" style={{color: '#1A1A1A'}}>
                {result.description}
              </div>
              <div className="text-sm" style={{color: '#666666'}}>
                {result.detail}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const TestimonialsMinimal = () => {
  return (
    <section className="py-32" style={{backgroundColor: '#FAFAFA'}}>
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <div className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-6" style={{
            border: '1px solid #E5E5E5',
            color: '#666666'
          }}>
            Testimonials
          </div>
          <h2 className="text-4xl md:text-5xl font-bold" style={{
            color: '#1A1A1A',
            fontFamily: 'Poppins, sans-serif'
          }}>
            Don't take our word for it.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="p-8 rounded-2xl"
              style={{
                background: '#FFFFFF',
                border: '1px solid #E5E5E5'
              }}
            >
              <p className="text-base mb-8 leading-relaxed" style={{color: '#1A1A1A'}}>
                "{testimonial.quote}"
              </p>
              <div>
                <div className="font-semibold" style={{color: '#1A1A1A'}}>
                  {testimonial.author}
                </div>
                <div className="text-sm" style={{color: '#666666'}}>
                  {testimonial.role}
                </div>
                <div className="text-sm" style={{color: '#999999'}}>
                  {testimonial.company}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};