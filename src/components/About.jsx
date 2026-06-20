import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Blob background */}
      <motion.div
        className="absolute -top-40 -left-40 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: 'var(--accent-violet)' }}
        animate={{
          borderRadius: ['60% 40% 30% 70%/60% 30% 70% 40%', '30% 60% 70% 40%/50% 60% 30% 60%', '60% 40% 30% 70%/60% 30% 70% 40%'],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full opacity-15 blur-3xl pointer-events-none"
        style={{ background: 'var(--accent-cyan)' }}
        animate={{
          borderRadius: ['30% 60% 70% 40%/50% 60% 30% 60%', '60% 40% 30% 70%/60% 30% 70% 40%', '30% 60% 70% 40%/50% 60% 30% 60%'],
        }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      <div className="section-container">
        {/* Section label */}
        <motion.div
          className="flex items-center gap-3 mb-4"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <span className="w-8 h-px" style={{ background: 'var(--accent-cyan)' }} />
          <span className="text-sm font-medium tracking-[0.15em] uppercase" style={{ color: 'var(--accent-cyan)' }}>
            About
          </span>
        </motion.div>

        <motion.h2
          className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold mb-16"
          variants={fadeUp}
          custom={0.5}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          Who am <span className="gradient-text">I?</span>
        </motion.h2>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Photo — creative geometric frame */}
          <motion.div
            className="relative flex justify-center lg:justify-start order-2 lg:order-1"
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <div className="relative w-72 h-80">
              {/* Decorative grid behind */}
              <div
                className="absolute inset-0 grid-bg rounded-2xl opacity-40"
                style={{ transform: 'translate(16px, 16px)' }}
              />

              {/* Main image with clip */}
              <motion.div
                className="relative w-full h-full rounded-2xl overflow-hidden"
                style={{
                  border: '1px solid rgba(0,245,255,0.2)',
                }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
                data-cursor="hover"
              >
                <img
                  src="/profile.png"
                  alt="Mahesh Suthar"
                  className="w-full h-full object-cover object-top"
                />
                {/* Gradient overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(to top, rgba(8,9,13,0.7) 0%, transparent 60%)',
                  }}
                />
              </motion.div>
              {/* Bottom accent line */}
              <div
                className="absolute -bottom-3 left-4 right-4 h-px"
                style={{ background: 'var(--gradient-accent)' }}
              />
            </div>
          </motion.div>

          {/* Bio Text */}
          <div className="order-1 lg:order-2">
            <motion.p
              className="text-lg leading-relaxed mb-6"
              style={{ color: 'var(--text-secondary)' }}
              variants={fadeUp}
              custom={1.5}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
            >
              I'm <strong style={{ color: 'var(--text-primary)' }}>Mahesh Suthar</strong>, a Computer Science student at Parul University, Vadodara,
              passionate about building software that makes a difference. I specialize in
              full-stack web development and Android app development, with a growing interest
              in AI-powered applications.
            </motion.p>

            <motion.p
              className="text-lg leading-relaxed mb-8"
              style={{ color: 'var(--text-secondary)' }}
              variants={fadeUp}
              custom={2}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
            >
              From building real-time Android apps with Firebase to autonomous multi-agent
              AI research platforms, I love working at the intersection of
              <span style={{ color: 'var(--accent-cyan)' }}> technology and creativity</span>.
              When I'm not coding, I'm exploring new frameworks, participating in hackathons,
              or contributing to open source.
            </motion.p>

            {/* Info grid */}
            <motion.div
              className="grid grid-cols-2 gap-4"
              variants={fadeUp}
              custom={2.5}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
            >
              {[
                { label: 'Name', value: 'Mahesh Suthar' },
                { label: 'University', value: 'Parul University' },
                { label: 'Degree', value: 'B.Tech CSE' },
                { label: 'Graduation', value: 'May 2027' },
                { label: 'Email', value: 'maheshsuthar4116@gmail.com', mono: true },
                { label: 'Location', value: 'Vadodara, Gujarat, India' },
              ].map(({ label, value, mono }) => (
                <div key={label} className="glass-card p-4">
                  <div className="text-xs tracking-widest uppercase mb-1" style={{ color: 'var(--accent-blue)' }}>
                    {label}
                  </div>
                  <div
                    className={`text-sm font-medium truncate ${mono ? 'font-mono' : ''}`}
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {value}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
