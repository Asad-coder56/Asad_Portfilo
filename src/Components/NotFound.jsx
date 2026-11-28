import React from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaFolderOpen } from 'react-icons/fa';

const NotFound = () => {
  return (
    <section
      className="min-h-[82vh] flex items-center justify-center px-4 pt-28 pb-16 relative overflow-hidden"
      style={{ background: 'var(--bg-base)' }}
    >
      <div className="absolute inset-0 grid-pattern pointer-events-none" />

      <div
        className="relative z-10 max-w-xl w-full rounded-3xl border p-8 sm:p-12 text-center shadow-2xl"
        style={{
          background: 'var(--bg-card)',
          borderColor: 'var(--border-accent)',
          boxShadow: 'var(--shadow-glow)',
        }}
      >
        <div
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border font-mono text-[11px] uppercase tracking-widest mb-6"
          style={{
            borderColor: 'var(--border-accent)',
            background: 'var(--accent-subtle)',
            color: 'var(--accent)',
          }}
        >
          404 · Route Not Found
        </div>

        <h1
          className="font-display font-black text-6xl sm:text-7xl tracking-tighter mb-3"
          style={{ color: 'var(--accent)' }}
        >
          404
        </h1>

        <h2 className="text-xl sm:text-2xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
          Looks like this page took a wrong turn.
        </h2>

        <p className="text-sm leading-relaxed mb-8" style={{ color: 'var(--text-muted)' }}>
          The link might be outdated, or the page moved. Head back home or jump straight to our shipped work.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/" className="btn-primary w-full sm:w-auto">
            <FaHome className="text-xs" />
            Back to Home
          </Link>
          <Link to="/projects" className="btn-secondary w-full sm:w-auto">
            <FaFolderOpen className="text-xs" />
            View Our Work
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
