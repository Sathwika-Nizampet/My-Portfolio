import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap, MapPin, ShieldCheck } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import { SectionHeader } from './SectionHeader';

export function CredentialsSection() {
  const [selectedIssuer, setSelectedIssuer] = useState<string>('All');
  const issuers = ['All', ...RESUME_DATA.certifications.map((c) => c.issuer)];

  const filteredGroups =
    selectedIssuer === 'All'
      ? RESUME_DATA.certifications
      : RESUME_DATA.certifications.filter((c) => c.issuer === selectedIssuer);

  return (
    <section id="credentials" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C5B69E]/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="05"
          eyebrow="Education & Certifications"
          title="Academic foundation &"
          italicAccent="verified credentials"
          description="Consistent academic distinction paired with specialized certifications across AI, Generative AI, Deep Learning, Computer Vision, NLP, and Python."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {RESUME_DATA.education.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className={`luxe-glass-soft relative overflow-hidden rounded-[2rem] p-6 sm:p-7 ${
                idx === 0
                  ? 'lg:col-span-6 border-[#B59A6C]/55 bg-gradient-to-br from-[#FFFDF8]/90 via-[#F8F3E9]/80 to-[#E8EEF0]/75'
                  : 'lg:col-span-3'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#8299A5]">
                  <GraduationCap className="h-3.5 w-3.5 text-[#B59A6C]" />
                  <span>{edu.level}</span>
                </span>
                <span className="font-mono text-[11px] text-[#514B42]/70">{edu.period}</span>
              </div>

              <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-[#514B42] sm:text-2xl">
                {edu.institution}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#514B42]/82">{edu.degree}</p>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#C5B69E]/35 pt-4">
                <span className="rounded-full border border-[#B59A6C]/50 bg-[#FFFDF8] px-3.5 py-1 font-mono text-xs font-medium text-[#514B42]">
                  {edu.score}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#8299A5]">
                  <MapPin className="h-3 w-3" />
                  <span>{edu.location}</span>
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-14">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Award className="h-4 w-4 text-[#B59A6C]" />
              <h3 className="font-serif text-2xl font-semibold text-[#514B42]">
                Technical Certifications
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {issuers.map((issuer) => {
                const active = selectedIssuer === issuer;
                return (
                  <button
                    key={issuer}
                    type="button"
                    onClick={() => setSelectedIssuer(issuer)}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                      active
                        ? 'border-[#514B42] bg-[#514B42] text-[#FFFDF8]'
                        : 'border-[#C5B69E]/55 bg-[#FFFDF8]/75 text-[#514B42]/80 hover:border-[#B59A6C]'
                    }`}
                  >
                    {issuer}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredGroups.map((group, idx) => (
              <motion.div
                key={group.issuer}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="luxe-glass-soft rounded-[1.75rem] p-6"
              >
                <div className="flex items-center justify-between border-b border-[#C5B69E]/35 pb-3.5">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8299A5]">
                      ISSUING BODY
                    </span>
                    <h4 className="mt-0.5 font-serif text-xl font-semibold text-[#514B42]">
                      {group.issuer}
                    </h4>
                  </div>
                  <span className="rounded-full border border-[#C5B69E]/45 bg-[#F8F3E9] px-3 py-1 font-mono text-[11px] text-[#B59A6C]">
                    {group.items.length} {group.items.length === 1 ? 'credential' : 'credentials'}
                  </span>
                </div>

                <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {group.items.map((cert) => (
                    <li
                      key={cert}
                      className="flex items-start gap-2.5 rounded-2xl border border-[#C5B69E]/30 bg-[#FFFDF8]/85 px-3.5 py-2.5 text-xs font-medium leading-snug text-[#514B42]"
                    >
                      <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B59A6C]" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
