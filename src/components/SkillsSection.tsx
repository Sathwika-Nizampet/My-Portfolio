import { useState } from 'react';
import { motion } from 'framer-motion';
import { RESUME_DATA } from '../data/resume';
import { SectionHeader } from './SectionHeader';

const FOCUS_WIDTH: Record<'Core' | 'Applied' | 'Proficient', string> = {
  Core: '92%',
  Applied: '80%',
  Proficient: '70%',
};

export function SkillsSection() {
  const [selectedGroup, setSelectedGroup] = useState<string>('all');

  const visibleGroups =
    selectedGroup === 'all'
      ? RESUME_DATA.skillGroups
      : RESUME_DATA.skillGroups.filter((g) => g.id === selectedGroup);

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C5B69E]/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="02"
          eyebrow="Technical Arsenal"
          title="Disciplined across"
          italicAccent="languages, models & cloud"
          description="Every skill listed here is backed by hands-on project pipelines, academic coursework, or verified technical certifications."
        />

        <div className="mb-10 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedGroup('all')}
            className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-all ${
              selectedGroup === 'all'
                ? 'border-[#514B42] bg-[#514B42] text-[#FFFDF8]'
                : 'border-[#C5B69E]/55 bg-[#FFFDF8]/75 text-[#514B42]/80 hover:border-[#B59A6C]'
            }`}
          >
            All Domains (5)
          </button>

          {RESUME_DATA.skillGroups.map((group) => {
            const active = selectedGroup === group.id;
            return (
              <button
                key={group.id}
                type="button"
                onClick={() => setSelectedGroup(group.id)}
                className={`cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                  active
                    ? 'border-[#B59A6C] bg-[#514B42] text-[#FFFDF8]'
                    : 'border-[#C5B69E]/55 bg-[#FFFDF8]/75 text-[#514B42]/80 hover:border-[#B59A6C]'
                }`}
              >
                <span className="mr-1.5 font-mono text-[10px] opacity-70">{group.index}</span>
                {group.title}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {visibleGroups.map((group, idx) => {
            const spanClass =
              selectedGroup !== 'all'
                ? 'lg:col-span-12'
                : idx === 0
                  ? 'lg:col-span-5'
                  : idx === 1
                    ? 'lg:col-span-7'
                    : idx === 2
                      ? 'lg:col-span-7'
                      : idx === 3
                        ? 'lg:col-span-5'
                        : 'lg:col-span-12';

            return (
              <motion.article
                key={group.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={`luxe-glass-soft group rounded-[2rem] p-6 sm:p-8 transition-all hover:border-[#B59A6C]/60 ${spanClass}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#C5B69E]/35 pb-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#8299A5]">
                      GROUP {group.index}
                    </span>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-[#514B42]">
                      {group.title}
                    </h3>
                  </div>
                  <span className="rounded-full border border-[#C5B69E]/45 bg-[#F8F3E9] px-3 py-1 font-mono text-[11px] text-[#B59A6C]">
                    {group.skills.length} skills
                  </span>
                </div>

                <p className="mt-3 text-sm text-[#514B42]/75">{group.subtitle}</p>

                <div
                  className={`mt-6 grid gap-3 ${
                    spanClass === 'lg:col-span-12'
                      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                      : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  {group.skills.map((skill, sIdx) => (
                    <div
                      key={skill.name}
                      className="rounded-2xl border border-[#C5B69E]/35 bg-[#FFFDF8]/85 p-3.5 transition-all hover:-translate-y-0.5 hover:border-[#B59A6C]/65 hover:shadow-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#514B42]">{skill.name}</span>
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#8299A5]">
                          {skill.focus}
                        </span>
                      </div>

                      <p className="mt-1 text-xs leading-snug text-[#514B42]/70">{skill.note}</p>

                      <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-[#E8EEF0]">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: FOCUS_WIDTH[skill.focus] }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{
                            duration: 0.85,
                            delay: 0.08 + sIdx * 0.04,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`h-full rounded-full ${
                            skill.focus === 'Core'
                              ? 'bg-gradient-to-r from-[#B59A6C] to-[#C5B69E]'
                              : skill.focus === 'Applied'
                                ? 'bg-gradient-to-r from-[#8299A5] to-[#B59A6C]'
                                : 'bg-[#C5B69E]'
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
