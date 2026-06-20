import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';

const SkillOrb = lazy(() => import('./SkillOrb'));

const skillGroups = [
  {
    category: 'Languages',
    color: 'var(--accent-cyan)',
    skills: ['Java', 'Python', 'JavaScript', 'C'],
  },
  {
    category: 'Technologies',
    color: 'var(--accent-blue)',
    skills: ['React.js', 'Node.js', 'Express.js', 'Android SDK', 'Firebase', 'MongoDB', 'MySQL', 'Flask', 'LangChain', 'OpenAI API'],
  },
  {
    category: 'CS Fundamentals',
    color: 'var(--accent-violet)',
    skills: ['Data Structures', 'Algorithms', 'OOP', 'REST APIs', 'Git & GitHub'],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function Skills() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(79,142,247,0.05) 0%, transparent 60%)',
        }}
      />
      <div className="glow-line absolute top-0 left-0 right-0" />

      <div className="section-container">
        {/* Section header */}
        <motion.div
          className="flex items-center gap-3 mb-4"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <span className="w-8 h-px" style={{ background: 'var(--accent-cyan)' }} />
          <span className="text-sm font-medium tracking-[0.15em] uppercase" style={{ color: 'var(--accent-cyan)' }}>
            Skills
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
          My <span className="gradient-text">Tech Stack</span>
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
          Tools and technologies I use to build things that matter.
        </motion.p>

        {/* 3D Orb — Desktop */}
        {!isMobile && (
          <motion.div
            className="mb-20"
            variants={fadeUp}
            custom={1.5}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <Suspense fallback={
              <div className="w-full h-[420px] flex items-center justify-center">
                <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>Loading 3D scene...</div>
              </div>
            }>
              <SkillOrb />
            </Suspense>
            <p className="text-center text-xs mt-2" style={{ color: 'var(--text-secondary)' }}>
              Hover to pause rotation
            </p>
          </motion.div>
        )}

        {/* Skill Groups Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              className="glass-card p-6"
              variants={fadeUp}
              custom={gi * 0.2 + 2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              whileHover={{
                y: -4,
                boxShadow: `0 20px 40px rgba(0,0,0,0.3), 0 0 0 1px ${group.color}30`,
              }}
              transition={{ type: 'spring', stiffness: 300 }}
              data-cursor="hover"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
                  style={{ background: `${group.color}15`, color: group.color }}
                >
                  {group.category[0]}
                </div>
                <h3
                  className="font-heading font-semibold text-lg"
                  style={{ color: group.color }}
                >
                  {group.category}
                </h3>
              </div>

              {/* Skill pills */}
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    className="px-3 py-1.5 rounded-full text-xs font-medium"
                    style={{
                      background: `${group.color}10`,
                      border: `1px solid ${group.color}25`,
                      color: 'var(--text-primary)',
                    }}
                    whileHover={{
                      background: `${group.color}20`,
                      border: `1px solid ${group.color}60`,
                      scale: 1.05,
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
