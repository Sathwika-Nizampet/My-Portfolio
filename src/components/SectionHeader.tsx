import { motion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  italicAccent?: string;
  description?: string;
  align?: 'left' | 'split';
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  italicAccent,
  description,
  align = 'split',
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 border-b border-[#C5B69E]/35 pb-8 ${
        align === 'split'
          ? 'grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end'
          : 'max-w-3xl'
      }`}
    >
      <div className={align === 'split' ? 'lg:col-span-7' : ''}>
        <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-[#8299A5]">
          {index} // {eyebrow}
        </p>
        <h2 className="mt-3 font-serif text-3xl leading-[1.12] font-semibold tracking-tight text-[#514B42] sm:text-4xl lg:text-[2.85rem]">
          {title}{' '}
          {italicAccent && (
            <span className="italic font-normal text-[#B59A6C]">{italicAccent}</span>
          )}
        </h2>
      </div>

      {description && (
        <p
          className={`text-sm leading-relaxed text-[#514B42]/78 sm:text-base ${
            align === 'split' ? 'lg:col-span-5' : 'mt-4'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
