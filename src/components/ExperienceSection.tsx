import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, BookOpen, MapPin } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import { SectionHeader } from './SectionHeader';

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 60%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C5B69E]/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="04"
          eyebrow="Experience & Research"
          title="Practical execution &"
          italicAccent="academic contribution"
          description="Industry web engineering practice paired with peer-forum machine learning research presentation."
        />

        <div ref={containerRef} className="relative mx-auto max-w-5xl pl-6 sm:pl-10">
          <div className="absolute top-2 bottom-2 left-2.5 w-[1.5px] bg-[#C5B69E]/35 sm:left-4" />
          <motion.div
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute top-2 bottom-2 left-2.5 w-[1.5px] bg-gradient-to-b from-[#B59A6C] via-[#8299A5] to-[#B59A6C] sm:left-4"
          />

          <div className="space-y-8">
            {RESUME_DATA.experiences.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: idx * 0.08 }}
                className="relative"
              >
                <span
                  className={`absolute -left-[22px] top-8 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#FFFDF8] shadow-sm sm:-left-[31px] ${
                    exp.type === 'Research' ? 'bg-[#8299A5]' : 'bg-[#B59A6C]'
                  }`}
                />

                <div className="luxe-glass rounded-[2rem] p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#C5B69E]/35 pb-5">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-[#C5B69E]/50 bg-[#FFFDF8] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#B59A6C]">
                        {exp.type === 'Research' ? (
                          <BookOpen className="h-3 w-3 text-[#8299A5]" />
                        ) : (
                          <Briefcase className="h-3 w-3 text-[#B59A6C]" />
                        )}
                        <span>{exp.type}</span>
                      </div>

                      <h3 className="mt-3 font-serif text-2xl font-semibold text-[#514B42]">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#514B42]/85">
                        {exp.organization}
                      </p>
                      <p className="mt-1 font-serif text-sm italic text-[#8299A5]">{exp.domain}</p>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="font-mono text-xs font-medium text-[#514B42]">{exp.period}</p>
                      <p className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-[#8299A5]">
                        <MapPin className="h-3 w-3" />
                        <span>{exp.location}</span>
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#514B42]/82 sm:text-[15px]">
                    {exp.highlights.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B59A6C]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#C5B69E]/40 bg-[#F8F3E9]/80 px-3 py-1 font-mono text-[11px] text-[#514B42]/85"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
