import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownToLine, Menu, X } from 'lucide-react';
import { RESUME_DATA } from '../data/resume';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'credentials', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const sections = ['hero', ...NAV_ITEMS.map((i) => i.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6 lg:px-10">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6 ${
          scrolled
            ? 'luxe-glass shadow-[0_18px_40px_-20px_rgba(81,75,66,0.2)]'
            : 'border border-[#C5B69E]/30 bg-[#FFFDF8]/55 backdrop-blur-md'
        }`}
      >
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          className="group flex items-center gap-3"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C5B69E]/70 bg-[#FFFDF8] font-serif text-sm font-semibold tracking-wider text-[#514B42] transition-colors group-hover:border-[#B59A6C] group-hover:text-[#B59A6C]">
            {RESUME_DATA.profile.monogram}
          </span>
          <div className="hidden sm:block">
            <p className="font-serif text-sm font-semibold tracking-tight text-[#514B42]">
              {RESUME_DATA.profile.name}
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8299A5]">
              AI / ML · SWE
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'text-[#514B42]'
                    : 'text-[#514B42]/70 hover:text-[#514B42]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[#C5B69E]/50 bg-[#F8F3E9]"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={RESUME_DATA.profile.contact.resumePath}
            download="Resume_2026.pdf"
            className="hidden items-center gap-1.5 rounded-full border border-[#B59A6C]/60 bg-[#514B42] px-4 py-1.5 text-xs font-medium tracking-wide text-[#FFFDF8] transition-all hover:bg-[#3f3a33] sm:inline-flex"
          >
            <ArrowDownToLine className="h-3.5 w-3.5 text-[#E8EEF0]" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C5B69E]/50 bg-[#FFFDF8]/80 text-[#514B42] lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="luxe-glass mx-auto mt-2.5 max-w-7xl rounded-3xl p-4 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  className={`rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    activeId === item.id
                      ? 'border border-[#C5B69E]/60 bg-[#FFFDF8] text-[#514B42]'
                      : 'text-[#514B42]/80 hover:bg-[#FFFDF8]/60'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-3 border-t border-[#C5B69E]/30 pt-3">
              <a
                href={RESUME_DATA.profile.contact.resumePath}
                download="Resume_2026.pdf"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#514B42] px-4 py-2.5 text-sm font-medium text-[#FFFDF8]"
              >
                <ArrowDownToLine className="h-4 w-4" />
                <span>Download Resume_2026.pdf</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
