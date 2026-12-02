import React, { useEffect, useRef, useState } from 'react';
import { FaArrowRight, FaCompass, FaDraftingCompass, FaCode, FaRocket } from 'react-icons/fa';
import { siteConfig } from '../config/siteConfig.js';
import { TiltCard } from './InteractiveEffects.jsx';

const STEP_ICONS = [FaCompass, FaDraftingCompass, FaCode, FaRocket];

const ProcessSection = ({ setActiveSection, scrollToSection }) => {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef(null);
  const stepRefs = useRef([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setActiveSection?.('process');
      },
      { threshold: 0.12 }
    );
    const el = sectionRef.current;
    if (el) obs.observe(el);
    return () => {
      if (el) obs.unobserve(el);
    };
  }, [setActiveSection]);

  useEffect(() => {
    const observers = stepRefs.current.map((el, idx) => {
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveStep(idx);
          }
        },
        {
          rootMargin: '-32% 0px -42% 0px',
          threshold: 0.15,
        }
      );
      obs.observe(el);
      return obs;
    });

    return () => {
      observers.forEach((o) => o?.disconnect());
    };
  }, []);

  const current = siteConfig.processSteps[activeStep] || siteConfig.processSteps[0];

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-16 sm:py-20 lg:py-24 overflow-hidden"
      style={{
        background: 'var(--bg-surface)',
        scrollMarginTop: '4rem',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-10 sm:mb-14 max-w-2xl">
          <span
            className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 rounded-full border-2 font-mono text-[11px] uppercase tracking-[0.14em] font-bold"
            style={{
              borderColor: 'var(--border-accent)',
              background: 'var(--bg-card)',
              color: 'var(--accent)',
              boxShadow: '0 3px 0 var(--bevel-lip), inset 0 1px 0 rgba(255,255,255,0.2)',
            }}
          >
            <FaCompass className="text-xs" />
            My Process
          </span>
          <h2
            className="font-display font-black text-[clamp(1.85rem,4.4vw,3.15rem)] leading-tight tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            From rough idea to live{' '}
            <span
              style={{
                background: 'linear-gradient(120deg, var(--accent), var(--accent-2))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              launch.
            </span>
          </h2>
          <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Explore each stage — click or scroll through the steps to inspect the workflow.
          </p>
        </div>

        {/* Pinned Split Layout */}
        <div className="grid lg:grid-cols-12 gap-6 xl:gap-10 items-start">
          {/* LEFT: Scrolling Steps */}
          <div className="lg:col-span-7 min-w-0 flex flex-col gap-4 sm:gap-5">
            {siteConfig.processSteps.map((step, idx) => {
              const lit = idx === activeStep;
              return (
                <div
                  key={step.step}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveStep(idx)}
                  className={`cursor-pointer rounded-2xl border-2 p-5 sm:p-7 transition-all duration-200 ${
                    lit ? 'lg:translate-x-1' : ''
                  }`}
                  style={{
                    background: lit ? 'var(--bg-card)' : 'var(--bg-base)',
                    borderColor: lit ? 'var(--border-accent)' : 'var(--border)',
                    opacity: lit ? 1 : 0.78,
                    boxShadow: lit
                      ? '0 6px 0 var(--bevel-lip), 0 16px 34px -8px var(--shadow-color), inset 0 1px 0 rgba(255,255,255,0.18)'
                      : '0 3px 0 var(--bevel-lip)',
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                    <span
                      className="font-mono text-xs font-extrabold px-3 py-1 rounded-xl border-2"
                      style={{
                        background: lit
                          ? 'linear-gradient(180deg, var(--accent-2) 0%, var(--accent) 100%)'
                          : 'var(--bg-surface)',
                        color: lit ? 'var(--text-on-accent)' : 'var(--text-muted)',
                        borderColor: lit ? 'var(--accent)' : 'var(--border)',
                        boxShadow: lit ? '0 3px 0 var(--bevel-accent)' : '0 2px 0 var(--bevel-lip)',
                      }}
                    >
                      Step {step.step}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider" style={{ color: lit ? 'var(--accent)' : 'var(--text-muted)' }}>
                      {step.title}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                    {step.headline}
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {step.detail}
                  </p>
                </div>
              );
            })}
          </div>

          {/* RIGHT: Sticky / Pinned 3D-Look Stage Box */}
          <div className="lg:col-span-5 min-w-0 lg:sticky lg:top-28">
            <TiltCard
              maxTilt={10}
              className="rounded-3xl border-2 overflow-hidden"
              style={{
                background: 'var(--bg-card)',
                borderColor: 'var(--border-accent)',
                boxShadow: '0 8px 0 var(--bevel-lip), 0 24px 55px -15px var(--shadow-color), inset 0 1.5px 0 rgba(255,255,255,0.2)',
              }}
            >
              <div
                aria-hidden="true"
                className="h-1 w-full"
                style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }}
              />
              <div className="p-4 sm:p-6">
              {/* Progress Step Pills */}
              <div className="flex items-center justify-between gap-2 mb-5">
                {siteConfig.processSteps.map((s, idx) => (
                  <button
                    key={s.step}
                    onClick={() => setActiveStep(idx)}
                    className="flex-1 py-1.5 rounded-xl font-mono text-[11px] font-extrabold transition-all border-2 active:translate-y-[2px]"
                    style={{
                      background: idx === activeStep
                        ? 'linear-gradient(180deg, var(--accent-2) 0%, var(--accent) 100%)'
                        : 'var(--bg-surface)',
                      color: idx === activeStep ? 'var(--text-on-accent)' : 'var(--text-muted)',
                      borderColor: idx === activeStep ? 'var(--accent)' : 'var(--border)',
                      boxShadow: idx === activeStep ? '0 3px 0 var(--bevel-accent)' : '0 2px 0 var(--bevel-lip)',
                    }}
                    aria-label={`View process step ${s.step}: ${s.title}`}
                  >
                    {s.step}
                  </button>
                ))}
              </div>

              <div
                className="w-full rounded-2xl border p-6"
                style={{
                  background: 'radial-gradient(circle at top left, var(--accent-subtle), var(--bg-surface) 80%)',
                  borderColor: 'var(--border)',
                }}
              >
                {(() => {
                  const StepIcon = STEP_ICONS[activeStep] || FaCompass;
                  return (
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className="w-14 h-14 rounded-2xl border flex items-center justify-center shadow-md"
                        style={{
                          background: 'var(--bg-card)',
                          borderColor: 'var(--border-accent)',
                          color: 'var(--accent)',
                        }}
                      >
                        <StepIcon className="text-2xl" />
                      </div>
                      <span
                        className="font-display text-5xl font-black opacity-20"
                        style={{ color: 'var(--accent)' }}
                      >
                        {current.step}
                      </span>
                    </div>
                  );
                })()}

                <p className="font-mono text-[11px] uppercase tracking-wider mb-1" style={{ color: 'var(--accent)' }}>
                  Active Stage · {current.title}
                </p>
                <h4 className="font-display text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                  {current.headline}
                </h4>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {current.detail}
                </p>
                {/* Stage Completion Progress Bar */}
                <div className="mt-5 pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
                  <div className="flex items-center justify-between font-mono text-[10px] mb-1.5" style={{ color: 'var(--text-muted)' }}>
                    <span>Workflow Progress</span>
                    <span style={{ color: 'var(--accent)' }}>{(activeStep + 1) * 25}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--bg-base)' }}>
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${(activeStep + 1) * 25}%`,
                        background: 'linear-gradient(90deg, var(--accent), var(--accent-2))',
                      }}
                    />
                  </div>
                </div>
              </div>
              </div>
            </TiltCard>
          </div>
        </div>

        {/* Next Action */}
        <div className="mt-12 flex justify-center lg:justify-start">
          <button
            onClick={() => scrollToSection?.('skills')}
            className="btn-secondary"
          >
            Inspect Tech Stack <FaArrowRight className="text-xs" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
