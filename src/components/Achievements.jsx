import { motion } from 'framer-motion';

const achievements = [
  {
    title: 'Blueprint 6.0 — Top 10',
    subtitle: 'IIT Delhi Regional Round',
    description: 'Secured a spot in the top 10 teams at Blueprint 6.0, a prestigious startup & innovation competition, with an offline pitch presentation at IIT Delhi.',
    icon: '🏆',
    accent: '#f7c948',
    date: '2026',
    file: '/eDC_IIT_Delhi.jpeg',
  },
  {
    title: 'AWS Academy Graduate',
    subtitle: 'Cloud Foundations',
    description: 'Completed the AWS Academy Cloud Foundations program, gaining expertise in core AWS cloud concepts, infrastructure, and services.',
    icon: '☁️',
    accent: '#ff9900',
    date: '2025',
    file: '/aws_academy.pdf',
  },
  {
    title: 'IBM Design Thinking',
    subtitle: 'Enterprise Design Thinking Co-Creator',
    description: 'Certified as an Enterprise Design Thinking Co-Creator by IBM, focusing on human-centered design principles and collaborative problem-solving.',
    icon: '🎨',
    accent: '#f15bb5',
    date: '2025',
    file: '/ibm_design_thinking.pdf',
  },
  {
    title: 'Generative AI Workshop',
    subtitle: 'Dept. of CSE (AI & ML), Parul University',
    description: 'Participated in an intensive Generative AI workshop covering LLMs, prompt engineering, and building AI-powered applications using modern frameworks.',
    icon: '🤖',
    accent: '#9b5de5',
    date: '2024',
    file: '/vac_mahes_suthar.pdf',
  },
  {
    title: 'IBM AI Fundamentals',
    subtitle: 'IBM SkillsBuild',
    description: 'Earned the Artificial Intelligence Fundamentals certification from IBM SkillsBuild, covering neural networks, machine learning, and AI applications.',
    icon: '🧠',
    accent: '#00f5ff',
    date: '2023',
    file: '/ai_fundamentals_ibm.pdf',
  },
  {
    title: 'LeetCode 50 Days Badge',
    subtitle: 'LeetCode Problem Solving',
    description: 'Earned the 50 Days Badge on LeetCode by consistently solving data structures and algorithms problems daily.',
    icon: '🚀',
    accent: '#ffca28',
    date: '2024',
    file: '/leetcode50.pdf',
  },
  {
    title: 'DSA with Java — Alpha',
    subtitle: 'Apna College',
    description: 'Completed the comprehensive DSA Alpha course by Apna College, mastering data structures and algorithms with hands-on Java problem solving.',
    icon: '💻',
    accent: '#4f8ef7',
    date: '2024',
    file: '/apna_college_dsa.pdf',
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

export default function Achievements() {
  return (
    <section id="achievements" className="py-32 relative overflow-hidden">
      <div className="glow-line absolute top-0 left-0 right-0" />

      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 100%, rgba(155,93,229,0.05) 0%, transparent 60%)',
        }}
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
            Achievements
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
          Milestones & <span className="gradient-text">Badges</span>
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
          Certifications, competitions, and workshops that mark my learning journey. Click on a card to view the official certificate.
        </motion.p>

        {/* Badge grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {achievements.map((item, i) => (
            <motion.div
              key={item.title}
              className={`glass-card p-6 flex flex-col group relative overflow-hidden ${item.file ? 'cursor-pointer select-none' : ''}`}
              onClick={() => item.file && window.open(item.file, '_blank')}
              variants={fadeUp}
              custom={i * 0.12 + 1.2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              whileHover={{
                y: -8,
                scale: 1.02,
                boxShadow: `0 30px 60px rgba(0,0,0,0.4), 0 0 0 1px ${item.accent}30`,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              data-cursor={item.file ? 'hover' : 'default'}
            >
              {/* Background glow on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 0%, ${item.accent}08 0%, transparent 70%)`,
                }}
              />

              {/* Icon with glow */}
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-5 flex-shrink-0"
                style={{
                  background: `${item.accent}12`,
                  border: `1px solid ${item.accent}30`,
                  boxShadow: `0 0 20px ${item.accent}15`,
                }}
              >
                {item.icon}
              </div>

              {/* Year badge */}
              <div
                className="absolute top-4 right-4 px-2 py-0.5 rounded-full text-xs font-medium"
                style={{
                  background: `${item.accent}12`,
                  color: item.accent,
                  border: `1px solid ${item.accent}25`,
                }}
              >
                {item.date}
              </div>

              <h3 className="font-heading text-base font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
                {item.title}
              </h3>
              <p className="text-xs font-medium mb-3" style={{ color: item.accent }}>
                {item.subtitle}
              </p>
              <p className="text-sm leading-relaxed mb-4 flex-1" style={{ color: 'var(--text-secondary)' }}>
                {item.description}
              </p>

              {/* Action indicator at bottom */}
              {item.file && (
                <div
                  className="flex items-center gap-1.5 text-xs font-semibold mt-auto pt-2 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"
                  style={{ color: item.accent }}
                >
                  <span>View Certificate</span>
                  <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
                    <path d="M5 3h8v8M13 3L3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}

              {/* Bottom accent line */}
              <div
                className="absolute bottom-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(90deg, transparent, ${item.accent}, transparent)` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
