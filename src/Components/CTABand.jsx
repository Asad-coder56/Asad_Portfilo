import React from 'react';
import { FaArrowRight, FaWhatsapp } from 'react-icons/fa';
import { siteConfig } from '../config/siteConfig.js';
import { MagneticButton } from './InteractiveEffects.jsx';

const CTABand = ({ scrollToSection }) => {
  const prefilled = encodeURIComponent(
    "Hi Asad, I have an idea and would like to discuss a project."
  );

  return (
    <section
      aria-label="Start your project call to action"
      className="relative py-14 sm:py-20 overflow-hidden"
      style={{ background: 'var(--bg-surface)' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div
          className="relative rounded-3xl border-2 overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, var(--bg-card) 0%, var(--bg-base) 100%)',
            borderColor: 'var(--border-accent)',
            boxShadow: '0 8px 0 var(--bevel-lip), 0 24px 52px -12px var(--shadow-color), inset 0 1.5px 0 rgba(255,255,255,0.18)',
          }}
        >
          {/* Top gradient accent strip */}
          <div
            aria-hidden="true"
            className="h-1 w-full"
            style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }}
          />
          <div className="relative p-6 sm:p-10 lg:p-14">
            {/* Subtle grid & zero-blur dual ambient glow */}
            <div aria-hidden="true" className="absolute inset-0 grid-pattern opacity-45 pointer-events-none" />
            <div
              aria-hidden="true"
              className="absolute -right-24 -top-24 w-96 h-96 rounded-full pointer-events-none opacity-65"
              style={{ background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)' }}
            />
            <div
              aria-hidden="true"
              className="absolute -left-24 -bottom-24 w-80 h-80 rounded-full pointer-events-none opacity-55"
              style={{ background: 'radial-gradient(circle, var(--mesh-2) 0%, transparent 70%)' }}
            />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7 sm:gap-8">
              <div className="max-w-xl min-w-0">
                <span
                  className="inline-block font-mono text-[11px] uppercase tracking-[0.16em] font-semibold mb-3"
                  style={{ color: 'var(--accent)' }}
                >
                  Full Stack Development · Worldwide
                </span>
                <h2
                  className="font-display font-black text-[clamp(1.75rem,4.2vw,3rem)] leading-tight tracking-tight"
                  style={{ color: 'var(--text-primary)' }}
                >
                  Have an idea?{' '}
                  <span
                    style={{
                      background: 'linear-gradient(120deg, var(--accent), var(--accent-2))',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    Let&apos;s build it.
                  </span>
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  Tell me what you want to launch — website, SaaS product, mobile-ready app, or design overhaul.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3.5 flex-shrink-0 w-full sm:w-auto">
                <MagneticButton className="w-full sm:w-auto">
                  <button
                    onClick={() => scrollToSection?.('contact')}
                    className="btn-primary w-full sm:w-auto"
                  >
                    Start Your Project <FaArrowRight className="text-xs" />
                  </button>
                </MagneticButton>

                <MagneticButton className="w-full sm:w-auto">
                  <a
                    href={`${siteConfig.contact.whatsappUrl}?text=${prefilled}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary w-full sm:w-auto"
                  >
                    <FaWhatsapp className="text-base" style={{ color: '#22c55e' }} />
                    Chat on WhatsApp
                  </a>
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTABand;
