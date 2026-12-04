import { motion, useReducedMotion } from 'motion/react';

export function ChapterTitle({ id, label, title }) {
  return (
    <div className="chapter-heading">
      {label && <p className="eyebrow">{label}</p>}
      <h2 id={id} lang="en" tabIndex={-1} className="chapter-title">{title}</h2>
    </div>
  );
}

export function Copy({ paragraphs }) {
  return <div className="story-copy">{paragraphs.map((text) => <p key={text}>{text}</p>)}</div>;
}

export function Reveal({ children, className }) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0.94, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export function Flourish({ className = '' }) {
  return <span className={`flourish ${className}`} aria-hidden="true"><span>✦</span></span>;
}
