import React from 'react';
import { motion } from 'framer-motion';
import { problemData, positioningData, whoWeAreData, whatWeDoData, howWeDoData } from '../data/truscale-mock';

// Problem Section - Mavan/Epicslope style
export const ProblemMinimal = () => {
  return (
    <section className="py-32" style={{backgroundColor: '#FAFAFA'}}>
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6" style={{
            color: '#1A1A1A',
            fontFamily: 'Poppins, sans-serif',
            lineHeight: '1.15'
          }}>
            {problemData.title}
          </h2>
          <p className="text-xl" style={{color: '#666666'}}>
            {problemData.subtitle}
          </p>
        </motion.div>

        <div className="space-y-12">
          {problemData.items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <h3 className="text-2xl font-semibold mb-3" style={{color: '#1A1A1A'}}>
                {item.title}
              </h3>
              <p className="text-lg" style={{color: '#666666'}}>
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Positioning/Differentiation Section
export const PositioningMinimal = () => {
  return (
    <section className="py-32" style={{backgroundColor: '#FFFFFF'}}>
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6" style={{
            color: '#1A1A1A',
            fontFamily: 'Poppins, sans-serif',
            lineHeight: '1.15'
          }}>
            {positioningData.title}
          </h2>
          <p className="text-xl mb-12" style={{color: '#666666'}}>
            {positioningData.subtitle}
          </p>

          <div className="space-y-4">
            {positioningData.points.map((point, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-3"
              >
                <div className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: '#3D5AFE'}} />
                <p className="text-lg" style={{color: '#1A1A1A'}}>
                  {point}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Who We Are Section
export const WhoWeAreMinimal = () => {
  return (
    <section className="py-32" style={{backgroundColor: '#FAFAFA'}}>
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-8" style={{
            color: '#1A1A1A',
            fontFamily: 'Poppins, sans-serif',
            lineHeight: '1.15'
          }}>
            {whoWeAreData.title}
          </h2>
          <p className="text-2xl" style={{color: '#666666', lineHeight: '1.6'}}>
            {whoWeAreData.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
};

// What We Do Section
export const WhatWeDoMinimal = () => {
  return (
    <section className="py-32" style={{backgroundColor: '#FFFFFF'}}>
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-6" style={{
            color: '#1A1A1A',
            fontFamily: 'Poppins, sans-serif',
            lineHeight: '1.15'
          }}>
            {whatWeDoData.title}
          </h2>
          <p className="text-xl mb-12" style={{color: '#666666'}}>
            {whatWeDoData.subtitle}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {whatWeDoData.items.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-3"
              >
                <div className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: '#3D5AFE'}} />
                <p className="text-lg" style={{color: '#1A1A1A'}}>
                  {item}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// How We Do Section
export const HowWeDoMinimal = () => {
  return (
    <section className="py-32" style={{backgroundColor: '#FAFAFA'}}>
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16"
        >
          <h2 className="text-5xl md:text-7xl font-bold" style={{
            color: '#1A1A1A',
            fontFamily: 'Poppins, sans-serif',
            lineHeight: '1.15'
          }}>
            {howWeDoData.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {howWeDoData.steps.map((step, index) => (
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
  );
};