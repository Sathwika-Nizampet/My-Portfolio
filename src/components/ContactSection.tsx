import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDownToLine,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
} from 'lucide-react';
import { RESUME_DATA } from '../data/resume';
import { SectionHeader } from './SectionHeader';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RESUME_DATA.profile.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback handled by mailto link
    }
  };

  return (
    <section id="contact" className="relative pt-20 pb-14 sm:pt-28 sm:pb-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C5B69E]/50 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeader
          index="06"
          eyebrow="Get In Touch"
          title="Let’s build something"
          italicAccent="intelligent & enduring"
          description="Seeking AI/ML engineering internships, research collaborations, and software development opportunities where rigorous engineering creates measurable impact."
        />

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="luxe-glass overflow-hidden rounded-[2.5rem] p-6 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#B59A6C]">
                Closing Note
              </span>
              <h3 className="mt-3 font-serif text-3xl leading-tight font-semibold text-[#514B42] sm:text-4xl">
                Thoughtful code.{' '}
                <span className="italic font-normal text-[#B59A6C]">
                  Curious mind.
                </span>
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#514B42]/82 sm:text-base">
                Thank you for exploring my work. Whether you are recruiting for AI/ML and software
                engineering roles, collaborating on computer vision or LLM applications, or simply
                wish to connect—I would be delighted to hear from you.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={`mailto:${RESUME_DATA.profile.contact.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#514B42] px-6 py-3.5 text-sm font-medium text-[#FFFDF8] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#3f3a33]"
                >
                  <Mail className="h-4 w-4 text-[#C5B69E]" />
                  <span>Send an Email</span>
                </a>

                <a
                  href={RESUME_DATA.profile.contact.resumePath}
                  download="Resume_2026.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-[#B59A6C] bg-[#FFFDF8] px-6 py-3.5 text-sm font-medium text-[#514B42] transition-all hover:-translate-y-0.5 hover:bg-[#F8F3E9]"
                >
                  <ArrowDownToLine className="h-4 w-4 text-[#B59A6C]" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-6">
              <div className="rounded-3xl border border-[#C5B69E]/45 bg-[#FFFDF8]/85 p-5 sm:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8299A5]">
                      Primary Email
                    </p>
                    <a
                      href={`mailto:${RESUME_DATA.profile.contact.email}`}
                      className="mt-1 block font-serif text-lg font-medium text-[#514B42] hover:text-[#B59A6C] sm:text-xl"
                    >
                      {RESUME_DATA.profile.contact.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#C5B69E]/60 bg-[#F8F3E9] px-3.5 py-1.5 font-mono text-[11px] text-[#514B42] transition-colors hover:border-[#B59A6C]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#B59A6C]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#8299A5]" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <a
                href={RESUME_DATA.profile.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-3xl border border-[#C5B69E]/45 bg-[#FFFDF8]/85 p-5 transition-all hover:-translate-y-0.5 hover:border-[#B59A6C]"
              >
                <div className="flex items-center justify-between">
                  <Linkedin className="h-5 w-5 text-[#8299A5]" />
                  <ArrowUpRight className="h-4 w-4 text-[#C5B69E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B59A6C]" />
                </div>
                <div className="mt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8299A5]">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 truncate text-sm font-medium text-[#514B42]">
                    {RESUME_DATA.profile.contact.linkedinLabel}
                  </p>
                </div>
              </a>

              <a
                href={RESUME_DATA.profile.contact.github}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-3xl border border-[#C5B69E]/45 bg-[#FFFDF8]/85 p-5 transition-all hover:-translate-y-0.5 hover:border-[#B59A6C]"
              >
                <div className="flex items-center justify-between">
                  <Github className="h-5 w-5 text-[#514B42]" />
                  <ArrowUpRight className="h-4 w-4 text-[#C5B69E] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B59A6C]" />
                </div>
                <div className="mt-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8299A5]">
                    GitHub
                  </p>
                  <p className="mt-0.5 truncate text-sm font-medium text-[#514B42]">
                    {RESUME_DATA.profile.contact.githubLabel}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${RESUME_DATA.profile.contact.phone}`}
                className="group flex items-center justify-between rounded-3xl border border-[#C5B69E]/45 bg-[#FFFDF8]/85 px-5 py-4 transition-all hover:border-[#B59A6C] sm:col-span-2"
              >
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[#B59A6C]" />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8299A5]">
                      Phone
                    </p>
                    <p className="text-sm font-medium text-[#514B42]">
                      {RESUME_DATA.profile.contact.phone}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-[11px] text-[#8299A5]">Hyderabad, India</span>
              </a>
            </div>
          </div>
        </motion.div>

        <footer className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#C5B69E]/35 pt-8 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C5B69E]/60 bg-[#FFFDF8] font-serif text-xs font-semibold text-[#514B42]">
              {RESUME_DATA.profile.monogram}
            </span>
            <p className="text-xs text-[#514B42]/75">
              © {new Date().getFullYear()} {RESUME_DATA.profile.name}. Built with React, TypeScript,
              Three.js &amp; Framer Motion.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-[11px] text-[#8299A5]">
            {RESUME_DATA.profile.codingProfiles.map((cp) => (
              <a
                key={cp.platform}
                href={cp.url}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-[#B59A6C]"
              >
                {cp.platform}
              </a>
            ))}
            <a
              href={RESUME_DATA.profile.contact.resumePath}
              download="Resume_2026.pdf"
              className="text-[#514B42] underline decoration-[#C5B69E] underline-offset-4 hover:text-[#B59A6C]"
            >
              Resume_2026.pdf
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
