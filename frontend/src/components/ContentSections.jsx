import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { problemData, positioningData, whoWeAreData, whatWeDoData, howWeDoData } from '../data/truscale-mock';

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] }
};

const SectionHeader = ({ kicker, title, subtitle, align = 'left' }) => (
  <motion.div {...fadeUp} className={`mb-14 ${align === 'center' ? 'text-center' : ''}`}>
    <div className="section-label mb-6">{kicker}</div>
    <h2 className="max-w-4xl text-4xl font-extrabold leading-[1.02] tracking-tight text-[#0A0A0A] sm:text-5xl lg:text-6xl">
      {title}
    </h2>
    {subtitle && <p className={`mt-6 max-w-2xl text-lg leading-relaxed text-[#667085] ${align === 'center' ? 'mx-auto' : ''}`}>{subtitle}</p>}
  </motion.div>
);

export const ProblemMinimal = () => {
  return (
    <section id="problem" className="bg-[#F8F9FA] py-24 sm:py-32 lg:py-40" data-testid="problem-section">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-16 xl:px-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeader kicker={problemData.kicker} title={problemData.title} subtitle={problemData.subtitle} />
        </div>

        <div className="space-y-5">
          {problemData.items.map((item, index) => (
            <motion.article
              key={item.title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.08 }}
              className="group premium-card premium-card-hover p-8 sm:p-10"
              data-testid={`problem-card-${index + 1}`}
            >
              <div className="flex items-start gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#ECEFFE] text-sm font-black text-[#3D5AFE]">
                  0{index + 1}
                </div>
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-[#0A0A0A] sm:text-3xl">{item.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-[#667085] sm:text-lg">{item.description}</p>
                </div>
              </div>
              <div className="mt-8 h-1 w-16 rounded-full bg-[#AAFF00] transition-all duration-500 group-hover:w-full" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export const PositioningMinimal = () => {
  return (
    <section className="bg-white py-24 sm:py-32 lg:py-40" data-testid="positioning-section">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16 xl:px-24">
        <SectionHeader kicker={positioningData.kicker} title={positioningData.title} subtitle={positioningData.subtitle} />

        <div className="grid gap-6 lg:grid-cols-2">
          <motion.div {...fadeUp} className="rounded-[2rem] border border-[#E4E7EC] bg-[#F8F9FA] p-8 sm:p-10" data-testid="legacy-agency-card">
            <div className="mb-8 flex items-center justify-between gap-4">
              <h3 className="text-2xl font-bold text-[#667085]">Typical agency</h3>
              <div className="rounded-full border border-[#E4E7EC] bg-white p-3 text-[#98A2B3]">
                <X className="h-5 w-5" />
              </div>
            </div>
            <div className="space-y-4">
              {positioningData.comparison.legacy.map((point) => (
                <div key={point} className="flex items-center gap-3 text-base text-[#667085]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D0D5DD]" />
                  {point}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.12 }} className="relative overflow-hidden rounded-[2rem] bg-[#0A0A0A] p-8 text-white shadow-[0_30px_90px_rgba(10,10,10,0.18)] sm:p-10" data-testid="truscale-model-card">
            <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-[#AAFF00] opacity-20 blur-3xl" />
            <div className="mb-8 flex items-center justify-between gap-4">
              <h3 className="text-2xl font-bold">TruScale model</h3>
              <div className="rounded-full bg-[#AAFF00] p-3 text-[#0A0A0A]">
                <Check className="h-5 w-5" />
              </div>
            </div>
            <div className="space-y-4">
              {positioningData.comparison.truscale.map((point) => (
                <div key={point} className="flex items-center gap-3 text-base text-white/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#AAFF00]" />
                  {point}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div {...fadeUp} className="mt-10 grid gap-4 md:grid-cols-3">
          {positioningData.points.map((point, index) => (
            <div key={point} className="rounded-3xl border border-[#E4E7EC] bg-white p-6" data-testid={`positioning-point-${index + 1}`}>
              <div className="mb-4 h-2 w-10 rounded-full bg-[#3D5AFE]" />
              <p className="text-base font-semibold text-[#0A0A0A]">{point}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export const WhoWeAreMinimal = () => {
  return (
    <section className="bg-[#F8F9FA] py-24 sm:py-32 lg:py-40" data-testid="who-we-are-section">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 sm:px-10 lg:grid-cols-[1fr_0.9fr] lg:gap-20 lg:px-16 xl:px-24">
        <div>
          <SectionHeader kicker={whoWeAreData.kicker} title={whoWeAreData.title} subtitle={whoWeAreData.description} />
          <motion.div {...fadeUp} className="grid gap-4 sm:grid-cols-3">
            {whoWeAreData.principles.map((principle, index) => (
              <div key={principle} className="rounded-3xl bg-white p-5 shadow-[0_16px_50px_rgba(10,10,10,0.05)]" data-testid={`principle-${index + 1}`}>
                <div className="mb-5 h-1.5 w-10 rounded-full bg-[#AAFF00]" />
                <div className="text-base font-bold text-[#0A0A0A]">{principle}</div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div {...fadeUp} className="relative" data-testid="who-we-are-visual">
          <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-[#AAFF00]" />
          <div className="relative overflow-hidden rounded-[2.5rem] border border-[#E4E7EC] bg-white shadow-[0_30px_90px_rgba(10,10,10,0.12)]">
            <img src={whoWeAreData.image} alt="TruScale operators working together" className="h-[520px] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/50 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-[1.5rem] bg-white/90 p-6 backdrop-blur-xl">
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#667085]">Operator-led</div>
              <div className="mt-2 text-2xl font-bold text-[#0A0A0A]">Built inside growth teams.</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export const WhatWeDoMinimal = () => {
  return (
    <section className="bg-white py-24 sm:py-32 lg:py-40" data-testid="what-we-do-section">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16 xl:px-24">
        <SectionHeader kicker={whatWeDoData.kicker} title={whatWeDoData.title} subtitle={whatWeDoData.subtitle} />

        <div className="border-t border-[#E4E7EC]">
          {whatWeDoData.items.map((item, index) => (
            <motion.div
              key={item.title}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.05 }}
              className="group grid gap-4 border-b border-[#E4E7EC] py-8 transition-colors duration-300 hover:bg-[#F8F9FA] md:grid-cols-[0.18fr_1fr_0.2fr] md:items-center md:px-4"
              data-testid={`what-we-do-row-${index + 1}`}
            >
              <div className="text-sm font-black uppercase tracking-[0.2em] text-[#98A2B3]">0{index + 1}</div>
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-[#0A0A0A] transition-colors group-hover:text-[#3D5AFE] sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-2xl text-base leading-relaxed text-[#667085]">{item.description}</p>
              </div>
              <ArrowUpRight className="hidden h-6 w-6 text-[#3D5AFE] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 md:block" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const HowWeDoMinimal = () => {
  return (
    <section className="bg-[#0A0A0A] py-24 text-white sm:py-32 lg:py-40" data-testid="how-we-work-section">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16 xl:px-24">
        <motion.div {...fadeUp} className="mb-16 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="section-label mb-6 border-white/15 bg-white/5 text-white/60">{howWeDoData.kicker}</div>
            <h2 className="max-w-3xl text-4xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {howWeDoData.title}
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-white/60">
            Tight loops. Clear ownership. Measurable movement every week.
          </p>
        </motion.div>

        <div className="relative grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {howWeDoData.steps.map((step, index) => (
            <motion.div
              key={step.number}
              {...fadeUp}
              transition={{ ...fadeUp.transition, delay: index * 0.08 }}
              className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 backdrop-blur transition-colors duration-300 hover:border-[#AAFF00]/50"
              data-testid={`process-step-${step.number}`}
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-[#3D5AFE]/30 blur-2xl transition-opacity group-hover:opacity-100" />
              <div className="text-5xl font-black text-white/10 transition-colors group-hover:text-[#AAFF00]">{step.number}</div>
              <h3 className="mt-10 text-2xl font-bold text-white">{step.title}</h3>
              <p className="mt-4 text-base leading-relaxed text-white/60">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
