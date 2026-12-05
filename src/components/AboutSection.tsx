import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award, Code2, Sparkles } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  const [activePillarId, setActivePillarId] = useState(RESUME_DATA.orbitalPillars[0].id);
  const activePillar =
    RESUME_DATA.orbitalPillars.find((p) => p.id === activePillarId) ??
    RESUME_DATA.orbitalPillars[0];

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="01"
          eyebrow="About & Trajectory"
          title="Where analytical rigor meets"
          italicAccent="applied intelligence"
          description="From a 100.0% academic foundation to presenting machine learning research at ICISD’26 and shipping real-time AI software."
        />

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="space-y-6 lg:col-span-7"
          >
            <div className="luxe-glass-soft rounded-3xl p-6 sm:p-8">
              <p className="font-serif text-xl leading-relaxed text-[#514B42] sm:text-2xl">
                “Building AI systems isn’t only about training models—it’s about turning complex
                data into{' '}
                <span className="italic text-[#B59A6C]">clean, reliable, human-centered</span>{' '}
                software.”
              </p>

              <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-[#514B42]/82 sm:text-base">
                {RESUME_DATA.profile.aboutStory.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#C5B69E]/40 bg-[#FFFDF8]/75 p-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8299A5]">
                  2021 · Kamareddy
                </span>
                <p className="mt-1.5 font-serif text-lg font-semibold text-[#514B42]">100.0% SSC</p>
                <p className="mt-0.5 text-xs text-[#514B42]/70">Jeevadhan High School</p>
              </div>
              <div className="rounded-2xl border border-[#C5B69E]/40 bg-[#FFFDF8]/75 p-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8299A5]">
                  2023–2027 · Hyderabad
                </span>
                <p className="mt-1.5 font-serif text-lg font-semibold text-[#514B42]">8.77 CGPA</p>
                <p className="mt-0.5 text-xs text-[#514B42]/70">B.Tech CSE (AI &amp; ML)</p>
              </div>
              <div className="rounded-2xl border border-[#B59A6C]/50 bg-gradient-to-br from-[#FFFDF8] to-[#E8EEF0]/60 p-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B59A6C]">
                  2026 · SRM Chennai
                </span>
                <p className="mt-1.5 font-serif text-lg font-semibold text-[#514B42]">
                  ICISD’26 Paper
                </p>
                <p className="mt-0.5 text-xs text-[#514B42]/70">ML &amp; Skill Analytics</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-[#C5B69E]/40 bg-[#FFFDF8]/70 p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8299A5]">
                  <Code2 className="h-3.5 w-3.5 text-[#B59A6C]" />
                  <span>Coding Profiles</span>
                </div>
                <div className="mt-3.5 space-y-2.5">
                  {RESUME_DATA.profile.codingProfiles.map((cp) => (
                    <a
                      key={cp.platform}
                      href={cp.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between rounded-2xl border border-[#C5B69E]/35 bg-[#F8F3E9]/65 px-3.5 py-2.5 transition-all hover:border-[#B59A6C] hover:bg-[#FFFDF8]"
                    >
                      <div>
                        <p className="text-sm font-medium text-[#514B42]">{cp.platform}</p>
                        <p className="font-mono text-[11px] text-[#514B42]/70">{cp.handle}</p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#8299A5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B59A6C]" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-[#C5B69E]/40 bg-[#FFFDF8]/70 p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#8299A5]">
                  <Award className="h-3.5 w-3.5 text-[#B59A6C]" />
                  <span>Engineering Strengths</span>
                </div>
                <div className="mt-3.5 flex flex-wrap gap-2">
                  {RESUME_DATA.profile.softSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#C5B69E]/45 bg-[#F8F3E9]/80 px-3 py-1 text-xs font-medium text-[#514B42]/90"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5"
          >
            <div className="luxe-glass relative overflow-hidden rounded-[2.25rem] p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8299A5]">
                  FIG. 02 // ORBITAL FOCUS SYSTEM
                </span>
                <Sparkles className="h-4 w-4 text-[#B59A6C]" />
              </div>

              <div className="relative mx-auto my-6 flex aspect-square max-w-[330px] items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-2 rounded-full border border-dashed border-[#C5B69E]/70"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-10 rounded-full border border-[#8299A5]/45"
                />
                <div className="absolute inset-20 rounded-full bg-gradient-to-br from-[#FFFDF8] via-[#F8F3E9] to-[#E8EEF0] shadow-[inset_0_2px_18px_rgba(197,182,158,0.3)] border border-[#C5B69E]/50" />

                <div className="relative z-10 max-w-[165px] px-2 text-center">
                  <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#B59A6C]">
                    Active Pillar
                  </p>
                  <p className="mt-1 font-serif text-base font-semibold leading-snug text-[#514B42]">
                    {activePillar.label}
                  </p>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#514B42]/75">
                    {activePillar.detail}
                  </p>
                </div>

                {RESUME_DATA.orbitalPillars.map((pillar, index) => {
                  const isSelected = pillar.id === activePillar.id;
                  const positionClasses = [
                    'top-0 left-1/2 -translate-x-1/2 -translate-y-1',
                    'right-0 top-1/2 -translate-y-1/2 translate-x-1',
                    'bottom-0 left-1/2 -translate-x-1/2 translate-y-1',
                    'left-0 top-1/2 -translate-y-1/2 -translate-x-1',
                  ][index];

                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActivePillarId(pillar.id)}
                      onMouseEnter={() => setActivePillarId(pillar.id)}
                      className={`absolute z-20 cursor-pointer rounded-full border px-3 py-1.5 text-[11px] font-medium transition-all duration-200 ${positionClasses} ${
                        isSelected
                          ? 'scale-105 border-[#B59A6C] bg-[#514B42] text-[#FFFDF8] shadow-md'
                          : 'border-[#C5B69E]/70 bg-[#FFFDF8]/95 text-[#514B42] hover:border-[#B59A6C]'
                      }`}
                    >
                      {pillar.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#C5B69E]/35 pt-4">
                {RESUME_DATA.orbitalPillars.map((pillar) => {
                  const active = pillar.id === activePillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActivePillarId(pillar.id)}
                      className={`cursor-pointer rounded-xl px-3 py-2 text-left text-xs transition-colors ${
                        active
                          ? 'bg-[#514B42]/8 font-semibold text-[#514B42]'
                          : 'text-[#514B42]/70 hover:bg-[#FFFDF8]/70'
                      }`}
                    >
                      <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#B59A6C]" />
                      {pillar.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
