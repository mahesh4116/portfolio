import { useState, useRef, useMemo, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';

const ContactParticles = lazy(() => import('./ContactParticles'));

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

function FloatingInput({ id, label, type = 'text', isTextarea = false, value, onChange }) {
  const [focused, setFocused] = useState(false);
  const hasValue = value.length > 0;

  const sharedProps = {
    id,
    value,
    onChange,
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    style: {
      background: 'rgba(255,255,255,0.03)',
      border: `1px solid ${focused ? 'var(--accent-cyan)' : 'rgba(255,255,255,0.08)'}`,
      color: 'var(--text-primary)',
      outline: 'none',
      width: '100%',
      borderRadius: '12px',
      padding: isTextarea ? '24px 16px 12px' : '20px 16px 8px',
      fontFamily: 'Inter, sans-serif',
      fontSize: '15px',
      resize: 'none',
      transition: 'border-color 0.3s, box-shadow 0.3s',
      boxShadow: focused ? '0 0 0 3px rgba(0,245,255,0.08)' : 'none',
    },
    ...(isTextarea ? { rows: 5 } : { type }),
  };

  return (
    <div className="relative">
      {isTextarea ? <textarea {...sharedProps} /> : <input {...sharedProps} />}
      <motion.label
        htmlFor={id}
        className="absolute left-4 pointer-events-none font-body text-sm"
        animate={{
          top: focused || hasValue ? '8px' : isTextarea ? '18px' : '50%',
          y: focused || hasValue ? '0%' : isTextarea ? '0%' : '-50%',
          fontSize: focused || hasValue ? '11px' : '15px',
          color: focused ? 'var(--accent-cyan)' : 'var(--text-secondary)',
        }}
        transition={{ duration: 0.2 }}
        style={{ zIndex: 1 }}
      >
        {label}
      </motion.label>
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    try {
      const response = await fetch("https://formsubmit.co/ajax/maheshsuthar4116@gmail.com", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: "New Portfolio Message from " + form.name
        })
      });
      if (response.ok) {
        setSent(true);
        setForm({ name: '', email: '', message: '' });
      } else {
        alert("Failed to send message. Please try again.");
      }
    } catch (error) {
      alert("Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const contactItems = [
    {
      icon: (
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      ),
      label: 'Email',
      value: 'maheshsuthar4116@gmail.com',
      href: 'mailto:maheshsuthar4116@gmail.com',
      accent: '#00f5ff',
    },
    {
      icon: (
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.63a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 9.91a16 16 0 006.72 6.72l1.28-1.28a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      ),
      label: 'Phone',
      value: '+91 9328716164',
      href: 'tel:+919328716164',
      accent: '#4f8ef7',
    },
    {
      icon: (
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M4 6a2 2 0 100-4 2 2 0 000 4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      ),
      label: 'LinkedIn',
      value: 'linkedin.com/in/mahesh-suthar-5b351b348',
      href: 'https://www.linkedin.com/in/mahesh-suthar-5b351b348/',
      accent: '#9b5de5',
    },
    {
      icon: (
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      ),
      label: 'GitHub',
      value: 'github.com/mahesh4116',
      href: 'https://github.com/mahesh4116',
      accent: '#f15bb5',
    },
    {
      icon: (
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      ),
      label: 'LeetCode',
      value: 'leetcode.com/u/Mayursuthar',
      href: 'https://leetcode.com/u/Mayursuthar/',
      accent: '#ffca28',
    },
  ];

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="glow-line absolute top-0 left-0 right-0" />

      {/* Particle background */}
      {!isMobile && (
        <div className="canvas-wrapper opacity-50">
          <Suspense fallback={null}>
            <ContactParticles />
          </Suspense>
        </div>
      )}

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 50% 100%, rgba(0,245,255,0.06) 0%, transparent 60%)' }}
      />

      <div className="section-container relative z-10">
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
            Contact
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
          Let's <span className="gradient-text">Connect</span>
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
          Open to internships, collaborations, and exciting opportunities. Drop a message!
        </motion.p>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact info */}
          <motion.div
            variants={fadeUp}
            custom={1.5}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            <div className="space-y-4 mb-10">
              {contactItems.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 glass-card p-4 group"
                  whileHover={{
                    x: 4,
                    borderColor: `${item.accent}40`,
                    boxShadow: `0 0 0 1px ${item.accent}20`,
                  }}
                  transition={{ type: 'spring', stiffness: 400 }}
                  data-cursor="hover"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `${item.accent}12`,
                      border: `1px solid ${item.accent}25`,
                      color: item.accent,
                    }}
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24">
                      {item.icon}
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs font-medium tracking-wider uppercase mb-0.5" style={{ color: 'var(--text-secondary)' }}>
                      {item.label}
                    </div>
                    <div className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                      {item.value}
                    </div>
                  </div>
                  <svg
                    className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity"
                    width="16" height="16" viewBox="0 0 16 16" fill="none"
                    style={{ color: item.accent }}
                  >
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.a>
              ))}
            </div>

            {/* Availability badge */}
            <div className="glass-card p-5 flex items-center gap-4">
              <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse" />
              <div>
                <div className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Available for Opportunities
                </div>
                <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  Open to internships & freelance projects
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            className="glass-card p-8"
            variants={fadeUp}
            custom={2}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {sent ? (
              <motion.div
                className="flex flex-col items-center justify-center h-full text-center py-12"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
              >
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="font-heading text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                  Message Sent!
                </h3>
                <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                  Thanks for reaching out! I'll get back to you soon.
                </p>
                <button
                  onClick={() => setSent(false)}
                  className="mt-6 text-sm"
                  style={{ color: 'var(--accent-cyan)', cursor: 'pointer' }}
                >
                  Send another →
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-heading text-xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>
                  Send a Message
                </h3>

                <FloatingInput
                  id="contact-name"
                  label="Your Name"
                  value={form.name}
                  onChange={handleChange('name')}
                />
                <FloatingInput
                  id="contact-email"
                  label="Email Address"
                  type="email"
                  value={form.email}
                  onChange={handleChange('email')}
                />
                <FloatingInput
                  id="contact-message"
                  label="Your Message"
                  isTextarea
                  value={form.message}
                  onChange={handleChange('message')}
                />

                <motion.button
                  type="submit"
                  className="w-full btn-primary justify-center"
                  disabled={sending || !form.name || !form.email || !form.message}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    opacity: (!form.name || !form.email || !form.message) ? 0.5 : 1,
                    cursor: (!form.name || !form.email || !form.message) ? 'not-allowed' : 'pointer',
                  }}
                >
                  {sending ? (
                    <>
                      <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" strokeOpacity="0.25" />
                        <path d="M12 2a10 10 0 0110 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M2 8h12M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          className="mt-24 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
          variants={fadeUp}
          custom={3}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
        >
          <div className="font-heading text-lg font-bold">
            <span className="gradient-text">mahesh</span>
            <span style={{ color: 'var(--text-secondary)' }}>.dev</span>
          </div>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            © {new Date().getFullYear()} Mahesh Suthar. Crafted with ❤️ & React.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
