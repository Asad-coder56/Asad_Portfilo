import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaGraduationCap, FaBriefcase, FaMapMarkerAlt,
  FaCalendarAlt, FaCode, FaArrowRight,
} from 'react-icons/fa';
import { TiltCard } from './InteractiveEffects.jsx';

const workExperience = [
  {
    position: 'Co-Founder',
    company: 'Med One Solutions',
    period: 'Present',
    type: 'Co-Founder',
    location: 'Lahore, Pakistan',
    description:
      'Co-Founder at Med One Solutions in Lahore, delivering modern web platforms, full-stack applications, healthcare systems (Med One Lab), and UI/UX solutions.',
    projects: ['Web Platforms', 'Custom Apps', 'UI/UX Design'],
    tech: ['React.js', 'Node.js', 'MySQL', 'MongoDB', 'Python', 'Tailwind CSS'],
  },
  {
    position: 'Full Stack Developer',
    company: 'MRA Developers',
    period: 'Jan 2025 – Sep 2026',
    type: 'Full-time',
    location: 'G-10/1, Islamabad, Pakistan',
    description:
      'Project lead on CueMetrics; developed TrueNorth, EliteSnooker and MatchXpert; delivered WatMachinery and Recruiter to clients (2025). Built REST APIs, Sequelize/MySQL models, JWT authentication, role-based access control, Authorize.net and SendGrid integrations. Handled client meetings; trained and mentored interns on backend and database concepts.',
    projects: ['CueMetrics', 'TrueNorth', 'EliteSnooker', 'MatchXpert AI', 'WatMachinery', 'Recruiter'],
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Sequelize ORM', 'JWT', 'Tailwind CSS', 'Material UI', 'Authorize.net', 'SendGrid', 'OpenAI API'],
  },
  {
    position: 'Full Stack Developer Intern',
    company: 'MRA Developers',
    period: 'Oct – Dec 2024',
    type: '3-month Internship → Full-time Offer',
    location: 'G-10/1, Islamabad, Pakistan',
    description:
      'Built EliteSnooker as frontend developer and carried it forward, leading to a full-time offer after 3 months.',
    projects: ['EliteSnooker (Highbridge)'],
    tech: ['React.js', 'Tailwind CSS', 'REST APIs', 'Git'],
  },
  {
    position: 'Freelance Full Stack & Frontend Developer',
    company: 'Self-Employed / Client Engagements',
    period: '2025 – Present',
    type: 'Freelance & Contracting',
    location: 'Remote / Global',
    description:
      'Delivered end-to-end full-stack web applications and specialized e-commerce interfaces on a freelance basis. Built SCSM as Full Stack Developer (React.js + Node.js + MongoDB + Python FastAPI ML microservice for AI-assisted civic complaint triage via Socket.IO). Built PhantomProducts as Frontend Developer (responsive Under Armour UA Phantom 4 e-commerce landing page with mega-menus and product catalog).',
    projects: ['SCSM — Smart Complaint Management System', 'PhantomProducts — UA Phantom 4 E-Commerce'],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Python', 'FastAPI', 'Vite', 'Tailwind CSS v4'],
  },
];

const educationData = [
  {
    degree: 'BS Software Engineering',
    institution: 'University of Mianwali',
    period: 'Oct 2021 – May 2025',
    location: 'Mianwali, Punjab, Pakistan',
    cgpa: '3.38 / 4.00',
    description:
      'Four-year degree covering core CS fundamentals, software design, algorithms, and modern web/AI technologies. Final-Year Project: WISE AI — Student Performance Predictor (Python, scikit-learn, FastAPI, React.js, Node.js, MongoDB). Currently pursuing MS in Software Engineering / Artificial Intelligence.',
    courses: [
      'OOP', 'Data Structures & Algorithms', 'Database Systems', 'Operating Systems',
      'Computer Networks', 'Statistics', 'Software Requirements', 'Software Design & Architecture',
      'Software Quality', 'Software Project Management', 'Web Engineering', 'Cloud Computing',
      'Information & Cyber Security',
    ],
  },
];

