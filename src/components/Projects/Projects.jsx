import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';

const projects = [
  {
    title: 'GOCART',
    icon: '🛒',
    accent: '#4f8ef7',
    description:
      'A next-generation retail platform that enables queue-free shopping through real-time product scanning, smart carts, and digital payments.',
    bullets: [
      'Built a local-first Android application and FastAPI backend featuring Customer and Store Owner portals.',
      'Integrated Google Gemini 1.5 Flash to build an interactive AI shopping assistant suggesting recipes, extracting nutritional specs, and listing active promotions based on cart context.',
      'Developed a real-time product barcode scanner utilizing CameraX API and Google ML Kit Barcode Scanning to bridge the gap between offline shopping and digital checkout.',
    ],
    tech: ['Kotlin', 'Jetpack Compose', 'FastAPI', 'Gemini AI', 'PostgreSQL', 'Room', 'Kotlin Flow', 'ML Kit'],
    github: 'https://github.com/mahesh4116/GoCart',
  },
  {
    title: 'Event Hub',
    icon: '🎪',
    accent: '#00f5ff',
    description:
      'A dual-portal Android application for college event management, enabling seamless coordination between organizers and students with real-time data synchronization.',
    bullets: [
      'Dual-portal system: separate dashboards for organizers and students with role-based access control',
      'QR-code-based attendance system for instant check-in at events — fully automated',
      'Real-time Firebase sync with push notifications for event updates and announcements',
    ],
    tech: ['Java', 'Android SDK', 'Firebase', 'XML', 'Material UI'],
    github: 'https://github.com/mahesh4116/eventHub_',
  },
  {
    title: 'Multi-Agent AI Research Platform',
    icon: '🤖',
    accent: '#9b5de5',
    description:
      'An autonomous multi-agent AI system that orchestrates specialized agents for web research, data extraction, synthesis, and structured report generation.',
    bullets: [
      'Orchestrated multiple LangChain agents — WebResearcher, DataExtractor, Synthesizer — for parallel task execution',
      'Integrated Tavily Search API + BeautifulSoup for live web data extraction with citation tracking',
      'Full-stack app with Flask REST API backend and React.js frontend for real-time research streaming',
    ],
    tech: ['Python', 'OpenAI API', 'LangChain', 'Tavily API', 'BeautifulSoup', 'Flask', 'React.js'],
    github: '#',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function Projects() {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="glow-line absolute top-0 left-0 right-0" />

      {/* Decorative grid */}
      <div
        className="absolute inset-0 grid-bg opacity-40 pointer-events-none"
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
            Projects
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
          What I've <span className="gradient-text">Built</span>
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
          A selection of projects that showcase my skills in full-stack development,
          mobile apps, and AI engineering.
        </motion.p>

        {/* Project cards grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          variants={fadeUp}
          custom={3}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
            More projects coming soon...
          </p>
          <a
            href="https://github.com/mahesh4116"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            data-cursor="hover"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>View GitHub Profile</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
