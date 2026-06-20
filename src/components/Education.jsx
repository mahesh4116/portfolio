import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const education = [
  {
    institution: 'Parul University',
    location: 'Vadodara, Gujarat',
    degree: 'B.Tech in Computer Science & Engineering',
    grade: 'CGPA: 7.37',
    period: 'Sept 2023 – May 2027',
    accent: '#00f5ff',
    icon: '🎓',
    highlights: ['Full-Stack Development', 'Android Development', 'AI & Machine Learning', 'Data Structures & Algorithms'],
  },
  {
    institution: 'Noble Public School',
    location: 'Gujarat',
    degree: 'Higher Secondary (12th) — PCM',
    grade: 'Science Stream',
    period: 'June 2022 – April 2023',
    accent: '#4f8ef7',
    icon: '📚',
    highlights: ['Physics', 'Chemistry', 'Mathematics'],
  },
  {
    institution: 'Vishwabharti Vidhyalay',
    location: 'Gujarat',
    degree: 'Secondary School (10th)',
    grade: '80%',
    period: 'June 2020 – March 2021',
    accent: '#9b5de5',
    icon: '🏫',
    highlights: ['Strong Academic Foundation'],
  },
];

function TimelineNode({ item, index, isLast }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <div ref={ref} className="flex gap-6 lg:gap-10">
      {/* Timeline line & dot */}
      <div className="flex flex-col items-center flex-shrink-0">
        {/* Dot */}
        <motion.div
          className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center text-xl flex-shrink-0"
          style={{
            background: `${item.accent}15`,
            border: `2px solid ${isInView ? item.accent : 'rgba(255,255,255,0.1)'}`,
            boxShadow: isInView ? `0 0 20px ${item.accent}40` : 'none',
            transition: 'border-color 0.5s, box-shadow 0.5s',
            transitionDelay: `${index * 0.2}s`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: index * 0.2, type: 'spring', stiffness: 200 }}
        >
          {item.icon}
        </motion.div>

        {/* Connecting line */}
        {!isLast && (
          <motion.div
            className="w-px flex-1 mt-2"
            style={{ background: `linear-gradient(to bottom, ${item.accent}60, rgba(255,255,255,0.05))` }}
            initial={{ scaleY: 0, originY: 0 }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
          />
        )}
      </div>

      {/* Content */}
      <motion.div
        className="glass-card p-6 mb-8 flex-1 lg:max-w-2xl"
        initial={{ opacity: 0, x: -30 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.7, delay: index * 0.2 + 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
        whileHover={{ x: 4, boxShadow: `0 20px 40px rgba(0,0,0,0.3), 0 0 0 1px ${item.accent}20` }}
        data-cursor="hover"
      >
        {/* Period badge */}
        <div
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium mb-3"
          style={{
            background: `${item.accent}12`,
            border: `1px solid ${item.accent}25`,
            color: item.accent,
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: item.accent }} />
          {item.period}
        </div>

        <h3 className="font-heading text-xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
          {item.institution}
        </h3>
        <p className="text-sm mb-1" style={{ color: 'var(--text-secondary)' }}>
          {item.location}
        </p>
        <p className="text-base font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
          {item.degree}
        </p>
        <p className="text-sm font-bold mb-4" style={{ color: item.accent }}>
          {item.grade}
        </p>

        {/* Highlights */}
        <div className="flex flex-wrap gap-2">
          {item.highlights.map((h) => (
            <span
              key={h}
              className="px-2.5 py-1 rounded-md text-xs"
              style={{
                background: 'rgba(255,255,255,0.04)',
                color: 'var(--text-secondary)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {h}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default function Education() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] },
    }),
  };

  return (
    <section id="education" className="py-32 relative overflow-hidden">
      <div className="glow-line absolute top-0 left-0 right-0" />

      {/* Background glow */}
      <div
        className="absolute -right-60 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(79,142,247,0.06) 0%, transparent 70%)' }}
      />

      <div className="section-container">
        {/* Header */}
        <motion.div
          className="flex items-center gap-3 mb-4"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <span className="w-8 h-px" style={{ background: 'var(--accent-cyan)' }} />
          <span className="text-sm font-medium tracking-[0.15em] uppercase" style={{ color: 'var(--accent-cyan)' }}>
            Education
          </span>
        </motion.div>

        <motion.h2
          className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-4"
          variants={fadeUp}
          custom={0.5}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          My <span className="gradient-text">Journey</span>
        </motion.h2>

        <motion.p
          className="text-lg mb-16 max-w-xl"
          style={{ color: 'var(--text-secondary)' }}
          variants={fadeUp}
          custom={1}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          The academic path that shaped my technical foundation.
        </motion.p>

        {/* Timeline */}
        <div>
          {education.map((item, i) => (
            <TimelineNode
              key={item.institution}
              item={item}
              index={i}
              isLast={i === education.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
