import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaArrowRight, FaLayerGroup, FaGlobe, FaMobileAlt,
  FaPenNib, FaShoppingBag, FaCheckCircle,
} from 'react-icons/fa';
import { siteConfig } from '../config/siteConfig.js';
import { TiltCard } from './InteractiveEffects.jsx';

const SHAPE_ICONS = {
  browser: FaGlobe,
  phone: FaMobileAlt,
  pen: FaPenNib,
  store: FaShoppingBag,
};

const ServicesSection = ({ setActiveSection, scrollToSection, onSelectNeed }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setActiveSection?.('services');
      },
      { threshold: 0.18 }
    );
    const el = sectionRef.current;
    if (el) obs.observe(el);
    return () => {
      if (el) obs.unobserve(el);
    };
  }, [setActiveSection]);

  const activeService = siteConfig.services[activeIndex] || siteConfig.services[0];

  const handleScopeService = (service) => {
    onSelectNeed?.(service.ideaValue);
    scrollToSection?.('contact');
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-16 sm:py-20 lg:py-24 overflow-hidden"
      style={{
        background: 'var(--bg-base)',
        scrollMarginTop: '4rem',
      }}
    >
      {/* Subtle Grid + Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div
          className="absolute -bottom-24 left-0 w-[520px] h-[520px] rounded-full opacity-45"
          style={{ background: 'radial-gradient(circle, var(--mesh-2) 0%, transparent 70%)' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-14">
          <div className="min-w-0">
            <span
              className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 rounded-full border-2 font-mono text-[11px] uppercase tracking-[0.14em] font-bold"
              style={{
                borderColor: 'var(--border-accent)',
                background: 'var(--bg-card)',
                color: 'var(--accent)',
                boxShadow: '0 3px 0 var(--bevel-lip), inset 0 1px 0 rgba(255,255,255,0.2)',
              }}
            >
              <FaLayerGroup className="text-xs" />
              Core Capabilities
            </span>
            <h2
              className="font-display font-black text-[clamp(1.85rem,4.4vw,3.15rem)] leading-tight tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              What I build to{' '}
              <span
                style={{
                  background: 'linear-gradient(120deg, var(--accent), var(--accent-2))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                ship &amp; scale.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Hover or tap any service below to inspect live project examples, core deliverables, and architecture focus.
          </p>
        </div>

        {/* Interactive Split Stage */}
        <div className="grid lg:grid-cols-12 gap-6 xl:gap-8 items-start">
          {/* LEFT: Interactive Service Rows */}
          <div className="lg:col-span-7 min-w-0 flex flex-col gap-3">
            {siteConfig.services.map((svc, idx) => {
              const isActive = idx === activeIndex;
              const RowIcon = SHAPE_ICONS[svc.shape] || FaLayerGroup;
              return (
                <div
                  key={svc.id}
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveIndex(idx);
                    }
                  }}
                  className="group relative rounded-2xl border-2 p-4 sm:p-6 transition-all duration-200 cursor-pointer overflow-hidden"
                  style={{
                    background: isActive ? 'var(--bg-card)' : 'var(--bg-surface)',
                    borderColor: isActive ? 'var(--border-accent)' : 'var(--border)',
                    boxShadow: isActive
                      ? '0 6px 0 var(--bevel-lip), 0 16px 34px -8px var(--shadow-color), inset 0 1px 0 rgba(255,255,255,0.18)'
                      : '0 3px 0 var(--bevel-lip)',
                  }}
                >
                  {/* Active side bar */}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-4 bottom-4 w-1 rounded-r-full"
                      style={{ background: 'linear-gradient(180deg, var(--accent), var(--accent-2))' }}
                    />
                  )}

                  <div className="flex items-start justify-between gap-3 sm:gap-4">
                    <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                      <span
                        className="font-mono text-xs font-extrabold px-2.5 py-1 rounded-xl border-2 mt-0.5 flex-shrink-0 transition-all"
                        style={{
                          borderColor: isActive ? 'var(--accent)' : 'var(--border)',
                          background: isActive
                            ? 'linear-gradient(180deg, var(--accent-2) 0%, var(--accent) 100%)'
                            : 'var(--bg-card)',
                          color: isActive ? 'var(--text-on-accent)' : 'var(--text-muted)',
                          boxShadow: isActive ? '0 3px 0 var(--bevel-accent)' : '0 2px 0 var(--bevel-lip)',
                        }}
                      >
                        {svc.number}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-base sm:text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                          {svc.title}
                        </h3>
                        <p className="text-sm mt-1 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                          {svc.summary}
                        </p>
                      </div>
                    </div>

                    <span
                      className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full border flex-shrink-0"
                      style={{
                        borderColor: isActive ? 'var(--border-accent)' : 'var(--border)',
                        background: isActive ? 'var(--accent-subtle)' : 'transparent',
                        color: isActive ? 'var(--accent)' : 'var(--text-muted)',
                      }}
                    >
                      <RowIcon className="text-[10px]" />
                      {svc.shortTag}
                    </span>
                  </div>

                  {/* Expanded Example Line & Deliverables */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div
                          className="mt-4 pt-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          style={{ borderColor: 'var(--border)' }}
                        >
                          <div className="min-w-0">
                            <p className="font-mono text-xs font-medium mb-2" style={{ color: 'var(--accent)' }}>
                              Example: {svc.example}
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              {svc.deliverables.map((d) => (
                                <span
                                  key={d}
                                  className="px-2.5 py-0.5 rounded-md font-mono text-[11px] border"
                                  style={{
                                    borderColor: 'var(--border)',
                                    background: 'var(--bg-surface)',
                                    color: 'var(--text-secondary)',
                                  }}
                                >
                                  {d}
                                </span>
                              ))}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleScopeService(svc);
                            }}
                            className="inline-flex items-center justify-center gap-1.5 font-mono text-xs font-extrabold whitespace-nowrap px-4 py-2 rounded-xl border transition-all hover:-translate-y-0.5 active:translate-y-[2px] w-full sm:w-auto flex-shrink-0"
                            style={{
                              borderColor: 'var(--accent)',
                              background: 'linear-gradient(180deg, var(--accent-2) 0%, var(--accent) 100%)',
                              color: 'var(--text-on-accent)',
                              boxShadow: '0 3px 0 var(--bevel-accent), inset 0 1px 0 rgba(255,255,255,0.28)',
                            }}
                          >
                            Start {svc.shortTag} Project <FaArrowRight className="text-[10px]" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* RIGHT: 3D-Look Interactive Browser Mockup Preview Box */}
          <div className="lg:col-span-5 min-w-0 lg:sticky lg:top-28">
            <TiltCard
              maxTilt={10}
              className="rounded-3xl border-2 overflow-hidden w-full"
              style={{
                background: 'var(--bg-card)',
                borderColor: 'var(--border-accent)',
                boxShadow: '0 8px 0 var(--bevel-lip), 0 26px 56px -14px var(--shadow-color), inset 0 1.5px 0 rgba(255,255,255,0.2)',
              }}
            >
              {/* Mockup Window Chrome Bar */}
              <div
                className="flex items-center justify-between gap-2 px-4 sm:px-5 py-3 border-b"
                style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
              >
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#ff5f57' }} />
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#febc2e' }} />
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#28c840' }} />
                </div>
                <span
                  className="font-mono text-[10px] px-3 py-0.5 rounded-full border truncate"
                  style={{
                    borderColor: 'var(--border)',
                    background: 'var(--bg-card)',
                    color: 'var(--text-muted)',
                  }}
                >
                  asad.dev/{activeService.shortTag.toLowerCase()}
                </span>
                <span
                  className="font-mono text-[10px] font-bold uppercase flex-shrink-0"
                  style={{ color: 'var(--accent)' }}
                >
                  {activeService.number}
                </span>
              </div>

              <div className="p-4 sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id}
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.98 }}
                    transition={{ duration: 0.22 }}
                    className="w-full rounded-2xl border p-5 sm:p-6"
                    style={{
                      background: 'radial-gradient(circle at top right, var(--accent-subtle), var(--bg-surface) 75%)',
                      borderColor: 'var(--border)',
                    }}
                  >
                    {(() => {
                      const IconComp = SHAPE_ICONS[activeService.shape] || FaLayerGroup;
                      return (
                        <div className="flex items-center justify-between gap-2 mb-5">
                          <div
                            className="w-14 h-14 rounded-2xl border flex items-center justify-center shadow-lg"
                            style={{
                              background: 'var(--bg-card)',
                              borderColor: 'var(--border-accent)',
                              color: 'var(--accent)',
                            }}
                          >
                            <IconComp className="text-2xl" />
                          </div>
                          <span
                            className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full border font-semibold"
                            style={{
                              borderColor: 'var(--border-accent)',
                              background: 'var(--accent-subtle)',
                              color: 'var(--accent)',
                            }}
                          >
                            Live Stack
                          </span>
                        </div>
                      );
                    })()}

                    <p className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                      {activeService.title}
                    </p>
                    <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-muted)' }}>
                      {activeService.summary}
                    </p>

                    <div className="space-y-2 mb-5">
                      {activeService.deliverables.map((d) => (
                        <div key={d} className="flex items-center gap-2 text-xs font-mono" style={{ color: 'var(--text-secondary)' }}>
                          <FaCheckCircle className="text-[11px] flex-shrink-0" style={{ color: 'var(--accent)' }} />
                          <span>{d}</span>
                        </div>
                      ))}
                    </div>

                    <div
                      className="pt-3.5 border-t flex flex-col gap-3"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      <p className="font-mono text-[11px] leading-relaxed" style={{ color: 'var(--accent)' }}>
                        {activeService.example}
                      </p>
                      <button
                        type="button"
                        onClick={() => handleScopeService(activeService)}
                        className="btn-primary w-full"
                      >
                        Request {activeService.shortTag} Quote <FaArrowRight className="text-xs" />
                      </button>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </TiltCard>
          </div>
        </div>

        {/* Natural next action */}
        <div className="mt-10 sm:mt-12 flex justify-center lg:justify-start">
          <button
            onClick={() => scrollToSection?.('process')}
            className="btn-secondary"
          >
            See How I Deliver <FaArrowRight className="text-xs" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
