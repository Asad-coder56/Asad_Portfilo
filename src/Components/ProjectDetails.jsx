import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaGithub, FaExternalLinkAlt, FaArrowLeft,
  FaCalendarAlt, FaTag, FaCode, FaRocket,
  FaUsers, FaCheckCircle, FaFolder, FaShareAlt, FaCheck
} from 'react-icons/fa';
import { TiltCard } from './InteractiveEffects.jsx';
import ProjectPreviewMockup from './ProjectPreviewMockup.jsx';

const ProjectDetails = ({ projects }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const foundProject = projects?.find(
      (p) => p.id === parseInt(id, 10) || p.slug === id || String(p.id) === String(id)
    );
    if (foundProject) {
      setProject(foundProject);
    } else if (projects && projects.length > 0) {
      navigate('/404', { replace: true });
    }
  }, [id, projects, navigate]);

  useEffect(() => {
    if (!project) return undefined;
    const prevTitle = document.title;
    document.title = `${project.title} | Med One Solutions — Muhammad Asad Kamal Shah`;
    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) {
      metaDesc.setAttribute('content', `${project.subtitle} — ${project.description}`);
    }
    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
    };
  }, [project]);

  if (!project) return null;

  const handleShare = () => {
    const shareUrl = `${window.location.origin}/projects/${project.slug || project.id}`;
    navigator.clipboard?.writeText(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div
      className="relative min-h-screen overflow-hidden px-4 sm:px-6 lg:px-10 pt-28 pb-32"
      style={{ background: 'var(--bg-base)' }}
    >
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[620px] h-[620px] rounded-full -z-10 translate-x-1/3 -translate-y-1/3 pointer-events-none opacity-60"
        style={{ background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto relative z-10 w-full">
        {/* Navigation Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-center justify-between gap-4 mb-12"
        >
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl text-[13px] font-bold transition-all group border-2 active:translate-y-[2px]"
              style={{
                borderColor: 'var(--border)',
                background: 'var(--bg-card)',
                color: 'var(--text-primary)',
                boxShadow: '0 3px 0 var(--bevel-lip)',
              }}
            >
              <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" style={{ color: 'var(--accent)' }} />
              <span>Back to Projects</span>
            </Link>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold border-2 transition-all active:translate-y-[2px]"
              style={{
                borderColor: 'var(--border-accent)',
                background: 'var(--bg-card)',
                color: 'var(--accent)',
                boxShadow: '0 3px 0 var(--bevel-lip)',
              }}
            >
              {copiedLink ? <FaCheck /> : <FaShareAlt />}
              {copiedLink ? 'Share Link Copied!' : 'Copy Share Link'}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
            <span>Home</span>
            <span>/</span>
            <span>Projects</span>
            <span>/</span>
            <span style={{ color: 'var(--accent)' }} className="font-bold">
              {project.title}
            </span>
          </div>
        </motion.div>

        {/* Hero Section */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 mb-12 items-end">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 min-w-0"
          >
            <div className="flex flex-wrap items-center gap-2 mb-5">
              <div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-[10px] font-mono tracking-[0.2em] uppercase font-bold border"
                style={{ background: 'var(--accent-subtle)', color: 'var(--accent)', borderColor: 'var(--border-accent)' }}
              >
                <FaTag className="text-[10px]" /> {project.category}
              </div>
              {project.ownership && (
                <div
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-md text-[10px] font-mono tracking-[0.15em] uppercase font-semibold border"
                  style={{ borderColor: 'var(--border)', background: 'var(--bg-card)', color: 'var(--text-muted)' }}
                >
                  <FaUsers className="text-[10px]" /> {project.ownership}
                </div>
              )}
            </div>

            <h1 className="font-display text-[clamp(2.2rem,5vw,3.9rem)] font-black leading-[1.06] tracking-tight mb-4" style={{ color: 'var(--text-primary)' }}>
              {project.title}
            </h1>

            <p className="text-base sm:text-lg leading-relaxed max-w-2xl" style={{ color: 'var(--text-muted)' }}>
              {project.subtitle}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 min-w-0 flex flex-col sm:flex-row flex-wrap gap-4 lg:justify-end"
          >
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-3 p-5 rounded-2xl w-full sm:w-[190px] border-2 transition-all hover:-translate-y-1 active:translate-y-[2px]"
                style={{ borderColor: 'var(--border)', background: 'var(--bg-card)', boxShadow: '0 5px 0 var(--bevel-lip)' }}
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'var(--accent-subtle)', color: 'var(--accent)' }}>
                  <FaGithub className="text-lg" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)' }}>Source Code</div>
                  <div className="text-sm font-semibold" style={{ color: 'var(--accent)' }}>
                    View Repo →
                  </div>
                </div>
              </a>
            )}

            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-3 p-5 rounded-2xl w-full sm:w-[190px] border-2 transition-all hover:-translate-y-1 active:translate-y-[2px]"
                style={{ borderColor: 'var(--border-accent)', background: 'var(--bg-card)', boxShadow: '0 5px 0 var(--bevel-lip)' }}
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: 'var(--accent-subtle)', color: 'var(--accent)' }}>
                  <FaExternalLinkAlt className="text-sm" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest mb-1" style={{ color: 'var(--text-muted)' }}>Production</div>
                  <div className="text-sm font-semibold" style={{ color: 'var(--accent)' }}>
                    Live Preview →
                  </div>
                </div>
              </a>
            )}
          </motion.div>
        </div>

        {/* 3D Browser Showcase Frame */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="mb-14"
        >
          <TiltCard
            maxTilt={5}
            className="rounded-3xl border-2 overflow-hidden"
            style={{
              background: 'var(--bg-card)',
              borderColor: 'var(--border-accent)',
              boxShadow: '0 8px 0 var(--bevel-lip), 0 28px 60px -16px var(--shadow-color), inset 0 1.5px 0 rgba(255,255,255,0.2)',
            }}
          >
            {/* macOS Studio Chrome Bar */}
            <div
              className="flex items-center justify-between px-4 sm:px-6 py-3 border-b"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
            >
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#ff5f57' }} />
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#febc2e' }} />
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: '#28c840' }} />
              </div>
              <div
                className="px-3 py-1 rounded-lg border font-mono text-[11px] truncate max-w-[260px] sm:max-w-md"
                style={{
                  background: 'var(--bg-base)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-muted)',
                }}
              >
                {project.liveDemo || `medonesolutions.dev/projects/${project.slug}`}
              </div>
              <span className="text-[10px] font-mono uppercase tracking-widest hidden sm:inline" style={{ color: 'var(--accent)' }}>
                {project.status || 'Live'}
              </span>
            </div>

            <div className="relative aspect-[16/9] sm:aspect-[16/8] w-full overflow-hidden" style={{ background: 'var(--bg-base)' }}>
              <ProjectPreviewMockup project={project} tall />
            </div>
          </TiltCard>
        </motion.div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-8 min-w-0 flex flex-col gap-12">
            <section className="relative overflow-hidden p-6 sm:p-8 rounded-3xl border-2" style={{ background: 'var(--bg-card)', borderColor: 'var(--border)', boxShadow: '0 6px 0 var(--bevel-lip)' }}>
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[2px]"
                style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }}
              />
              <h2 className="text-xl sm:text-2xl font-bold mb-4 flex items-center gap-3" style={{ color: 'var(--text-primary)' }}>
                <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm" style={{ background: 'var(--accent-subtle)', color: 'var(--accent)' }}>
                  <FaFolder />
                </span>
                Project Overview
              </h2>
              <p className="text-[15px] leading-[1.85]" style={{ color: 'var(--text-secondary)' }}>
                {project.fullDescription || project.description}
              </p>
            </section>

            {project.features && project.features.length > 0 && (
              <section>
                <h2 className="text-xl sm:text-2xl font-bold mb-5 flex items-center gap-3" style={{ color: 'var(--text-primary)' }}>
                  <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm" style={{ background: 'var(--accent-subtle)', color: 'var(--accent)' }}>
                    <FaCheckCircle />
                  </span>
                  Key Features &amp; Capabilities
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {project.features.map((feature, i) => (
                    <TiltCard
                      key={i}
                      maxTilt={5}
                      className="flex gap-4 p-5 rounded-2xl border-2"
                      style={{ borderColor: 'var(--border)', background: 'var(--bg-card)', boxShadow: '0 4px 0 var(--bevel-lip)' }}
                    >
                      <div className="text-xs font-mono font-bold pt-0.5" style={{ color: 'var(--accent)' }}>
                        {String(i + 1).padStart(2, '0')}
                      </div>
                      <p className="text-sm font-medium leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                        {feature}
                      </p>
                    </TiltCard>
                  ))}
                </div>
              </section>
            )}
          </div>

          <div className="lg:col-span-4 min-w-0 flex flex-col gap-6 lg:sticky lg:top-28">
            <div className="relative overflow-hidden p-7 rounded-2xl border-2" style={{ borderColor: 'var(--border)', background: 'var(--bg-card)', boxShadow: '0 6px 0 var(--bevel-lip)' }}>
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[2px]"
                style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }}
              />
              <div className="flex flex-col gap-5">
                {project.role && (
                  <div>
                    <div className="text-[10px] font-mono tracking-widest uppercase mb-1 flex items-center gap-2" style={{ color: 'var(--text-muted)' }}>
                      <FaUsers /> Role
                    </div>
                    <div className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                      {project.role}
                    </div>
                  </div>
                )}

                <div className="h-px w-full" style={{ background: 'var(--border)' }} />

                <div>
                  <div className="text-[10px] font-mono tracking-widest uppercase mb-2 flex items-center gap-2" style={{ color: 'var(--text-muted)' }}>
                    <FaRocket /> Status
                  </div>
                  <div
                    className="font-semibold inline-flex px-3 py-1 rounded-full text-xs border"
                    style={{ borderColor: 'var(--border-accent)', color: 'var(--accent)', background: 'var(--accent-subtle)' }}
                  >
                    {project.status || 'Completed'}
                  </div>
                </div>

                <div className="h-px w-full" style={{ background: 'var(--border)' }} />

                <div>
                  <div className="text-[10px] font-mono tracking-widest uppercase mb-2 flex items-center gap-2" style={{ color: 'var(--text-muted)' }}>
                    <FaCalendarAlt /> Timeline
                  </div>
                  <div className="font-medium text-sm" style={{ color: 'var(--text-primary)' }}>
                    {project.period || '2025 – 2026'}
                  </div>
                </div>

                <div className="h-px w-full" style={{ background: 'var(--border)' }} />

                <div>
                  <div className="text-[10px] font-mono tracking-widest uppercase mb-3 flex items-center gap-2" style={{ color: 'var(--text-muted)' }}>
                    <FaCode /> Technologies
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tech?.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-lg border"
                        style={{ borderColor: 'var(--border)', background: 'var(--bg-surface)', color: 'var(--text-secondary)' }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div
              className="p-7 rounded-2xl border flex flex-col items-start"
              style={{ borderColor: 'var(--border-accent)', background: 'var(--accent-subtle)' }}
            >
              <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Need a similar build?</h3>
              <p className="text-sm mb-5" style={{ color: 'var(--text-muted)' }}>
                Available through Med One Solutions for full-stack web apps, SaaS, and custom design.
              </p>
              <Link to="/contact" className="btn-primary w-full">
                Get a Free Consultation
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;
