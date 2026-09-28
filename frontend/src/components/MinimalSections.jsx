import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { resultsData, testimonialsData } from '../data/truscale-mock';

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
};

const SectionHeader = ({ kicker, title, subtitle }) => (
  <motion.div {...fadeUp} className="mb-14">
    <div className="section-label mb-6">{kicker}</div>
    <h2 className="max-w-4xl text-4xl font-extrabold leading-[1.02] tracking-tight text-[#0A0A0A] sm:text-5xl lg:text-6xl">
      {title}
    </h2>
    {subtitle && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#667085]">{subtitle}</p>}
  </motion.div>
);

export const ResultsMinimal = () => {
  return (
    <section id="results" className="bg-white py-24 sm:py-32 lg:py-40" data-testid="results-section">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16 xl:px-24">
        <SectionHeader
          kicker="Results"
          title="Numbers don't lie."
          subtitle="A few examples of what happens when strategy, creative, media, and measurement move together."
        />

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {resultsData.map((result, index) => (
            <motion.div
              key={`${result.category}-${result.metric}`}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.05 }}
              className="group premium-card premium-card-hover p-8"
              data-testid={`result-card-${index + 1}`}
            >
              <div className="mb-8 flex items-center justify-between gap-4">
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#667085]">{result.category}</div>
                <div className="h-2.5 w-2.5 rounded-full bg-[#AAFF00]" />
              </div>
              <div className="text-5xl font-black tracking-tight text-[#3D5AFE] sm:text-6xl">{result.metric}</div>
              <div className="mt-5 text-xl font-bold text-[#0A0A0A]">{result.description}</div>
              <div className="mt-2 text-sm leading-relaxed text-[#667085]">{result.detail}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const TestimonialsMinimal = () => {
  return (
    <section className="bg-[#F8F9FA] py-24 sm:py-32 lg:py-40" data-testid="testimonials-section">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16 xl:px-24">
        <SectionHeader
          kicker="Testimonials"
          title="Don't take our word for it."
          subtitle="What founders and growth leaders say when the work starts compounding."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {testimonialsData.map((testimonial, index) => (
            <motion.figure
              key={`${testimonial.author}-${index}`}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.08 }}
              className="premium-card premium-card-hover flex min-h-[320px] flex-col justify-between p-8"
              data-testid={`testimonial-card-${index + 1}`}
            >
              <div>
                <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-full bg-[#AAFF00] text-[#0A0A0A]">
                  <Quote className="h-5 w-5" />
                </div>
                <blockquote className="text-xl font-semibold leading-relaxed text-[#0A0A0A]">
                  "{testimonial.quote}"
                </blockquote>
              </div>
              <figcaption className="mt-10 border-t border-[#E4E7EC] pt-6">
                <div className="font-bold text-[#0A0A0A]">{testimonial.author}</div>
                <div className="mt-1 text-sm text-[#667085]">{testimonial.role}</div>
                <div className="mt-1 text-sm text-[#98A2B3]">{testimonial.company}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};
