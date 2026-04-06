import { motion } from 'framer-motion';

interface Props {
  label?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({ label, title, subtitle, align = 'center' }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}
    >
      {label && (
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/[0.07] text-gold text-[11px] font-semibold tracking-[0.2em] uppercase mb-5 border border-gold/[0.12]">
          <span className="w-1.5 h-1.5 rounded-full bg-gold/60" />
          {label}
        </span>
      )}
      <h2 className="font-heading font-bold tracking-tight leading-[1.15] text-text-primary" style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)' }}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-5 text-[17px] max-w-2xl leading-relaxed text-text-secondary ${align === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
