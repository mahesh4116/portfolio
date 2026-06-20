import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function ProjectCard({ project, index }) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['8deg', '-8deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-8deg', '8deg']);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      className="relative"
      style={{
        perspective: '1200px',
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      data-cursor="hover"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <motion.div
        className="glass-card p-7 h-full flex flex-col"
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          background: hovered
            ? 'rgba(18, 21, 42, 0.85)'
            : 'rgba(13, 15, 26, 0.6)',
          borderColor: hovered ? `${project.accent}40` : 'rgba(255,255,255,0.06)',
          transition: 'background 0.3s, border-color 0.3s',
          boxShadow: hovered
            ? `0 25px 50px rgba(0,0,0,0.5), 0 0 0 1px ${project.accent}20, 0 0 60px ${project.accent}10`
            : 'var(--shadow-glass)',
        }}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div>
            {/* Number */}
            <div
              className="text-xs font-bold tracking-widest mb-2 font-mono"
              style={{ color: project.accent }}
            >
              {String(index + 1).padStart(2, '0')}
            </div>
            <h3
              className="font-heading text-xl font-bold"
              style={{ color: 'var(--text-primary)' }}
            >
              {project.title}
            </h3>
          </div>

          {/* Icon */}
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ml-4"
            style={{ background: `${project.accent}12`, border: `1px solid ${project.accent}25` }}
          >
            <span className="text-2xl">{project.icon}</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
          {project.description}
        </p>

        {/* Bullet points */}
        <ul className="space-y-2 mb-6 flex-1">
          {project.bullets.map((bullet, i) => (
            <li key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: project.accent }} />
              {bullet}
            </li>
          ))}
        </ul>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((t) => (
            <span key={t} className="tech-tag">{t}</span>
          ))}
        </div>

        {/* CTA */}
        <div className="flex gap-3 mt-auto relative z-10">
          {project.github && project.github !== '#' && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold border transition-all duration-300 relative z-20 pointer-events-auto cursor-pointer"
              style={{
                borderColor: `${project.accent}30`,
                background: `${project.accent}08`,
                color: project.accent,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = `${project.accent}15`;
                e.currentTarget.style.borderColor = project.accent;
                e.currentTarget.style.boxShadow = `0 0 15px ${project.accent}30`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = `${project.accent}08`;
                e.currentTarget.style.borderColor = `${project.accent}30`;
                e.currentTarget.style.boxShadow = 'none';
              }}
              data-cursor="hover"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>View Code</span>
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
