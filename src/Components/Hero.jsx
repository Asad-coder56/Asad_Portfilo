import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaGithub, FaLinkedin, FaEnvelope, FaArrowRight,
  FaMapMarkerAlt, FaCopy, FaCheck, FaTerminal,
  FaCode, FaRocket, FaStar,
} from 'react-icons/fa';
import profileImg from '../assets/WhatsApp Image 2026-02-23 at 9.08.38 PM.jpeg';
import { siteConfig } from '../config/siteConfig.js';
import { MagneticButton, TiltCard } from './InteractiveEffects.jsx';

/* ─── fade-up animation preset ─── */
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

/* ─── stat chips ─── */
const STATS = [
  { icon: FaRocket, value: '17', label: 'Projects' },
  { icon: FaStar,   value: siteConfig.owner.experienceYears, label: 'Yrs Exp' },
  { icon: FaCode,   value: 'MERN', label: '· AI' },
];

const ROLES = [siteConfig.owner.roleTitle, 'React Engineer', 'Node.js Expert', 'AI Systems Builder'];

const Hero = ({ setActiveSection, scrollToSection, selectedNeed, onSelectNeed }) => {
  const [copied, setCopied] = useState(false);
  const [typedText, setTypedText] = useState('');
  const sectionRef = useRef(null);

  /* ── typewriter for role title ── */
  const roleRef = useRef(0);
  const charRef = useRef(0);
  const dirRef  = useRef(1); // 1 = typing, -1 = deleting
  const timerRef = useRef(null);

  useEffect(() => {
    let active = true;
    const tick = () => {
      if (!active) return;
      const role = ROLES[roleRef.current];
      if (dirRef.current === 1) {
        charRef.current += 1;
        setTypedText(role.slice(0, charRef.current));
        if (charRef.current === role.length) {
          dirRef.current = -1;
          timerRef.current = setTimeout(tick, 1800);
          return;
        }
      } else {
        charRef.current -= 1;
        setTypedText(role.slice(0, charRef.current));
        if (charRef.current === 0) {
          roleRef.current = (roleRef.current + 1) % ROLES.length;
          dirRef.current = 1;
        }
      }
      timerRef.current = setTimeout(tick, dirRef.current === 1 ? 55 : 32);
    };
    timerRef.current = setTimeout(tick, 450);
    return () => {
      active = false;
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  /* ── intersection observer ── */
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setActiveSection('home'); },
      { threshold: 0.25 }
    );
    const el = sectionRef.current;
    if (el) obs.observe(el);
    return () => { if (el) obs.unobserve(el); };
  }, [setActiveSection]);

  const handleCopyConfig = () => {
    navigator.clipboard.writeText(
      `const builder = { name: "${siteConfig.owner.fullName}", role: "${siteConfig.owner.roleTitle}", stack: ["React.js", "Node.js", "MySQL", "Python"] };`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const socials = [
    { icon: FaGithub,   url: siteConfig.socials.github,   label: 'GitHub' },
    { icon: FaLinkedin, url: siteConfig.socials.linkedin,  label: 'LinkedIn' },
    { icon: FaEnvelope, url: siteConfig.socials.email,     label: 'Email' },
  ];

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20 sm:pt-24 pb-12 sm:pb-14"
    >
      {/* ── Zero-Lag Studio Architectural Background ── */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* 1. Pure CSS multi-stop studio lighting (0 GPU blur cost) */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse 60% 55% at 76% 36%, var(--accent-strong) 0%, var(--accent-glow) 30%, transparent 68%),
              radial-gradient(ellipse 48% 45% at 14% 22%, var(--accent-subtle) 0%, transparent 62%),
              radial-gradient(ellipse 55% 50% at 85% 88%, var(--mesh-2) 0%, transparent 65%)
            `,
          }}
        />

        {/* 2. Crisp architectural blueprint grid with radial fade */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, var(--border) 1px, transparent 1px),
              linear-gradient(to bottom, var(--border) 1px, transparent 1px)
            `,
            backgroundSize: '56px 56px',
            opacity: 0.55,
            WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 40%, #000 30%, transparent 95%)',
            maskImage: 'radial-gradient(ellipse 85% 75% at 50% 40%, #000 30%, transparent 95%)',
          }}
        />

        {/* 3. Perspective 3D horizon grid at the base of the Hero */}
        <div
          className="absolute inset-x-0 bottom-0 h-[40%] overflow-hidden opacity-45"
          style={{
            WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 55%, transparent 100%)',
            maskImage: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 55%, transparent 100%)',
          }}
        >
          <div
            className="w-full h-[200%] origin-bottom"
            style={{
              backgroundImage: `
                linear-gradient(to right, var(--border-accent) 1px, transparent 1px),
                linear-gradient(to bottom, var(--border-accent) 1px, transparent 1px)
              `,
              backgroundSize: '64px 48px',
              transform: 'perspective(520px) rotateX(64deg) translateY(-10%)',
            }}
          />
        </div>

        {/* 4. CSS-only rotating orbital compass behind right showcase (desktop only, 0 JS overhead) */}
        <div className="hidden lg:flex items-center justify-center absolute top-1/2 right-[7%] -translate-y-1/2 w-[540px] h-[540px]">
          <svg
            viewBox="0 0 500 500"
            className="w-full h-full opacity-55 hero-spin-slow will-change-transform"
          >
            <circle
              cx="250"
              cy="250"
              r="238"
              fill="none"
              stroke="var(--border-accent)"
              strokeWidth="1"
              strokeDasharray="6 10"
            />
            <circle
              cx="250"
              cy="250"
              r="190"
              fill="none"
              stroke="var(--border)"
              strokeWidth="1"
            />
            <circle cx="250" cy="12" r="4" fill="var(--accent)" />
            <circle cx="250" cy="488" r="3" fill="var(--accent-2)" opacity="0.75" />
          </svg>

          <svg
            viewBox="0 0 500 500"
            className="absolute inset-0 w-full h-full opacity-35 hero-spin-rev will-change-transform"
          >
            <circle
              cx="250"
              cy="250"
              r="146"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="1"
              strokeDasharray="24 14 4 14"
            />
          </svg>
        </div>

        {/* 5. Architectural corner crosshairs */}
        <span className="hidden md:block absolute top-24 left-8 font-mono text-xs opacity-25" style={{ color: 'var(--accent)' }}>+</span>
        <span className="hidden md:block absolute top-24 right-8 font-mono text-xs opacity-25" style={{ color: 'var(--accent)' }}>+</span>

        {/* 6. Bottom horizon hairline */}
        <div
          className="absolute bottom-0 inset-x-0 h-px opacity-80"
          style={{ background: 'linear-gradient(90deg, transparent 5%, var(--border-accent) 50%, transparent 95%)' }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-12 items-center">

          {/* ═══════════════════════════════════════════════
              LEFT — Headline, description, CTAs
          ═══════════════════════════════════════════════ */}
          <div className="lg:col-span-7 min-w-0 flex flex-col items-start text-left">

            {/* 3D Availability badge */}
            <motion.div {...fadeUp(0)} className="mb-4 max-w-full">
              <span
                className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full font-mono text-[10px] sm:text-[11px] tracking-[0.06em] sm:tracking-[0.08em] uppercase font-bold border-2 max-w-full"
                style={{
                  borderColor: 'var(--border-accent)',
                  background: 'var(--bg-card)',
                  color: 'var(--accent)',
                  boxShadow: '0 3px 0 var(--bevel-lip), inset 0 1px 0 rgba(255,255,255,0.2)',
                }}
              >
                <span className="relative flex h-2 w-2 flex-shrink-0">
                  <span
                    className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                    style={{ background: 'var(--accent)' }}
                  />
                  <span
                    className="relative inline-flex h-2 w-2 rounded-full"
                    style={{ background: 'var(--accent)' }}
                  />
                </span>
                <span className="truncate">{siteConfig.owner.availabilityBadge}</span>
              </span>
            </motion.div>

            {/* ── Main headline ── */}
            <motion.h1
              {...fadeUp(0.08)}
              className="font-display font-black tracking-tight leading-[1.06] text-[clamp(1.95rem,5vw,4.2rem)] mb-3.5 w-full"
              style={{ color: 'var(--text-primary)' }}
            >
              Building{' '}
              <span
                className="relative inline-block"
                style={{
                  background: 'linear-gradient(120deg, var(--accent), var(--accent-2))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                digital products
                <motion.span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full"
                  style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }}
                  initial={{ scaleX: 0, originX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
              <br />
              that{' '}
              <span style={{ color: 'var(--text-primary)' }}>scale &amp; grow.</span>
            </motion.h1>

            {/* Typewriter role */}
            <motion.div {...fadeUp(0.16)} className="mb-5 h-7 flex items-center">
              <span
                className="font-mono text-sm sm:text-base font-semibold tracking-wide"
                style={{ color: 'var(--accent)' }}
              >
                {typedText}
                <span
                  className="inline-block w-[2px] h-[1em] ml-[1px] align-middle animate-pulse"
                  style={{ background: 'var(--accent)' }}
                />
              </span>
            </motion.div>

            {/* Bio */}
            <motion.p
              {...fadeUp(0.22)}
              className="max-w-xl w-full mb-6 text-[14.5px] sm:text-[15px] leading-relaxed"
              style={{ color: 'var(--text-muted)' }}
            >
              I&apos;m{' '}
              <strong className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                {siteConfig.owner.fullName}
              </strong>{' '}
              — Full-Stack Developer with{' '}
              <span className="font-semibold" style={{ color: 'var(--accent)' }}>2+ years</span>{' '}
              shipping live React, Node.js, MySQL &amp; Python AI platforms. Based in{' '}
              <span className="inline-flex items-center gap-1 font-medium" style={{ color: 'var(--text-primary)' }}>
                <FaMapMarkerAlt className="text-xs" style={{ color: 'var(--accent)' }} />
                {siteConfig.owner.location}.
              </span>
            </motion.p>

            {/* CTAs */}
            <motion.div
              {...fadeUp(0.28)}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-6 w-full sm:w-auto"
            >
              <MagneticButton className="w-full sm:w-auto">
                <button
                  onClick={() => scrollToSection('contact')}
                  className="btn-primary w-full sm:w-auto shadow-xl"
                >
                  Get a Free Consultation
                  <FaArrowRight className="text-xs" />
                </button>
              </MagneticButton>
              <MagneticButton className="w-full sm:w-auto">
                <button
                  onClick={() => scrollToSection('projects')}
                  className="btn-secondary w-full sm:w-auto"
                >
                  View My Work
                </button>
              </MagneticButton>
            </motion.div>

            {/* 3D Quick project idea widget */}
            <motion.div
              {...fadeUp(0.34)}
              className="w-full max-w-xl min-w-0 rounded-2xl border-2 mb-6 overflow-hidden"
              style={{
                background: 'var(--bg-card)',
                borderColor: 'var(--border)',
                boxShadow: '0 6px 0 var(--bevel-lip), 0 18px 34px -10px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.16)',
              }}
            >
              {/* Widget header bar */}
              <div
                className="flex items-center justify-between px-4 py-2.5 border-b"
                style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ background: '#ff5f57' }} />
                  <span className="w-2 h-2 rounded-full" style={{ background: '#febc2e' }} />
                  <span className="w-2 h-2 rounded-full" style={{ background: '#28c840' }} />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest" style={{ color: 'var(--text-faint)' }}>
                  quick-project-idea.js
                </span>
                {selectedNeed && (
                  <button
                    onClick={() => scrollToSection('contact')}
                    className="font-mono text-[10px] font-bold flex items-center gap-1 hover:underline"
                    style={{ color: 'var(--accent)' }}
                  >
                    Pre-filled ↓
                  </button>
                )}
              </div>

              <div className="px-4 py-4">
                <p className="font-mono text-[11px] mb-3" style={{ color: 'var(--text-muted)' }}>
                  <span style={{ color: 'var(--accent)' }}>// </span>What do you need?
                </p>
                <div className="flex flex-wrap gap-2">
                  {siteConfig.projectIdeaOptions.map((opt) => {
                    const active = selectedNeed === opt.id;
                    return (
                      <motion.button
                        key={opt.id}
                        whileTap={{ scale: 0.94 }}
                        whileHover={{ y: -2 }}
                        onClick={() => onSelectNeed?.(opt.id)}
                        className="px-3.5 py-1.5 rounded-xl font-mono text-[11px] font-bold border-2 transition-all active:translate-y-[2px]"
                        style={{
                          background: active
                            ? 'linear-gradient(180deg, var(--accent-2) 0%, var(--accent) 100%)'
                            : 'var(--bg-surface)',
                          color: active ? 'var(--text-on-accent)' : 'var(--text-secondary)',
                          borderColor: active ? 'var(--accent)' : 'var(--border)',
                          boxShadow: active
                            ? '0 3px 0 var(--bevel-accent), inset 0 1px 0 rgba(255,255,255,0.3)'
                            : '0 3px 0 var(--bevel-lip), inset 0 1px 0 rgba(255,255,255,0.12)',
                        }}
                      >
                        {opt.label}
                      </motion.button>
                    );
                  })}
                </div>
                {selectedNeed && (
                  <p className="mt-3 text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                    <span style={{ color: 'var(--accent)' }}>→ </span>
                    {siteConfig.projectIdeaOptions.find((o) => o.id === selectedNeed)?.hint}{' '}
                    <button
                      onClick={() => scrollToSection('contact')}
                      className="ml-1 underline font-bold"
                      style={{ color: 'var(--accent)' }}
                    >
                      Continue →
                    </button>
                  </p>
                )}
              </div>
            </motion.div>

            {/* Socials + Stats row */}
            <motion.div {...fadeUp(0.4)} className="flex flex-wrap items-center gap-3.5 sm:gap-5 w-full">
              <div className="flex items-center gap-2">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-9 h-9 rounded-xl border-2 flex items-center justify-center transition-all hover:-translate-y-0.5 active:translate-y-[2px]"
                    style={{
                      borderColor: 'var(--border)',
                      background: 'var(--bg-card)',
                      color: 'var(--text-primary)',
                      boxShadow: '0 3px 0 var(--bevel-lip), inset 0 1px 0 rgba(255,255,255,0.16)',
                    }}
                  >
                    <s.icon className="text-sm" />
                  </a>
                ))}
              </div>

              <div className="h-6 w-px hidden sm:block" style={{ background: 'var(--border)' }} />

              {/* Stat chips */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                {STATS.map((st) => (
                  <div
                    key={st.label}
                    className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl border-2"
                    style={{
                      background: 'var(--bg-card)',
                      borderColor: 'var(--border-accent)',
                      boxShadow: '0 3px 0 var(--bevel-lip), inset 0 1px 0 rgba(255,255,255,0.16)',
                    }}
                  >
                    <st.icon className="text-[10px] flex-shrink-0" style={{ color: 'var(--accent)' }} />
                    <span className="font-mono text-[11px] font-black" style={{ color: 'var(--text-primary)' }}>
                      {st.value}
                    </span>
                    <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                      {st.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ═══════════════════════════════════════════════
              RIGHT — 3D profile card + code card
          ═══════════════════════════════════════════════ */}
          <motion.div
            {...fadeUp(0.1)}
            className="lg:col-span-5 min-w-0 relative flex flex-col items-center lg:items-end gap-5 w-full"
          >
            {/* Pure gradient halo behind card (0 blur cost) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-12 rounded-full opacity-55"
              style={{
                background: 'radial-gradient(circle, var(--accent-glow) 0%, var(--mesh-2) 45%, transparent 72%)',
              }}
            />

            {/* ── 3D Sculpted Profile Card ── */}
            <TiltCard
              maxTilt={12}
              className="relative w-full max-w-[420px] rounded-3xl border-2 overflow-hidden"
              style={{
                background: 'var(--bg-card)',
                borderColor: 'var(--border-accent)',
                boxShadow: '0 8px 0 var(--bevel-lip), 0 28px 56px -14px var(--shadow-color), inset 0 1.5px 0 rgba(255,255,255,0.22)',
              }}
            >
              {/* Card top gradient strip */}
              <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{
                  background: 'linear-gradient(90deg, var(--accent), var(--accent-2))',
                }}
              />

              <div className="p-5 sm:p-6 pt-6">
                {/* Card meta row */}
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border font-mono text-[10px] uppercase tracking-wider font-bold"
                    style={{
                      background: 'var(--accent-subtle)',
                      borderColor: 'var(--border-accent)',
                      color: 'var(--accent)',
                    }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--accent)' }} />
                    Available Now
                  </span>
                  <span
                    className="font-mono text-[10px] px-2.5 py-1 rounded-full border"
                    style={{
                      borderColor: 'var(--border)',
                      background: 'var(--bg-surface)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    2+ Yrs · 17 Projects
                  </span>
                </div>

                {/* Layered profile photo frame */}
                <div className="relative mx-auto w-44 h-44 sm:w-52 sm:h-52 mb-5">
                  {/* Back layer */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-3xl rotate-6 border"
                    style={{ borderColor: 'var(--accent)', background: 'var(--accent-subtle)', opacity: 0.55 }}
                  />
                  {/* Mid layer */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 rounded-3xl -rotate-3 border"
                    style={{ borderColor: 'var(--border-accent)', background: 'var(--bg-surface)', opacity: 0.75 }}
                  />
                  {/* Photo */}
                  <img
                    src={profileImg}
                    alt={siteConfig.owner.fullName}
                    className="relative z-10 w-full h-full rounded-3xl object-cover object-top border-2 shadow-2xl"
                    style={{ borderColor: 'var(--accent)' }}
                  />
                  {/* 3D Floating Corner Badges */}
                  <div
                    className="absolute z-20 -top-2 -left-2 px-2.5 py-1 rounded-xl border-2 font-mono text-[9px] font-black uppercase tracking-wide"
                    style={{
                      background: 'var(--bg-card)',
                      color: 'var(--accent)',
                      borderColor: 'var(--border-accent)',
                      boxShadow: '0 3px 0 var(--bevel-lip)',
                    }}
                  >
                    17 Shipped
                  </div>
                  <div
                    className="absolute z-20 -bottom-2 -right-2 px-2.5 py-1 rounded-xl font-mono text-[9px] font-black uppercase tracking-wide"
                    style={{
                      background: 'linear-gradient(180deg, var(--accent-2) 0%, var(--accent) 100%)',
                      color: 'var(--text-on-accent)',
                      border: '2px solid var(--bg-card)',
                      boxShadow: '0 4px 0 var(--bevel-accent), 0 8px 16px var(--shadow-color)',
                    }}
                  >
                    MERN·AI
                  </div>
                </div>

                {/* Identity footer */}
                <div
                  className="flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border"
                  style={{
                    background: 'var(--bg-surface)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <div className="min-w-0">
                    <p className="text-sm font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                      {siteConfig.owner.fullName}
                    </p>
                    <p className="text-[11px] font-mono truncate" style={{ color: 'var(--accent)' }}>
                      {siteConfig.owner.roleTitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    {socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="w-7 h-7 rounded-lg border flex items-center justify-center transition-all hover:scale-110"
                        style={{
                          borderColor: 'var(--border)',
                          background: 'var(--bg-card)',
                          color: 'var(--text-muted)',
                        }}
                      >
                        <s.icon className="text-[11px]" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </TiltCard>

            {/* ── 3D Code identity card ── */}
            <TiltCard
              maxTilt={6}
              className="w-full max-w-[420px] rounded-2xl border-2 overflow-hidden"
              style={{
                background: 'var(--bg-card)',
                borderColor: 'var(--border)',
                boxShadow: '0 6px 0 var(--bevel-lip), 0 18px 34px -10px rgba(0,0,0,0.22), inset 0 1px 0 rgba(255,255,255,0.16)',
              }}
            >
              {/* Chrome bar */}
              <div
                className="flex items-center justify-between px-4 py-2.5 border-b"
                style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
              >
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#ff5f57' }} />
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#febc2e' }} />
                    <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#28c840' }} />
                  </div>
                  <span className="font-mono text-[10px] ml-1 flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                    <FaTerminal className="text-[9px]" style={{ color: 'var(--accent)' }} />
                    developer.config.js
                  </span>
                </div>
                <button
                  onClick={handleCopyConfig}
                  aria-label="Copy config"
                  className="flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded border transition-all hover:scale-105"
                  style={{
                    color: 'var(--accent)',
                    borderColor: 'var(--border-accent)',
                    background: 'var(--accent-subtle)',
                  }}
                >
                  {copied ? <FaCheck className="text-[9px]" /> : <FaCopy className="text-[9px]" />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>

              {/* Code body */}
              <div
                className="px-4 py-3.5 font-mono text-[11px] sm:text-[11.5px] leading-relaxed overflow-x-auto"
                style={{ color: 'var(--text-secondary)' }}
              >
                <div className="whitespace-nowrap">
                  <span style={{ color: 'var(--text-faint)' }}>1  </span>
                  <span style={{ color: 'var(--accent)' }}>const</span>{' '}
                  <span style={{ color: 'var(--text-primary)' }}>builder</span>{' '}
                  <span style={{ color: 'var(--text-muted)' }}>=</span>{' '}
                  <span style={{ color: 'var(--text-secondary)' }}>{'{'}</span>
                </div>
                <div className="whitespace-nowrap">
                  <span style={{ color: 'var(--text-faint)' }}>2  </span>
                  {'  '}<span style={{ color: 'var(--accent-2)' }}>name</span>
                  <span style={{ color: 'var(--text-muted)' }}>:</span>{' '}
                  <span style={{ color: 'var(--accent)' }}>&quot;{siteConfig.owner.shortName} Shah&quot;</span>,
                </div>
                <div className="whitespace-nowrap">
                  <span style={{ color: 'var(--text-faint)' }}>3  </span>
                  {'  '}<span style={{ color: 'var(--accent-2)' }}>role</span>
                  <span style={{ color: 'var(--text-muted)' }}>:</span>{' '}
                  <span style={{ color: 'var(--accent)' }}>&quot;{siteConfig.owner.roleTitle}&quot;</span>,
                </div>
                <div className="whitespace-nowrap">
                  <span style={{ color: 'var(--text-faint)' }}>4  </span>
                  {'  '}<span style={{ color: 'var(--accent-2)' }}>stack</span>
                  <span style={{ color: 'var(--text-muted)' }}>:</span>{' '}
                  <span style={{ color: 'var(--accent)' }}>&quot;React · Node · MySQL · AI&quot;</span>
                </div>
                <div className="whitespace-nowrap">
                  <span style={{ color: 'var(--text-faint)' }}>5  </span>
                  <span style={{ color: 'var(--text-secondary)' }}>{'};'}</span>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </div>

      {/* ── Scroll hint ── */}
      <button
        onClick={() => scrollToSection('about')}
        aria-label="Scroll to explore"
        className="mt-12 mx-auto flex flex-col items-center gap-2 group"
      >
        <span
          className="font-mono text-[10px] uppercase tracking-[0.22em] group-hover:opacity-80 transition-opacity"
          style={{ color: 'var(--text-faint)' }}
        >
          Scroll to explore
        </span>
        <div
          className="w-[1.5px] h-10 overflow-hidden relative rounded-full"
          style={{ background: 'var(--border-muted)' }}
        >
          <motion.div
            className="w-full h-1/2 rounded-full"
            style={{ background: 'linear-gradient(to bottom, transparent, var(--accent))' }}
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </button>
    </section>
  );
};

export default Hero;
