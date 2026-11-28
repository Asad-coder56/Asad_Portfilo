import React from 'react';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';
import { siteConfig } from '../config/siteConfig.js';
import { TiltCard } from './InteractiveEffects.jsx';

const Testimonials = () => {
  const testimonials = siteConfig.testimonials || [];
  if (testimonials.length === 0) return null;

  return (
    <section className="py-20" style={{ background: 'var(--bg-surface)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="mb-10">
          <span
            className="inline-flex items-center px-3.5 py-1.5 mb-3 rounded-full border font-mono text-[11px] uppercase tracking-widest font-semibold"
            style={{
              borderColor: 'var(--border-accent)',
              background: 'var(--accent-subtle)',
              color: 'var(--accent)',
            }}
          >
            Client Feedback
          </span>
          <h2 className="font-display text-3xl font-black" style={{ color: 'var(--text-primary)' }}>
            Trusted by Clients
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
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
              <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                {t.name}
              </div>
              <div className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                {t.role} {t.company ? `· ${t.company}` : ''}
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
