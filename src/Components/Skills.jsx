import React, { useEffect, useRef, useState } from 'react';
import { FaCode, FaServer, FaTools, FaCheckCircle, FaBrain, FaArrowRight } from 'react-icons/fa';
import {
  SiReact, SiJavascript, SiTailwindcss, SiHtml5,
  SiNodedotjs, SiMongodb, SiMysql,
  SiGithub, SiPostman, SiJsonwebtokens, SiSequelize,
  SiMui, SiPython, SiFastapi,
} from 'react-icons/si';
import { TiltCard } from './InteractiveEffects.jsx';

const categories = [
  {
    id: 'frontend',
    label: 'Frontend',
    icon: FaCode,
    skills: [
      { name: 'React.js', icon: SiReact, color: '#38bdf8', level: 3 },
      { name: 'JavaScript', icon: SiJavascript, color: '#eab308', level: 3 },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#0ea5e9', level: 3 },
      { name: 'HTML5 / CSS3', icon: SiHtml5, color: '#ea580c', level: 3 },
      { name: 'Material UI', icon: SiMui, color: '#2563eb', level: 3 },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & DB',
    icon: FaServer,
    skills: [
      { name: 'Node.js & Express.js', icon: SiNodedotjs, color: '#22c55e', level: 3 },
      { name: 'MySQL', icon: SiMysql, color: '#0284c7', level: 3 },
      { name: 'MongoDB', icon: SiMongodb, color: '#16a34a', level: 3 },
      { name: 'Sequelize ORM', icon: SiSequelize, color: '#3b82f6', level: 3 },
      { name: 'JWT & RBAC', icon: SiJsonwebtokens, color: '#a855f7', level: 3 },
    ],
  },
  {
    id: 'tools',
    label: 'Services & Tools',
    icon: FaTools,
    skills: [
      { name: 'Git & GitHub', icon: SiGithub, color: '#64748b', level: 3 },
      { name: 'Postman & REST APIs', icon: SiPostman, color: '#f97316', level: 3 },
      { name: 'Authorize.net', icon: FaTools, color: '#3b82f6', level: 3 },
      { name: 'SendGrid / Nodemailer', icon: FaCode, color: '#0ea5e9', level: 3 },
    ],
  },
  {
    id: 'ai',
    label: 'Data & AI',
    icon: FaBrain,
    skills: [
      { name: 'Python', icon: SiPython, color: '#2563eb', level: 3 },
      { name: 'FastAPI', icon: SiFastapi, color: '#14b8a6', level: 3 },
      { name: 'scikit-learn', icon: FaBrain, color: '#f97316', level: 2 },
      { name: 'pandas', icon: FaCode, color: '#6366f1', level: 2 },
      { name: 'OpenAI API', icon: FaBrain, color: '#10b981', level: 3 },
    ],
  },
];

const highlights = [
  'RESTful API Design',
  'JWT Authentication & RBAC',
  'WebSocket / Real-time (Socket.IO)',
  'Payment Gateway Integration',
  'Database Architecture & ORM',
];

const LevelDots = ({ level }) => (
  <div className="flex gap-1">
    {[1, 2, 3].map((d) => (
      <span
        key={d}
        className="w-1.5 h-1.5 rounded-full transition-all duration-300"
        style={{
          backgroundColor: d <= level ? 'var(--accent)' : 'transparent',
          border: '1.5px solid var(--accent)',
          opacity: d <= level ? 1 : 0.3,
        }}
      />
    ))}
  </div>
);

const Skills = ({ setActiveSection, scrollToSection }) => {
  const sectionRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setActiveSection?.('skills');
      },
      { threshold: 0.12 }
    );
    const el = sectionRef.current;
    if (el) obs.observe(el);
    return () => {
      if (el) obs.unobserve(el);
    };
  }, [setActiveSection]);

  const cat = categories[activeIdx];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative py-16 sm:py-20 lg:py-24 overflow-hidden transition-colors duration-500"
      style={{
        background: 'var(--bg-base)',
        scrollMarginTop: '4rem',
      }}
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-45" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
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
              <FaCode className="text-xs" />
              Technical Stack
            </div>
            <h2 className="font-display text-[clamp(1.85rem,4.4vw,3.15rem)] font-black leading-tight tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Core{' '}
              <span
                style={{
                  background: 'linear-gradient(120deg, var(--accent), var(--accent-2))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Capabilities
              </span>
            </h2>
            <p className="mt-2 max-w-lg text-[15px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Modern full-stack architecture — from responsive React interfaces to scalable Node.js APIs, relational databases, and Python AI services.
            </p>
          </div>

          <div
            className="flex-shrink-0 flex items-center gap-4 px-5 py-3 rounded-2xl border-2 self-start sm:self-auto"
            style={{
              background: 'var(--bg-card)',
              borderColor: 'var(--border)',
              boxShadow: '0 4px 0 var(--bevel-lip), inset 0 1px 0 rgba(255,255,255,0.18)',
            }}
          >
            <div className="text-center">
              <div className="text-2xl font-black leading-none" style={{ color: 'var(--text-primary)' }}>2+</div>
              <div className="text-[10px] font-mono tracking-widest uppercase mt-0.5" style={{ color: 'var(--text-muted)' }}>Years</div>
            </div>
            <div className="w-px h-8" style={{ background: 'var(--border)' }} />
            <div className="text-center">
              <div className="text-2xl font-black leading-none" style={{ color: 'var(--accent)' }}>15+</div>
              <div className="text-[10px] font-mono tracking-widest uppercase mt-0.5" style={{ color: 'var(--text-muted)' }}>Tools</div>
            </div>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid lg:grid-cols-12 gap-6 xl:gap-8">
          {/* Category Selector */}
          <div className="lg:col-span-5 min-w-0 flex flex-col gap-3">
            {categories.map((c, i) => {
              const active = activeIdx === i;
              const Icon = c.icon;
              return (
                <button
                  key={c.id}
                  onClick={() => setActiveIdx(i)}
                  className="group relative text-left px-5 py-4 rounded-2xl border-2 transition-all duration-150 cursor-pointer active:translate-y-[2px]"
                  style={{
                    background: active ? 'var(--bg-card)' : 'var(--bg-surface)',
                    borderColor: active ? 'var(--border-accent)' : 'var(--border)',
                    boxShadow: active
                      ? '0 5px 0 var(--bevel-lip), 0 12px 24px -8px var(--shadow-color), inset 0 1px 0 rgba(255,255,255,0.18)'
                      : '0 3px 0 var(--bevel-lip)',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 border"
                        style={{
                          background: active ? 'var(--accent-glow)' : 'var(--bg-surface)',
                          borderColor: active ? 'var(--border-accent)' : 'var(--border)',
                        }}
                      >
                        <Icon className="text-sm" style={{ color: active ? 'var(--accent)' : 'var(--text-muted)' }} />
                      </div>
                      <div>
                        <div className="text-sm font-bold" style={{ color: active ? 'var(--accent)' : 'var(--text-primary)' }}>
                          {c.label}
                        </div>
                        <div className="text-[11px] font-mono mt-0.5" style={{ color: 'var(--text-muted)' }}>
                          {c.skills.length} technologies
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-mono" style={{ color: active ? 'var(--accent)' : 'transparent' }}>
                      ▸
                    </span>
                  </div>
                </button>
              );
            })}

            {/* What I Build */}
            <div
              className="mt-1 p-5 rounded-2xl border-2"
              style={{
                background: 'var(--bg-card)',
                borderColor: 'var(--border)',
                boxShadow: '0 5px 0 var(--bevel-lip), inset 0 1px 0 rgba(255,255,255,0.16)',
              }}
            >
              <p className="text-[11px] font-mono tracking-[0.15em] uppercase mb-3.5 font-semibold" style={{ color: 'var(--text-muted)' }}>
                What I build
              </p>
              <div className="flex flex-col gap-2.5">
                {highlights.map((h) => (
                  <div key={h} className="flex items-center gap-2.5">
                    <FaCheckCircle className="text-xs flex-shrink-0" style={{ color: 'var(--accent)' }} />
                    <span className="text-[13px] font-medium" style={{ color: 'var(--text-secondary)' }}>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Skill Cards with 3D Tilt & Glare */}
          <div key={activeIdx} className="lg:col-span-7 min-w-0">
            <div className="flex items-center gap-3 mb-5">
              <span className="text-[11px] font-mono tracking-[0.15em] uppercase font-bold" style={{ color: 'var(--accent)' }}>
                {cat.label}
              </span>
              <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
              <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>{cat.skills.length} skills</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {cat.skills.map((skill) => {
                const Icon = skill.icon;
                return (
                  <TiltCard
                    key={skill.name}
                    maxTilt={10}
                    className="group relative min-w-0 p-4 sm:p-5 rounded-2xl border-2 overflow-hidden"
                    style={{
                      background: 'linear-gradient(160deg, var(--bg-card) 0%, var(--bg-surface) 100%)',
                      borderColor: 'var(--border)',
                      boxShadow: '0 5px 0 var(--bevel-lip), 0 12px 24px -8px rgba(0,0,0,0.14), inset 0 1px 0 rgba(255,255,255,0.18)',
                    }}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute top-0 inset-x-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity"
                      style={{ background: `linear-gradient(90deg, transparent, ${skill.color}, transparent)` }}
                    />
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 border shadow-md transition-transform duration-300 group-hover:scale-110"
                      style={{
                        background: `${skill.color}20`,
                        borderColor: `${skill.color}48`,
                        boxShadow: `0 6px 18px ${skill.color}22`,
                      }}
                    >
                      <Icon className="text-xl" style={{ color: skill.color }} />
                    </div>
                    <div className="text-sm font-bold mb-2 leading-tight" style={{ color: 'var(--text-primary)' }}>
                      {skill.name}
                    </div>
                    <LevelDots level={skill.level} />
                  </TiltCard>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4 mt-6 px-1">
              <span className="text-[10px] font-mono tracking-widest uppercase" style={{ color: 'var(--text-muted)' }}>
                Proficiency
              </span>
              {[
                { label: 'Learning', dots: 1 },
                { label: 'Proficient', dots: 2 },
                { label: 'Expert', dots: 3 },
              ].map((l) => (
                <div key={l.label} className="flex items-center gap-1.5">
                  <LevelDots level={l.dots} />
                  <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{l.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Tag Ribbon */}
        <div className="mt-14 pt-8 border-t" style={{ borderColor: 'var(--border)' }}>
          <p className="text-center text-[10px] font-mono tracking-[0.2em] uppercase mb-5" style={{ color: 'var(--text-muted)' }}>
            Also experienced with
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              'SQL', 'REST APIs', 'Role-Based Access Control',
              'Authorize.net', 'SendGrid', 'Nodemailer', 'OpenAI API',
              'Axios', 'React Router', 'Responsive Design', 'Debugging',
              'API Integration', 'Database Design', 'Performance Optimization',
              'Git', 'VS Code', 'Postman',
              'Python', 'FastAPI', 'scikit-learn', 'pandas',
            ].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-xl text-[11px] font-mono font-semibold border-2"
                style={{
                  borderColor: 'var(--border)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-secondary)',
                  boxShadow: '0 2px 0 var(--bevel-lip)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Next Action */}
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => scrollToSection?.('projects')}
            className="btn-secondary"
          >
            See Shipped Projects <FaArrowRight className="text-xs" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Skills;
