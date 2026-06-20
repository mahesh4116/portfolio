import { Suspense, lazy } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useMouseParallax } from '../../hooks/useMouseParallax';
import TypewriterText from './TypewriterText';

const HeroScene = lazy(() => import('./HeroScene'));

const letterVariants = {
  hidden: { opacity: 0, y: 60, skewY: 3 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    skewY: 0,
    transition: {
      delay: i * 0.08 + 0.3,
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

export default function Hero() {
  const { x: mouseX, y: mouseY } = useMouseParallax(2);
  const prefersReduced = useReducedMotion();
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  const name1 = 'Mahesh';
  const name2 = 'Suthar';

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden grid-bg">
      {/* 3D Scene - Desktop only */}
      {!isMobile && (
        <div className="canvas-wrapper pointer-events-none z-0">
          <Suspense fallback={null}>
            <HeroScene mouseX={mouseX} mouseY={mouseY} />
          </Suspense>
        </div>
      )}

      {/* Mobile gradient background */}
      {isMobile && (
        <div
          className="absolute inset-0 z-0"
          style={{
            background: 'radial-gradient(ellipse at 70% 50%, rgba(0,245,255,0.08) 0%, transparent 60%), radial-gradient(ellipse at 30% 80%, rgba(155,93,229,0.08) 0%, transparent 60%)',
          }}
        />
      )}

      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 70% 50%, rgba(0,245,255,0.04) 0%, transparent 60%)',
        }}
      />

      <div className="section-container relative z-10 py-24 pt-32">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Left — Text content */}
          <div className="flex-1 min-w-0">
            {/* Tag line */}
            <motion.div
              className="flex items-center gap-3 mb-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span
                className="w-8 h-px"
                style={{ background: 'var(--accent-cyan)' }}
              />
              <span
                className="text-sm font-medium tracking-[0.15em] uppercase"
                style={{ color: 'var(--accent-cyan)' }}
              >
                Portfolio
              </span>
            </motion.div>

            {/* Name */}
            <div className="overflow-hidden mb-2">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-wrap gap-x-4"
              >
                {[name1, name2].map((word, wi) => (
                  <div key={word} className="flex overflow-hidden">
                    {word.split('').map((char, ci) => (
                      <motion.span
                        key={ci}
                        custom={wi * 6 + ci}
                        variants={letterVariants}
                        className="font-heading text-5xl sm:text-6xl lg:text-8xl font-bold text-white block"
                        style={{ display: 'inline-block' }}
                      >
                        {char}
                      </motion.span>
                    ))}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Gradient accent on last word */}
            <motion.div
              className="mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
            >
              <span
                className="font-heading text-2xl sm:text-3xl font-semibold"
                style={{ color: 'var(--text-secondary)' }}
              >
                <TypewriterText />
              </span>
            </motion.div>

            {/* Bio */}
            <motion.p
              className="text-base sm:text-lg max-w-xl mb-10 leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              I build AI-powered products, intelligent agents, and scalable applications that solve real-world problems through innovation and technology.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4 }}
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary"
                data-cursor="hover"
              >
                <span>View Projects</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                data-cursor="hover"
              >
                <span>Download Resume</span>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M8 3v8M5 8l3 3 3-3M3 13h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex items-center gap-6 mt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.6 }}
            >
              <span className="text-xs tracking-widest uppercase" style={{ color: 'var(--text-secondary)' }}>
                Connect
              </span>
              <div className="h-px flex-1 max-w-[40px]" style={{ background: 'var(--border-glass)' }} />
              {[
                {
                  label: 'GitHub',
                  href: 'https://github.com/mahesh4116',
                  icon: (
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  ),
                },
                {
                  label: 'LinkedIn',
                  href: 'https://www.linkedin.com/in/mahesh-suthar-5b351b348/',
                  icon: (
                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  ),
                },
                {
                  label: 'LeetCode',
                  href: 'https://leetcode.com/u/Mayursuthar/',
                  icon: (
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  ),
                },
                {
                  label: 'Email',
                  href: 'mailto:maheshsuthar4116@gmail.com',
                  icon: (
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  ),
                },
              ].map(({ label, href, icon }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                  style={{
                    border: '1px solid var(--border-glass)',
                    color: 'var(--text-secondary)',
                  }}
                  whileHover={{
                    scale: 1.1,
                    borderColor: 'var(--accent-cyan)',
                    color: 'var(--accent-cyan)',
                    boxShadow: '0 0 15px rgba(0,245,255,0.3)',
                  }}
                  data-cursor="hover"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24">{icon}</svg>
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right — Profile Photo */}
          <motion.div
            className="flex-shrink-0 relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Outer glow ring */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(0,245,255,0.2) 0%, transparent 70%)',
                filter: 'blur(20px)',
                transform: 'scale(1.3)',
              }}
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 3, repeat: Infinity }}
            />

            {/* Animated gradient border */}
            <motion.div
              className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full p-[3px]"
              style={{
                background: 'linear-gradient(135deg, #00f5ff, #4f8ef7, #9b5de5, #00f5ff)',
                backgroundSize: '300% 300%',
              }}
              animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              data-cursor="hover"
            >
              <div className="w-full h-full rounded-full overflow-hidden bg-dark-800">
                <img
                  src="/profile.png"
                  alt="Mahesh Suthar — Full-Stack Developer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </motion.div>

            {/* Floating badge */}
            <motion.div
              className="absolute -bottom-2 -right-2 glass-card px-4 py-2 flex items-center gap-2"
              style={{ border: '1px solid rgba(0,245,255,0.2)' }}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>
                Open to Opportunities
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <span className="text-xs tracking-widest uppercase" style={{ color: 'var(--text-secondary)' }}>
            Scroll
          </span>
          <motion.div
            className="w-px h-12"
            style={{ background: 'linear-gradient(to bottom, var(--accent-cyan), transparent)' }}
            animate={{ scaleY: [0, 1, 0], originY: 0 }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </div>
    </section>
  );
}
