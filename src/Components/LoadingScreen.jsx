import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onComplete?.();
      return undefined;
    }

    // Fast, crisp < 1.6s intro
    const timer = setTimeout(() => {
      setDone(true);
      setTimeout(() => onComplete?.(), 260);
    }, 1350);

    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        setDone(true);
        setTimeout(() => onComplete?.(), 150);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setDone(true);
    setTimeout(() => onComplete?.(), 120);
  };

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6"
          style={{ background: 'var(--bg-base)' }}
        >
          {/* Zero-blur ambient theme glow */}
          <div
            aria-hidden="true"
            className="absolute w-[440px] h-[440px] rounded-full pointer-events-none opacity-65"
            style={{ background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)' }}
          />

          <div className="relative z-10 flex flex-col items-center">
            {/* AK SVG Draw-In Mark */}
            <svg
              viewBox="0 0 120 80"
              className="w-28 h-20 mb-5 overflow-visible"
              fill="none"
              aria-label="AK Full Stack Developer Mark"
            >
              <motion.rect
                x="4"
                y="4"
                width="112"
                height="72"
                rx="16"
                stroke="var(--border-accent)"
                strokeWidth="2"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
              />
              {/* A */}
              <motion.path
                d="M24 58L39 22L54 58M29 46H49"
                stroke="var(--accent)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* K */}
              <motion.path
                d="M70 22V58M94 22L72 40L95 58"
                stroke="var(--text-primary)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.45 }}
              className="font-mono text-xs tracking-[0.26em] uppercase font-bold mb-1"
              style={{ color: 'var(--accent)' }}
            >
              Muhammad Asad Kamal Shah
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.8 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="font-mono text-[11px] tracking-wider"
              style={{ color: 'var(--text-muted)' }}
            >
              Full Stack Developer
            </motion.p>
          </div>

          <button
            onClick={handleSkip}
            className="mt-10 px-4 py-1.5 rounded-full border font-mono text-[11px] tracking-wider uppercase transition-colors hover:opacity-100 opacity-75"
            style={{
              borderColor: 'var(--border)',
              color: 'var(--text-muted)',
              background: 'var(--bg-card)',
            }}
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;
