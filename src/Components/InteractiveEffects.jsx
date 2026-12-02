import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/* ── Top Scroll Progress Bar ─────────────────────────── */
export const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-[80] origin-left pointer-events-none"
      style={{
        scaleX,
        background: 'linear-gradient(90deg, var(--accent), var(--accent-2))',
        boxShadow: '0 0 12px var(--shadow-color)',
      }}
    />
  );
};

/* ── Magnetic Button Wrapper ─────────────────────────── */
export const MagneticButton = ({
  children,
  className = '',
  strength = 0.28,
  as = 'div',
  ...props
}) => {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const canMagnet = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    canMagnet.current = !reduced && fine && window.innerWidth >= 1024;
  }, []);

  const handleMove = (e) => {
    if (!canMagnet.current || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setOffset({
      x: (e.clientX - cx) * strength,
      y: (e.clientY - cy) * strength,
    });
  };

  const handleLeave = () => setOffset({ x: 0, y: 0 });

  const Component = as === 'span' ? motion.span : motion.div;

  return (
    <Component
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 18, mass: 0.5 }}
      className={`inline-block ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};

/* ── 3D Tilt + Glare Card (Zero-rerender RAF) ───────── */
export const TiltCard = ({
  children,
  className = '',
  style = {},
  maxTilt = 7,
  onClick,
  ...props
}) => {
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const enabledRef = useRef(false);
  const rafRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;
    enabledRef.current = !reduced && fine && window.innerWidth >= 1024;
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMove = (e) => {
    if (!enabledRef.current || !cardRef.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const px = (clientX - rect.left) / rect.width;
      const py = (clientY - rect.top) / rect.height;
      const ry = (px - 0.5) * maxTilt * 2;
      const rx = (0.5 - py) * maxTilt * 2;
      cardRef.current.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`;
      if (glareRef.current) {
        glareRef.current.style.opacity = '1';
        glareRef.current.style.background = `radial-gradient(circle 220px at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, var(--accent-glow), transparent 72%)`;
      }
    });
  };

  const handleLeave = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      className={`relative transition-transform duration-200 ease-out will-change-transform ${className}`}
      style={{
        ...style,
        transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)',
      }}
      {...props}
    >
      {/* Dynamic glare layer */}
      <div
        ref={glareRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-20"
        style={{ opacity: 0 }}
      />
      {children}
    </div>
  );
};

/* ── Smooth Section Band Transition ──────────────────── */
export const SectionTransition = ({ variant = 'wave', flip = false }) => {
  if (variant === 'band') {
    return (
      <div
        aria-hidden="true"
        className="relative h-14 w-full overflow-hidden pointer-events-none"
        style={{
          background: flip
            ? 'linear-gradient(to bottom, var(--bg-surface), var(--bg-base))'
            : 'linear-gradient(to bottom, var(--bg-base), var(--bg-surface))',
        }}
      >
        <div
          className="absolute inset-x-0 top-1/2 h-px"
          style={{
            background: 'linear-gradient(90deg, transparent, var(--border-accent), transparent)',
          }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden leading-none pointer-events-none"
      style={{ background: flip ? 'var(--bg-surface)' : 'var(--bg-base)' }}
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className="block w-full h-9 sm:h-12"
      >
        <path
          d={
            variant === 'angle'
              ? 'M0,56 L1440,8 L1440,56 Z'
              : 'M0,28 C360,64 1080,-8 1440,28 L1440,56 L0,56 Z'
          }
          fill={flip ? 'var(--bg-base)' : 'var(--bg-surface)'}
        />
      </svg>
    </div>
  );
};

/* ── Confetti / Geometric Shape Burst (Easter Egg) ───── */
export const ConfettiBurst = ({ burstKey, colors }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!burstKey) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);

    const palette = colors && colors.length > 0 ? colors : ['#2dd4bf', '#5eead4', '#e6f4f1', '#38bdf8'];
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight * 0.35;

    const particles = Array.from({ length: 70 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 70 + (Math.random() - 0.5) * 0.4;
      const speed = 4 + Math.random() * 10;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        size: 5 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        color: palette[i % palette.length],
        shape: i % 3,
        alpha: 1,
      };
    });

    let rafId;
    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      let alive = false;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.28;
        p.vx *= 0.99;
        p.rot += p.vRot;
        p.alpha -= 0.013;
        if (p.alpha > 0.02) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          if (p.shape === 0) {
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
          } else if (p.shape === 1) {
            ctx.beginPath();
            ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.moveTo(0, -p.size / 2);
            ctx.lineTo(p.size / 2, p.size / 2);
            ctx.lineTo(-p.size / 2, p.size / 2);
            ctx.closePath();
            ctx.fill();
          }
          ctx.restore();
        }
      }
      if (alive) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [burstKey, colors]);

  if (!burstKey) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[9995] pointer-events-none w-full h-full"
    />
  );
};
