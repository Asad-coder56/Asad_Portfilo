import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  FaArrowRight, FaQuoteLeft, FaStar,
  FaComments, FaClock, FaLifeRing, FaMapMarkerAlt, FaGraduationCap,
} from 'react-icons/fa';
import profileImg from '../assets/WhatsApp Image 2026-02-23 at 9.08.38 PM.jpeg';
import { siteConfig } from '../config/siteConfig.js';
import { TiltCard } from './InteractiveEffects.jsx';

const STATEMENT =
  "Great software does more than look sharp. As a Full Stack Developer, I build fast web platforms, clean apps, and AI-powered systems that drive real growth.";

const PILLAR_ICONS = [FaComments, FaClock, FaLifeRing];

const CORE_STACK = ['React · Vite', 'Node · Express', 'MySQL · Python AI'];

const ScrollWord = ({ word, index, total, progress }) => {
  const start = (index / total) * 0.72;
  const end = Math.min(1, start + 0.14);
  const opacity = useTransform(progress, [start, end], [0.22, 1]);
  const isHighlight =
    word.includes('Full') ||
    word.includes('Stack') ||
    word.includes('Developer,') ||
    word.includes('growth.');

  return (
    <motion.span
      style={{
        opacity,
        color: isHighlight ? 'var(--accent)' : 'var(--text-primary)',
      }}
      className="inline-block mr-[0.28em]"
    >
      {word}
    </motion.span>
  );
};

