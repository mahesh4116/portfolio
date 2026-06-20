import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function Cursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 300 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  const isHovering = useRef(false);
  const cursorRef = useRef(null);

  useEffect(() => {
    // Check for touch device - skip cursor
    if (window.matchMedia('(hover: none)').matches) return;

    const moveCursor = (e) => {
      cursorX.set(e.clientX - 20);
      cursorY.set(e.clientY - 20);
      dotX.set(e.clientX - 4);
      dotY.set(e.clientY - 4);
    };

    const handleMouseEnter = () => {
      isHovering.current = true;
      if (cursorRef.current) {
        cursorRef.current.style.transform += ' scale(1.6)';
        cursorRef.current.style.background = 'rgba(0,245,255,0.15)';
        cursorRef.current.style.borderColor = 'rgba(0,245,255,0.9)';
      }
    };

    const handleMouseLeave = () => {
      isHovering.current = false;
      if (cursorRef.current) {
        cursorRef.current.style.transform = cursorRef.current.style.transform.replace(' scale(1.6)', '');
        cursorRef.current.style.background = 'transparent';
        cursorRef.current.style.borderColor = 'rgba(0,245,255,0.6)';
      }
    };

    window.addEventListener('mousemove', moveCursor);

    const handleMouseOver = (e) => {
      const target = e.target.closest('a, button, [data-cursor="hover"]');
      const isDefault = e.target.closest('[data-cursor="default"]');
      if (target && !isDefault) {
        handleMouseEnter();
      } else {
        handleMouseLeave();
      }
    };

    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // Don't render on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches) {
    return null;
  }

  return (
    <>
      {/* Outer ring */}
      <motion.div
        ref={cursorRef}
        className="fixed top-0 left-0 w-10 h-10 rounded-full pointer-events-none z-[9999]"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          border: '1px solid rgba(0,245,255,0.6)',
          background: 'transparent',
          transition: 'background 0.2s, border-color 0.2s, transform 0.2s',
          mixBlendMode: 'normal',
        }}
      />
      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999]"
        style={{
          x: dotX,
          y: dotY,
          background: 'var(--accent-cyan)',
          boxShadow: '0 0 8px var(--accent-cyan)',
        }}
      />
    </>
  );
}
