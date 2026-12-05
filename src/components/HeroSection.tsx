import { lazy, Suspense } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowRight, ArrowDownToLine, Sparkles } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';

const NeuralCanvas = lazy(() =>
  import('./NeuralCanvas').then((m) => ({ default: m.NeuralCanvas }))
);

export function HeroSection() {
  const { scrollY } = useScroll();
  const sculptureY = useTransform(scrollY, [0, 600], [0, 64]);
  const badgeY = useTransform(scrollY, [0, 600], [0, -32]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24"
    >
      <div className="editorial-grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div className="animate-aura-slow pointer-events-none absolute -top-24 right-[8%] h-96 w-96 rounded-full bg-[#E8EEF0]/85 blur-3xl" />
      <div className="animate-aura-reverse pointer-events-none absolute bottom-10 -left-24 h-80 w-80 rounded-full bg-[#C5B69E]/25 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#C5B69E]/35 pb-4"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#8299A5]">
            00 // PORTFOLIO EDITION · 2026
          </span>

          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C5B69E]/50 bg-[#FFFDF8]/80 px-3.5 py-1.5 shadow-sm backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B59A6C] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#B59A6C]" />
            </span>
            <span className="font-mono text-[11px] text-[#514B42]">
              {RESUME_DATA.profile.availability}
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="mb-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#B59A6C]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>AI/ML Engineer &amp; Software Developer</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[2.75rem] leading-[1.05] font-semibold tracking-tight text-[#514B42] sm:text-6xl lg:text-[4.35rem]"
            >
              Nizampet{' '}
              <span className="italic font-normal text-[#B59A6C]">Sathwika</span>
              <span className="mt-3 block text-[1.65rem] font-normal leading-[1.2] text-[#514B42]/88 sm:text-3xl lg:text-[2.35rem]">
                Engineering{' '}
                <span className="underline decoration-[#C5B69E] decoration-1 underline-offset-8">
                  intelligent systems
                </span>{' '}
                &amp; thoughtful software.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.26 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#514B42]/82 sm:text-lg"
            >
              Computer Science (AI &amp; ML) undergraduate graduating in 2027—building real-time
              computer vision pipelines, applied machine learning analytics, and clean,
              maintainable applications with Python, Java, TensorFlow, OpenCV, and React.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#514B42] px-7 py-3.5 text-sm font-medium text-[#FFFDF8] shadow-[0_18px_36px_-18px_rgba(81,75,66,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#3e3932] cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowDownRight className="h-4 w-4 text-[#C5B69E] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="group inline-flex items-center gap-2 rounded-full border border-[#C5B69E] bg-[#FFFDF8]/85 px-7 py-3.5 text-sm font-medium text-[#514B42] backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#B59A6C] hover:bg-[#FFFDF8] cursor-pointer"
              >
                <span>Contact Me</span>
                <ArrowRight className="h-4 w-4 text-[#8299A5] transition-transform group-hover:translate-x-0.5" />
              </button>

              <a
                href={RESUME_DATA.profile.contact.resumePath}
                download="Resume_2026.pdf"
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-xs font-mono uppercase tracking-[0.16em] text-[#514B42]/75 transition-colors hover:text-[#B59A6C]"
              >
                <ArrowDownToLine className="h-3.5 w-3.5" />
                <span>Resume PDF</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="mt-12 grid grid-cols-2 gap-4 border-t border-[#C5B69E]/35 pt-6 sm:grid-cols-3"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8299A5]">
                  Academic Standing
                </p>
                <p className="mt-1 font-serif text-xl font-semibold text-[#514B42]">
                  8.77 <span className="text-sm font-normal text-[#514B42]/70">/ 10.0 CGPA</span>
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8299A5]">
                  Research Paper
                </p>
                <p className="mt-1 font-serif text-xl font-semibold text-[#514B42]">
                  ICISD’26 <span className="text-sm font-normal text-[#514B42]/70">SRM Chennai</span>
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8299A5]">
                  Core Stack
                </p>
                <p className="mt-1 font-sans text-sm font-medium text-[#514B42]">
                  Python · Java · TensorFlow · React
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            style={{ y: sculptureY }}
            className="relative lg:col-span-5"
          >
            <div className="luxe-glass relative mx-auto aspect-square max-w-[440px] overflow-hidden rounded-[2.25rem] p-3">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(255,253,248,0.92)_0%,rgba(232,238,240,0.55)_58%,rgba(248,243,233,0.4)_100%)]" />

              <span className="pointer-events-none absolute top-5 left-5 font-mono text-[10px] tracking-[0.22em] text-[#8299A5]">
                FIG. 01 // NEURAL CORE
              </span>
              <span className="pointer-events-none absolute top-5 right-5 font-mono text-[10px] tracking-[0.18em] text-[#B59A6C]">
                3D INTERACTIVE
              </span>

              <div className="relative z-10 h-full w-full">
                <Suspense
                  fallback={
                    <div className="flex h-full w-full items-center justify-center">
                      <div className="h-32 w-32 animate-pulse rounded-full border border-[#B59A6C]/40 bg-[#FFFDF8]/60" />
                    </div>
                  }
                >
                  <NeuralCanvas />
                </Suspense>
              </div>

              <div className="pointer-events-none absolute inset-x-5 bottom-5 z-20 flex items-center justify-between border-t border-[#C5B69E]/35 pt-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#514B42]/75">
                  Move cursor to orbit lattice
                </span>
                <span className="font-mono text-[10px] text-[#B59A6C]">CLASS OF 2027</span>
              </div>
            </div>

            <motion.div
              style={{ y: badgeY }}
              className="luxe-glass-soft absolute -bottom-4 -left-2 z-20 hidden rounded-2xl px-4 py-3 sm:block lg:-left-8"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8299A5]">
                Applied AI Focus
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#514B42]">
                Vision · NLP · GenAI · ML Systems
              </p>
            </motion.div>

            <motion.div
              style={{ y: badgeY }}
              className="luxe-glass-soft absolute top-14 -right-3 z-20 hidden rounded-2xl px-4 py-2.5 sm:block"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B59A6C]">
                Hyderabad, IN
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#514B42]">B.Tech CSE (AI &amp; ML)</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
