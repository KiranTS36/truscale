import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { teamData } from '../data/truscale-mock';

export const TeamMavan = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedMember, setSelectedMember] = useState(null);

  const filteredMembers = useMemo(() => {
    if (activeFilter === 'All') return teamData.members;
    return teamData.members.filter((member) => member.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    if (!selectedMember) return undefined;

    const handleEscape = (event) => {
      if (event.key === 'Escape') setSelectedMember(null);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [selectedMember]);

  const scrollToContact = () => {
    setSelectedMember(null);
    requestAnimationFrame(() => {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  return (
    <section id="team" className="bg-[#F8F9FA] py-24 sm:py-32 lg:py-40" data-testid="team-section">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16 xl:px-24">
        <div className="mb-14 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="section-label mb-6">Team</div>
            <h2 className="max-w-4xl text-4xl font-extrabold leading-[1.02] tracking-tight text-[#0A0A0A] sm:text-5xl lg:text-6xl">
              Operators, not account managers.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#667085]">
              15+ years each. Built and scaled growth engines from zero to hundreds of crores.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap gap-3"
            data-testid="team-filters"
          >
            {teamData.filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  data-testid={`team-filter-${filter.toLowerCase()}`}
                  className={`rounded-full px-5 py-3 text-sm font-bold transition-all duration-300 ${isActive ? 'bg-[#0A0A0A] text-white shadow-[0_14px_35px_rgba(10,10,10,0.16)]' : 'border border-[#D0D5DD] bg-white text-[#667085] hover:border-[#3D5AFE] hover:text-[#3D5AFE]'}`}
                >
                  {filter}
                </button>
              );
            })}
          </motion.div>
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2" data-testid="team-grid">
          <AnimatePresence mode="popLayout">
            {filteredMembers.map((member, index) => (
              <motion.article
                layout
                key={member.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="group premium-card premium-card-hover cursor-pointer overflow-hidden text-left"
                onClick={() => setSelectedMember(member)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setSelectedMember(member);
                  }
                }}
                role="button"
                tabIndex={0}
                data-testid={`team-card-${member.id}`}
              >
                <div className="grid sm:grid-cols-[0.85fr_1fr]">
                  <div className="relative min-h-[280px] overflow-hidden bg-[#ECEFFE]">
                    <img
                      src={member.image}
                      alt={`${member.name} portrait`}
                      className="absolute inset-0 h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/45 via-transparent to-transparent" />
                    <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#3D5AFE] backdrop-blur">
                      {member.category}
                    </div>
                  </div>

                  <div className="flex min-h-[280px] flex-col justify-between p-7 sm:p-8">
                    <div>
                      <div className="mb-6 flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-2xl font-bold tracking-tight text-[#0A0A0A] sm:text-3xl">{member.name}</h3>
                          <p className="mt-2 text-base font-semibold text-[#3D5AFE]">{member.role}</p>
                        </div>
                        <div className="rounded-full bg-[#F2F4F7] p-3 text-[#0A0A0A] transition-colors duration-300 group-hover:bg-[#AAFF00]">
                          <ArrowUpRight className="h-5 w-5" />
                        </div>
                      </div>
                      <p className="text-sm leading-relaxed text-[#667085]">{member.background}</p>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-2">
                      {member.expertFrom.slice(0, 3).map((tag) => (
                        <span key={tag} className="rounded-full bg-[#F2F4F7] px-3 py-1.5 text-xs font-semibold text-[#667085]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedMember && (
          <>
            <motion.button
              type="button"
              aria-label="Close team profile"
              data-testid="team-drawer-overlay"
              className="fixed inset-0 z-[70] bg-[#0A0A0A]/45 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMember(null)}
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedMember.name} profile`}
              data-testid="team-profile-drawer"
              className="fixed right-0 top-0 z-[80] h-full w-full overflow-y-auto bg-white shadow-[0_0_80px_rgba(10,10,10,0.28)] sm:w-[560px]"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                data-testid="team-drawer-close-button"
                className="absolute right-5 top-5 z-10 rounded-full bg-white p-3 text-[#0A0A0A] shadow-lg transition-transform hover:scale-105"
                aria-label="Close profile"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative h-[360px] overflow-hidden bg-[#ECEFFE]">
                <img src={selectedMember.image} alt={`${selectedMember.name} portrait`} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <div className="mb-4 inline-flex rounded-full bg-[#AAFF00] px-3 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-[#0A0A0A]">
                    {selectedMember.category}
                  </div>
                  <h3 className="text-4xl font-extrabold tracking-tight text-white">{selectedMember.name}</h3>
                  <p className="mt-2 text-lg font-semibold text-white/85">{selectedMember.role}</p>
                </div>
              </div>

              <div className="p-7 sm:p-10">
                <div className="rounded-3xl bg-[#F8F9FA] p-6">
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#667085]">Background</div>
                  <p className="mt-3 text-lg font-semibold text-[#0A0A0A]">{selectedMember.background}</p>
                </div>

                <p className="mt-8 text-base leading-relaxed text-[#4A5568] sm:text-lg">
                  {selectedMember.bio}
                </p>

                <div className="mt-10">
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#667085]">Highlights</div>
                  <div className="mt-4 space-y-3">
                    {selectedMember.highlights.map((highlight) => (
                      <div key={highlight} className="flex items-start gap-3 rounded-2xl border border-[#E4E7EC] p-4">
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#AAFF00]" />
                        <span className="text-sm font-semibold text-[#0A0A0A]">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-10">
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#667085]">Expert from</div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {selectedMember.expertFrom.map((tag) => (
                      <span key={tag} className="rounded-full bg-[#ECEFFE] px-4 py-2 text-sm font-bold text-[#3D5AFE]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={scrollToContact}
                  data-testid="team-drawer-contact-button"
                  className="mt-10 inline-flex w-full items-center justify-center rounded-full bg-[#3D5AFE] px-6 py-4 text-base font-bold text-white transition-colors hover:bg-[#2A46E2]"
                >
                  Talk to the team
                  <ArrowUpRight className="ml-2 h-5 w-5" />
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </section>
  );
};
