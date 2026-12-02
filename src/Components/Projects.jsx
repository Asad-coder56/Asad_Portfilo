import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaFolder, FaGithub, FaExternalLinkAlt, FaSearch,
  FaArrowRight, FaShareAlt, FaCheck
} from 'react-icons/fa';
import { TiltCard } from './InteractiveEffects.jsx';
import ProjectPreviewMockup from './ProjectPreviewMockup.jsx';

const filterTabs = ['All', 'Full Stack', 'Frontend', 'AI/ML'];

const Projects = ({ setActiveSection, scrollToSection, projects = [], isStandalone = false }) => {
  const sectionRef = useRef(null);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [showAll, setShowAll] = useState(isStandalone);
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setActiveSection?.('projects');
      },
      { threshold: 0.08 }
    );
    const el = sectionRef.current;
    if (el) obs.observe(el);
    return () => {
      if (el) obs.unobserve(el);
    };
  }, [setActiveSection]);

  const filtered = projects.filter((p) => {
    const matchesCategory = filter === 'All' ? true : p.category === filter;
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      (p.description && p.description.toLowerCase().includes(q)) ||
      (p.ownership && p.ownership.toLowerCase().includes(q)) ||
      (p.tech && p.tech.some((t) => t.toLowerCase().includes(q)));
    return matchesCategory && matchesSearch;
  });

  const displayedProjects = showAll ? filtered : filtered.slice(0, 6);

  const handleCopyShare = (project, e) => {
    e.preventDefault();
    e.stopPropagation();
    const url = `${window.location.origin}/projects/${project.slug || project.id}`;
    navigator.clipboard?.writeText(url);
    setCopiedId(project.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`relative py-16 sm:py-20 lg:py-24 overflow-hidden transition-colors duration-500 ${isStandalone ? 'pt-28 sm:pt-32' : ''}`}
      style={{
        background: 'var(--bg-surface)',
        scrollMarginTop: '4rem',
      }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div className="min-w-0">
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 rounded-full font-mono text-[11px] tracking-[0.14em] uppercase font-bold border-2"
              style={{
                borderColor: 'var(--border-accent)',
                background: 'var(--bg-card)',
                color: 'var(--accent)',
                boxShadow: '0 3px 0 var(--bevel-lip), inset 0 1px 0 rgba(255,255,255,0.2)',
              }}
            >
              <FaFolder className="text-xs" />
              Shipped Work
            </div>

            <h2 className="font-display text-[clamp(1.85rem,4.4vw,3.15rem)] font-black leading-tight tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Real Projects.{' '}
              <span
                style={{
                  background: 'linear-gradient(120deg, var(--accent), var(--accent-2))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Live Results.
              </span>
            </h2>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {projects.length} production web applications and AI systems built with React, Node.js, MySQL, MongoDB, and Python FastAPI.
            </p>
          </div>

          {/* Search */}
          <div className="relative flex-shrink-0 w-full sm:w-64">
            <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs" style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search stack or project..."
              aria-label="Search projects"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl font-mono text-xs outline-none border-2"
              style={{
                background: 'var(--bg-card)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
                boxShadow: '0 3px 0 var(--bevel-lip)',
              }}
            />
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-4 border-b" style={{ borderColor: 'var(--border)' }}>
          <div className="flex flex-wrap items-center gap-2">
            {filterTabs.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  onClick={() => {
                    setFilter(f);
                    if (!isStandalone) setShowAll(false);
                  }}
                  className="px-4 py-2 rounded-xl font-mono text-xs font-extrabold transition-all border-2 active:translate-y-[2px]"
                  style={{
                    background: active
                      ? 'linear-gradient(180deg, var(--accent-2) 0%, var(--accent) 100%)'
                      : 'var(--bg-card)',
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                    color: active ? 'var(--text-on-accent)' : 'var(--text-secondary)',
                    boxShadow: active ? '0 3px 0 var(--bevel-accent)' : '0 3px 0 var(--bevel-lip)',
                  }}
                >
                  {f}
                </button>
              );
            })}
          </div>

          <div className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
            Showing <strong style={{ color: 'var(--accent)' }}>{displayedProjects.length}</strong> of {filtered.length}
          </div>
        </div>

        {/* Projects Grid */}
        {displayedProjects.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedProjects.map((project, idx) => (
              <TiltCard
                key={project.id}
                data-cursor="view"
                maxTilt={8}
                className="group relative min-w-0 flex flex-col rounded-2xl border-2 overflow-hidden"
                style={{
                  background: 'var(--bg-card)',
                  borderColor: 'var(--border)',
                  boxShadow: '0 6px 0 var(--bevel-lip), 0 18px 34px -10px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.16)',
                }}
              >
                {/* 3D Top Gradient Accent Ribbon */}
                <div
                  aria-hidden="true"
                  className="h-[3px] w-full opacity-80 group-hover:opacity-100 transition-opacity"
                  style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }}
                />

                {/* 3D Project Visual Showcase */}
                <Link
                  to={`/projects/${project.slug || project.id}`}
                  className="relative block aspect-[16/9] w-full overflow-hidden border-b"
                  style={{ background: 'var(--bg-base)', borderColor: 'var(--border)' }}
                >
                  <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]">
                    <ProjectPreviewMockup project={project} />
                  </div>

                  {/* Subtle top/bottom vignette */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'linear-gradient(180deg, rgba(0,0,0,0.03) 0%, transparent 50%, rgba(0,0,0,0.12) 100%)',
                    }}
                  />
                </Link>

                {/* Title & Badges Band */}
                <div
                  className="relative px-5 pt-4 pb-3.5 border-b"
                  style={{ background: 'var(--bg-base)', borderColor: 'var(--border)' }}
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span
                        className="text-[10px] font-mono font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full border flex-shrink-0"
                        style={{
                          color: 'var(--accent)',
                          borderColor: 'var(--border-accent)',
                          background: 'var(--accent-subtle)',
                        }}
                      >
                        {project.category}
                      </span>
                      {project.ownership && (
                        <span
                          className="text-[10px] font-mono px-2.5 py-0.5 rounded-full border truncate max-w-[155px]"
                          style={{
                            borderColor: 'var(--border)',
                            background: 'var(--bg-surface)',
                            color: 'var(--text-muted)',
                          }}
                          title={project.ownership}
                        >
                          {project.ownership}
                        </span>
                      )}
                    </div>
                    <span
                      aria-hidden="true"
                      className="font-display text-sm font-black opacity-40 flex-shrink-0 select-none"
                      style={{ color: 'var(--accent)' }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>
                    {project.title}
                  </h3>
                  <p className="text-xs mt-1 line-clamp-1 font-mono" style={{ color: 'var(--text-muted)' }}>
                    {project.subtitle}
                  </p>
                </div>

                {/* Body */}
                <div className="flex flex-col flex-1 p-5">
                  {project.role && (
                    <div className="text-[11px] font-mono font-semibold mb-2" style={{ color: 'var(--accent)' }}>
                      Role: {project.role}
                    </div>
                  )}

                  <p className="text-[13px] leading-relaxed mb-5 line-clamp-3 flex-1" style={{ color: 'var(--text-muted)' }}>
                    {project.description}
                  </p>

                  {/* Tech Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {(project.tech || []).slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 text-[11px] font-mono rounded-lg border"
                        style={{
                          background: 'var(--bg-surface)',
                          borderColor: 'var(--border)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        {t}
                      </span>
                    ))}
                    {project.tech && project.tech.length > 4 && (
                      <span className="px-2 py-1 text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
                        +{project.tech.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Footer Actions */}
                  <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
                    <Link
                      to={`/projects/${project.slug || project.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold font-mono hover:underline"
                      style={{ color: 'var(--accent)' }}
                    >
                      Case Study <FaArrowRight className="text-[10px]" />
                    </Link>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={(e) => handleCopyShare(project, e)}
                        aria-label={`Copy share link for ${project.title}`}
                        title="Copy share link"
                        className="text-xs transition-colors"
                        style={{ color: copiedId === project.id ? 'var(--accent)' : 'var(--text-muted)' }}
                      >
                        {copiedId === project.id ? <FaCheck /> : <FaShareAlt />}
                      </button>

                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub`}
                          className="text-sm transition-colors hover:opacity-80"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          <FaGithub />
                        </a>
                      )}

                      {project.liveDemo && (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} Live Site`}
                          title="Open Live Site"
                          className="inline-flex items-center gap-1 text-xs font-mono font-semibold px-2.5 py-1 rounded-lg border transition-colors"
                          style={{
                            borderColor: 'var(--border-accent)',
                            background: 'var(--accent-subtle)',
                            color: 'var(--accent)',
                          }}
                        >
                          Live <FaExternalLinkAlt className="text-[10px]" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </TiltCard>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 rounded-2xl border" style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}>
            <p className="font-mono text-sm" style={{ color: 'var(--text-muted)' }}>
              No projects found matching &quot;{search}&quot; in {filter}.
            </p>
            <button
              onClick={() => {
                setFilter('All');
                setSearch('');
              }}
              className="mt-4 btn-secondary"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Show More / Next Action */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
          {!showAll && filtered.length > 6 && (
            <button onClick={() => setShowAll(true)} className="btn-primary">
              Show All {filtered.length} Projects <FaArrowRight className="text-xs" />
            </button>
          )}

          {!isStandalone && (
            <button onClick={() => scrollToSection?.('education')} className="btn-secondary">
              View Experience &amp; Resume <FaArrowRight className="text-xs" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