const Education = ({ setActiveSection, scrollToSection }) => {
  const sectionRef = useRef(null);
  const [tab, setTab] = useState('experience');

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setActiveSection?.('education');
      },
      { threshold: 0.1 }
    );
    const el = sectionRef.current;
    if (el) obs.observe(el);
    return () => {
      if (el) obs.unobserve(el);
    };
  }, [setActiveSection]);

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative py-16 sm:py-20 lg:py-24 overflow-hidden transition-colors duration-500"
      style={{
        background: 'var(--bg-base)',
        scrollMarginTop: '4rem',
      }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="min-w-0">
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 rounded-full font-mono text-[11px] tracking-[0.15em] uppercase font-bold border-2"
              style={{
                borderColor: 'var(--border-accent)',
                background: 'var(--bg-card)',
                color: 'var(--accent)',
                boxShadow: '0 3px 0 var(--bevel-lip), inset 0 1px 0 rgba(255,255,255,0.2)',
              }}
            >
              <FaBriefcase className="text-xs" />
              Background
            </div>
            <h2 className="font-display text-[clamp(2rem,4.6vw,3.2rem)] font-black leading-tight tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Resume &amp;{' '}
              <span
                style={{
                  background: 'linear-gradient(120deg, var(--accent), var(--accent-2))',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Timeline
              </span>
            </h2>
            <p className="mt-2 max-w-lg text-[15px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Professional engineering track record and academic foundation in software engineering and AI.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-2">
            {[
              { key: 'experience', label: 'Experience', icon: FaBriefcase },
              { key: 'education', label: 'Education', icon: FaGraduationCap },
            ].map((tabItem) => {
              const active = tab === tabItem.key;
              const TabIconComp = tabItem.icon;
              return (
                <button
                  key={tabItem.key}
                  onClick={() => setTab(tabItem.key)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-extrabold border-2 transition-all hover:-translate-y-0.5 active:translate-y-[2px]"
                  style={{
                    background: active
                      ? 'linear-gradient(180deg, var(--accent-2) 0%, var(--accent) 100%)'
                      : 'var(--bg-card)',
                    borderColor: active ? 'var(--accent)' : 'var(--border)',
                    color: active ? 'var(--text-on-accent)' : 'var(--text-secondary)',
                    boxShadow: active ? '0 3px 0 var(--bevel-accent)' : '0 3px 0 var(--bevel-lip)',
                  }}
                >
                  <TabIconComp className="text-xs" />
                  {tabItem.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Vertical Spine Timeline */}
        <AnimatePresence mode="wait">
          {tab === 'experience' ? (
            <motion.div
              key="exp"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="relative pl-6 sm:pl-10 flex flex-col gap-6"
            >
              {/* Vertical spine */}
              <div
                aria-hidden="true"
                className="absolute left-2 sm:left-3.5 top-2 bottom-2 w-px"
                style={{ background: 'var(--border-accent)' }}
              />

              {workExperience.map((w, i) => (
                <div key={`${w.company}-${i}`} className="relative">
                  {/* Spine dot */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[21px] sm:-left-[31px] top-6 w-3 h-3 rounded-full border-2"
                    style={{
                      background: i === 0 ? 'var(--accent)' : 'var(--bg-base)',
                      borderColor: 'var(--accent)',
                    }}
                  />

                  <TiltCard
                    maxTilt={4}
                    className="rounded-2xl border-2 overflow-hidden"
                    style={{ background: 'var(--bg-card)', borderColor: 'var(--border)', boxShadow: '0 6px 0 var(--bevel-lip)' }}
                  >
                    <div
                      aria-hidden="true"
                      className="h-[2px] w-full"
                      style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }}
                    />
                    <div
                      className="flex flex-wrap items-start justify-between gap-3 px-6 py-5 border-b"
                      style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="text-base sm:text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                            {w.position}
                          </h3>
                          <span
                            className="text-[10px] font-mono font-semibold px-2.5 py-0.5 rounded-full border"
                            style={{
                              color: 'var(--accent)',
                              borderColor: 'var(--border-accent)',
                              background: 'var(--accent-subtle)',
                            }}
                          >
                            {w.type}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 flex-wrap">
                          <span className="text-sm font-bold" style={{ color: 'var(--accent)' }}>{w.company}</span>
                          <span className="flex items-center gap-1 text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                            <FaMapMarkerAlt className="text-[10px]" />{w.location}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs font-mono flex-shrink-0" style={{ color: 'var(--text-muted)' }}>
                        <FaCalendarAlt className="text-[10px]" style={{ color: 'var(--accent)' }} />
                        {w.period}
                      </div>
                    </div>

                    <div className="px-6 py-5">
                      <p className="text-[13px] sm:text-sm leading-relaxed mb-5" style={{ color: 'var(--text-muted)' }}>
                        {w.description}
                      </p>

                      {w.projects.length > 0 && (
                        <div className="mb-4 flex flex-wrap gap-2">
                          {w.projects.map((p) => (
                            <span
                              key={p}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-medium border"
                              style={{
                                color: 'var(--accent)',
                                background: 'var(--accent-subtle)',
                                borderColor: 'var(--border-accent)',
                              }}
                            >
                              <FaCode className="text-[9px]" />
                              {p}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex flex-wrap gap-1.5">
                        {w.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-1 text-[11px] font-mono rounded-lg border shadow-sm"
                            style={{
                              background: 'var(--bg-surface)',
                              borderColor: 'var(--border)',
                              color: 'var(--text-secondary)',
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </TiltCard>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="edu"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col gap-5"
            >
              {educationData.map((e, i) => (
                <TiltCard
                  key={i}
                  maxTilt={4}
                  className="rounded-2xl border-2 overflow-hidden"
                  style={{ background: 'var(--bg-card)', borderColor: 'var(--border)', boxShadow: '0 6px 0 var(--bevel-lip)' }}
                >
                  <div
                    aria-hidden="true"
                    className="h-[2px] w-full"
                    style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }}
                  />
                  <div
                    className="flex flex-wrap items-start justify-between gap-3 px-6 py-5 border-b"
                    style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-base sm:text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                          {e.degree}
                        </h3>
                        <span
                          className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border"
                          style={{
                            color: 'var(--accent)',
                            borderColor: 'var(--border-accent)',
                            background: 'var(--accent-subtle)',
                          }}
                        >
                          CGPA {e.cgpa}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="text-sm font-bold" style={{ color: 'var(--accent)' }}>{e.institution}</span>
                        <span className="flex items-center gap-1 text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                          <FaMapMarkerAlt className="text-[10px]" />{e.location}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs font-mono flex-shrink-0" style={{ color: 'var(--text-muted)' }}>
                      <FaCalendarAlt className="text-[10px]" style={{ color: 'var(--accent)' }} />
                      {e.period}
                    </div>
                  </div>

                  <div className="px-6 py-5">
                    <p className="text-[13px] sm:text-sm leading-relaxed mb-5" style={{ color: 'var(--text-muted)' }}>
                      {e.description}
                    </p>
                    <p className="text-[10px] font-mono tracking-[0.15em] uppercase mb-2.5" style={{ color: 'var(--text-muted)' }}>
                      Key Coursework
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {e.courses.map((c) => (
                        <span
                          key={c}
                          className="px-2.5 py-1 text-[11px] font-mono rounded-lg border shadow-sm"
                          style={{
                            background: 'var(--bg-surface)',
                            borderColor: 'var(--border)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Next Action */}
        <div className="mt-12 flex justify-center lg:justify-start">
          <button
            onClick={() => scrollToSection?.('contact')}
            className="btn-secondary transition-transform hover:-translate-y-0.5"
          >
            Start a Conversation <FaArrowRight className="text-xs" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Education;
