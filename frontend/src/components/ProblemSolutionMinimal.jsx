import React from 'react';
import { motion } from 'framer-motion';
import { problemData, solutionData, loopData } from '../data/truscale-mock';

export const ProblemSolutionMinimal = () => {
  return (
    <>
      {/* Problem Section */}
      <section className="py-32" style={{backgroundColor: '#FAFAFA'}}>
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-6xl font-bold mb-20"
            style={{
              color: '#1A1A1A',
              fontFamily: 'Poppins, sans-serif',
              lineHeight: '1.2'
            }}
          >
            {problemData.title}
          </motion.h2>

          <div className="space-y-16">
            {problemData.items.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3 className="text-2xl md:text-3xl font-semibold mb-4" style={{color: '#1A1A1A'}}>
                  {item.title}
                </h3>
                <p className="text-lg md:text-xl" style={{color: '#666666', maxWidth: '600px'}}>
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-32" style={{backgroundColor: '#FFFFFF'}}>
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-6xl font-bold mb-20"
            style={{
              color: '#1A1A1A',
              fontFamily: 'Poppins, sans-serif',
              lineHeight: '1.2'
            }}
          >
            {solutionData.title}
          </motion.h2>

          <div className="space-y-20">
            {solutionData.layers.map((layer, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="relative pl-16"
              >
                {/* Number */}
                <div className="absolute left-0 top-0 text-6xl font-bold" style={{color: '#E5E5E5'}}>
                  {layer.number}
                </div>

                <div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-3" style={{color: '#1A1A1A'}}>
                    {layer.title}
                  </h3>
                  <p className="text-xl mb-6" style={{color: '#3D5AFE', fontWeight: 500}}>
                    {layer.subtitle}
                  </p>
                  <p className="text-lg mb-8" style={{color: '#666666', maxWidth: '600px'}}>
                    {layer.description}
                  </p>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-4">
                    {layer.features.map((feature, i) => (
                      <div key={i} className="text-sm" style={{color: '#999999'}}>
                        • {feature}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Loop Section */}
      <section className="py-32" style={{backgroundColor: '#FAFAFA'}}>
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mb-20"
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-4" style={{
              color: '#1A1A1A',
              fontFamily: 'Poppins, sans-serif'
            }}>
              {loopData.title}
            </h2>
            <p className="text-xl" style={{color: '#666666'}}>
              {loopData.subtitle}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {loopData.steps.map((step, index) => (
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
                <div className="text-5xl font-bold mb-4" style={{color: '#E5E5E5'}}>
                  {step.number}
                </div>
                <h3 className="text-2xl font-bold mb-3" style={{color: '#1A1A1A'}}>
                  {step.title}
                </h3>
                <p className="text-base" style={{color: '#666666'}}>
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};