const AboutSection = ({ setActiveSection, scrollToSection }) => {
  const sectionRef = useRef(null);
  const statementRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: statementRef,
    offset: ['start 0.85', 'end 0.45'],
  });

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setActiveSection?.('about');
      },
      { threshold: 0.2 }
    );
    const el = sectionRef.current;
    if (el) obs.observe(el);
    return () => {
      if (el) obs.unobserve(el);
    };
  }, [setActiveSection]);

  const words = STATEMENT.split(' ');
  const hasStats = Array.isArray(siteConfig.stats) && siteConfig.stats.length > 0;
  const hasLogos = Array.isArray(siteConfig.clientLogos) && siteConfig.clientLogos.length > 0;
  const hasTestimonials = Array.isArray(siteConfig.testimonials) && siteConfig.testimonials.length > 0;

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-16 sm:py-20 lg:py-24 overflow-hidden"
      style={{
        background: 'var(--bg-surface)',
        scrollMarginTop: '4rem',
      }}
    >
      {/* Subtle Ambient Glow (0 blur cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full opacity-50"
        style={{ background: 'radial-gradient(circle, var(--mesh-1) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Eyebrow */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 sm:mb-10">
          <span
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border-2 font-mono text-[11px] uppercase tracking-[0.14em] font-bold"
            style={{
              borderColor: 'var(--border-accent)',
              background: 'var(--bg-card)',
              color: 'var(--accent)',
              boxShadow: '0 3px 0 var(--bevel-lip), inset 0 1px 0 rgba(255,255,255,0.2)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
            About &amp; Standards
          </span>
          <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
            {siteConfig.owner.roleTitle}
          </span>
        </div>

        {/* Word-by-Word Scroll Highlight Statement */}
        <div ref={statementRef} className="mb-12 sm:mb-16">
          <p className="font-display font-bold leading-[1.2] tracking-tight text-[clamp(1.45rem,3.4vw,2.85rem)] max-w-5xl">
            {words.map((w, idx) => (
              <ScrollWord
                key={`${w}-${idx}`}
                word={w}
                index={idx}
                total={words.length}
                progress={scrollYProgress}
              />
            ))}
          </p>
        </div>

        {/* Split Editorial Profile + Working Principles */}
        <div className="grid lg:grid-cols-12 gap-6 xl:gap-8 items-stretch">
          {/* Developer Profile Card */}
          <TiltCard
            maxTilt={7}
            className="lg:col-span-5 min-w-0 relative rounded-3xl border-2 overflow-hidden flex flex-col justify-between"
            style={{
              background: 'var(--bg-card)',
              borderColor: 'var(--border-accent)',
              boxShadow: '0 8px 0 var(--bevel-lip), 0 24px 50px -12px var(--shadow-color), inset 0 1.5px 0 rgba(255,255,255,0.2)',
            }}
          >
            {/* Top gradient accent strip */}
            <div
              aria-hidden="true"
              className="h-1 w-full"
              style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }}
            />

            <div className="p-5 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <img
                    src={profileImg}
                    alt={siteConfig.owner.fullName}
                    loading="lazy"
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover object-top border-2 flex-shrink-0 shadow-md"
                    style={{ borderColor: 'var(--accent)' }}
                  />
                  <div className="min-w-0">
                    <h2
                      className="text-base sm:text-xl font-bold leading-snug truncate"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {siteConfig.owner.fullName}
                    </h2>
                    <p className="font-mono text-xs font-semibold mt-0.5 truncate" style={{ color: 'var(--accent)' }}>
                      {siteConfig.owner.roleTitle}
                    </p>
                    <p
                      className="font-mono text-[11px] mt-1 inline-flex items-center gap-1.5"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <FaMapMarkerAlt className="text-[10px] flex-shrink-0" style={{ color: 'var(--accent)' }} />
                      {siteConfig.owner.location}
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                  Full-Stack Developer experienced at MRA Developers across production SaaS systems, payment
                  integrations, real-time messaging, and Python AI microservices.
                </p>

                <div
                  className="flex items-start gap-2 px-3.5 py-2.5 rounded-xl border mb-5"
                  style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
                >
                  <FaGraduationCap className="text-sm mt-0.5 flex-shrink-0" style={{ color: 'var(--accent)' }} />
                  <p className="font-mono text-[11px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {siteConfig.owner.educationHighlight}
                  </p>
                </div>

                {/* Core stack pills */}
                <div className="flex flex-wrap gap-2">
                  {CORE_STACK.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-xl border-2 font-mono text-[10.5px] font-bold"
                      style={{
                        background: 'var(--bg-surface)',
                        borderColor: 'var(--border)',
                        color: 'var(--accent)',
                        boxShadow: '0 2px 0 var(--bevel-lip)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className="mt-6 pt-4 border-t flex flex-wrap items-center justify-between gap-2"
                style={{ borderColor: 'var(--border)' }}
              >
                <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                  Need a technical partner?
                </span>
                <button
                  onClick={() => scrollToSection?.('services')}
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-bold hover:underline"
                  style={{ color: 'var(--accent)' }}
                >
                  Explore Services <FaArrowRight className="text-[10px]" />
                </button>
              </div>
            </div>
          </TiltCard>

          {/* Working Principles Grid */}
          <div className="lg:col-span-7 min-w-0 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3 gap-4">
            {siteConfig.howWeWork.map((item, idx) => {
              const PillarIcon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <TiltCard
                  key={item.title}
                  maxTilt={8}
                  className="relative min-w-0 rounded-2xl border-2 p-5 sm:p-6 flex flex-col justify-between overflow-hidden group"
                  style={{
                    background: 'var(--bg-card)',
                    borderColor: 'var(--border)',
                    boxShadow: '0 6px 0 var(--bevel-lip), 0 14px 28px -8px rgba(0,0,0,0.16), inset 0 1px 0 rgba(255,255,255,0.16)',
                  }}
                >
                  {/* Top glowing accent edge */}
                  <div
                    aria-hidden="true"
                    className="absolute top-0 inset-x-0 h-[2px] opacity-65 group-hover:opacity-100 transition-opacity"
                    style={{ background: 'linear-gradient(90deg, transparent, var(--accent), transparent)' }}
                  />

                  {/* Watermark Number */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-2 -top-3 font-display text-6xl sm:text-7xl font-black opacity-[0.06] select-none"
                    style={{ color: 'var(--accent)' }}
                  >
                    0{idx + 1}
                  </span>

                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <span
                        className="w-10 h-10 rounded-xl flex items-center justify-center border shadow-sm"
                        style={{
                          background: 'var(--accent-subtle)',
                          borderColor: 'var(--border-accent)',
                          color: 'var(--accent)',
                        }}
                      >
                        <PillarIcon className="text-sm" />
                      </span>
                      <span className="font-mono text-xs font-bold" style={{ color: 'var(--accent)' }}>
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="text-base font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {item.description}
                    </p>
                  </div>

                  <div
                    className="relative z-10 mt-5 h-1 w-12 rounded-full transition-all duration-300 group-hover:w-20"
                    style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }}
                  />
                </TiltCard>
              );
            })}
          </div>
        </div>

        {/* Config-Driven Verified Stats (Hidden when empty) */}
        {hasStats && (
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {siteConfig.stats.map((s) => (
              <div
                key={s.label}
                className="p-5 rounded-2xl border text-center"
                style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
              >
                <div className="text-3xl font-black" style={{ color: 'var(--accent)' }}>
                  {s.value}
                </div>
                <div className="text-xs font-mono mt-1" style={{ color: 'var(--text-muted)' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Config-Driven Client Logos (Hidden when empty) */}
        {hasLogos && (
          <div className="mt-10 pt-8 border-t" style={{ borderColor: 'var(--border)' }}>
            <p className="font-mono text-[11px] uppercase tracking-widest mb-4 text-center" style={{ color: 'var(--text-muted)' }}>
              Trusted By
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6">
              {siteConfig.clientLogos.map((logo) => (
                <div
                  key={logo.name}
                  className="px-4 py-2 rounded-xl border font-mono text-xs font-semibold"
                  style={{ borderColor: 'var(--border)', background: 'var(--bg-card)', color: 'var(--text-secondary)' }}
                >
                  {logo.name}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Config-Driven Verified Testimonials (Hidden when empty) */}
        {hasTestimonials && (
          <div className="mt-12 grid md:grid-cols-3 gap-5">
            {siteConfig.testimonials.map((t, i) => (
              <TiltCard
                key={`${t.name}-${i}`}
                className="p-6 rounded-2xl border"
                style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}
              >
                <FaQuoteLeft className="text-lg mb-3" style={{ color: 'var(--accent)' }} />
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                  &ldquo;{t.content}&rdquo;
                </p>
                {t.rating && (
                  <div className="flex gap-1 mb-3" style={{ color: 'var(--accent)' }}>
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <FaStar key={idx} className="text-xs" />
                    ))}
                  </div>
                )}
                <div className="text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                  {t.name}
                </div>
                <div className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                  {t.role} {t.company ? `· ${t.company}` : ''}
                </div>
              </TiltCard>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AboutSection;
