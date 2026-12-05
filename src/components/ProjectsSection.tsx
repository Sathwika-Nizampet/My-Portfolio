import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { RESUME_DATA, type ProjectItem } from '../data/resume';
import { ProjectVisual } from './ProjectVisuals';
import { SectionHeader } from './SectionHeader';

function ProjectSpread({ project, index }: { project: ProjectItem; index: number }) {
  const [activeTab, setActiveTab] = useState<'architecture' | 'impact'>('architecture');
  const reverse = index % 2 === 1;

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="luxe-glass group rounded-[2.25rem] p-5 sm:p-8 lg:p-10 transition-all hover:border-[#B59A6C]/65"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        <div
          className={`lg:col-span-5 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
        >
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            <ProjectVisual theme={project.visualTheme} />
          </motion.div>
        </div>

        <div
          className={`lg:col-span-7 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="rounded-full border border-[#B59A6C]/50 bg-[#F8F3E9] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#B59A6C]">
                {project.index}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8299A5]">
                {project.category}
              </span>
            </div>
            <span className="font-serif text-lg italic text-[#514B42]/75">{project.year}</span>
          </div>

          <h3 className="mt-4 font-serif text-2xl font-semibold tracking-tight text-[#514B42] sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#514B42]/80 sm:text-base">
            {project.tagline}
          </p>

          <div className="mt-5 inline-flex rounded-full border border-[#C5B69E]/45 bg-[#F8F3E9]/85 p-1">
            <button
              type="button"
              onClick={() => setActiveTab('architecture')}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                activeTab === 'architecture'
                  ? 'bg-[#514B42] text-[#FFFDF8] shadow-sm'
                  : 'text-[#514B42]/75 hover:text-[#514B42]'
              }`}
            >
              Problem &amp; Solution
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('impact')}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                activeTab === 'impact'
                  ? 'bg-[#514B42] text-[#FFFDF8] shadow-sm'
                  : 'text-[#514B42]/75 hover:text-[#514B42]'
              }`}
            >
              Contribution &amp; Features
            </button>
          </div>

          {activeTab === 'architecture' ? (
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#C5B69E]/35 bg-[#FFFDF8]/80 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8299A5]">
                  Problem Statement
                </p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#514B42]/85">
                  {project.problemStatement}
                </p>
              </div>
              <div className="rounded-2xl border border-[#C5B69E]/35 bg-[#FFFDF8]/80 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B59A6C]">
                  Engineered Solution
                </p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#514B42]/85">
                  {project.solution}
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-[#C5B69E]/35 bg-[#FFFDF8]/80 p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B59A6C]">
                  My Contribution
                </p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#514B42]/85">
                  {project.contribution}
                </p>
              </div>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {project.keyFeatures.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2 rounded-xl border border-[#C5B69E]/25 bg-[#FFFDF8]/60 px-3 py-2 text-xs leading-snug text-[#514B42]/85"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B59A6C]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#C5B69E]/35 pt-4">
            <div className="flex flex-wrap items-center gap-1.5">
              <Layers className="mr-1 h-3.5 w-3.5 text-[#8299A5]" />
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#C5B69E]/45 bg-[#FFFDF8] px-3 py-1 font-mono text-[11px] text-[#514B42]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <a
              href={RESUME_DATA.profile.contact.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#514B42]/80 transition-colors hover:text-[#B59A6C]"
            >
              <span>GitHub Profile</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C5B69E]/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="03"
          eyebrow="Featured Work"
          title="Selected AI/ML &"
          italicAccent="engineering projects"
          description="Three signature systems spanning real-time computer vision, behavioral finance machine learning, and developer telemetry."
        />

        <div className="space-y-8">
          {RESUME_DATA.projects.map((project, idx) => (
            <ProjectSpread key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
