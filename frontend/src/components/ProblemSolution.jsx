import React from 'react';
import { motion } from 'framer-motion';
import { problemData, solutionData } from '../data/mock';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export const ProblemSection = () => {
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
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            <span className="text-sm font-semibold" style={{color: '#B8F000'}}>The Problem</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black mb-6" style={{color: '#FFFFFF', fontFamily: 'Poppins, sans-serif'}}>
            You're stuck in growth
            <span className="gradient-text-lime"> limbo</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {problemData.map((problem, index) => (
            <motion.div
              key={problem.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="p-8 rounded-2xl group hover:scale-105 transition-all duration-300 cursor-pointer"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}
            >
              <h3 className="text-2xl font-bold mb-4 group-hover:text-[#B8F000] transition-colors" style={{color: '#FFFFFF'}}>
                {problem.title}
              </h3>
              <p style={{color: '#A8A8A8', lineHeight: '1.7'}}>
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-2xl md:text-3xl font-bold italic" style={{color: '#6B6B6B'}}>
            Sound familiar? There's a better way.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export const SolutionSection = () => {
  const [openPillar, setOpenPillar] = useState(null);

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
            background: 'rgba(43, 78, 255, 0.08)',
            border: '1px solid rgba(43, 78, 255, 0.15)'
          }}>
            <span className="text-sm font-semibold" style={{color: '#2B4EFF'}}>The Solution</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black mb-6" style={{color: '#2E2E2E', fontFamily: 'Poppins, sans-serif'}}>
            {solutionData.title}
          </h2>
          
          <p className="text-xl max-w-3xl mx-auto" style={{color: '#6B6B6B'}}>
            {solutionData.subtitle}
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-4">
          {solutionData.pillars.map((pillar, index) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="rounded-2xl overflow-hidden"
              style={{
                background: '#FFFFFF',
                border: '2px solid',
                borderColor: openPillar === pillar.id ? '#2B4EFF' : '#E8E8E8',
                boxShadow: openPillar === pillar.id ? '0 10px 40px rgba(43, 78, 255, 0.1)' : '0 4px 12px rgba(0, 0, 0, 0.03)'
              }}
            >
              <button
                onClick={() => setOpenPillar(openPillar === pillar.id ? null : pillar.id)}
                className="w-full p-8 flex items-center justify-between text-left group"
              >
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-[#2B4EFF] transition-colors" style={{color: '#2E2E2E'}}>
                    {pillar.title}
                  </h3>
                  <p style={{color: '#6B6B6B'}}>
                    {pillar.description}
                  </p>
                </div>
                <motion.div
                  animate={{ rotate: openPillar === pillar.id ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-6 h-6" style={{color: '#2B4EFF'}} />
                </motion.div>
              </button>
              
              <motion.div
                initial={false}
                animate={{
                  height: openPillar === pillar.id ? 'auto' : 0,
                  opacity: openPillar === pillar.id ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-8 pb-8 pt-0" style={{borderTop: '1px solid #E8E8E8'}}>
                  <p className="mt-6" style={{color: '#2E2E2E', lineHeight: '1.8'}}>
                    {pillar.details}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};