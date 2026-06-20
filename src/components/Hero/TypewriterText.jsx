import { useState, useEffect } from 'react';

const words = ['Android Developer', 'AI Enthusiast', 'CS Student'];

export default function TypewriterText() {
  const [currentWord, setCurrentWord] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) {
      const timeout = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, 2000);
      return () => clearTimeout(timeout);
    }

    const word = words[currentWord];
    let timeout;

    if (!isDeleting) {
      if (displayed.length < word.length) {
        timeout = setTimeout(() => {
          setDisplayed(word.slice(0, displayed.length + 1));
        }, 70);
      } else {
        setIsPaused(true);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, 40);
      } else {
        setIsDeleting(false);
        setCurrentWord((prev) => (prev + 1) % words.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, isPaused, currentWord]);

  return (
    <span>
      {displayed}
      <span
        className="inline-block w-0.5 h-6 ml-0.5 align-middle animate-pulse"
        style={{ background: 'var(--accent-cyan)' }}
      />
    </span>
  );
}
