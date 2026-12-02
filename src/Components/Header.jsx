import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaDownload, FaBars, FaTimes, FaPalette, FaArrowRight } from 'react-icons/fa';
import cvFile from '../assets/Muhammad_Asad_Kamal_Shah_CV 3.pdf';
import { siteConfig } from '../config/siteConfig.js';
import { useTheme } from '../context/ThemeContext.jsx';
import { MagneticButton } from './InteractiveEffects.jsx';

const Header = ({ activeSection, onSectionChange, scrollToSection, onLogoEasterEgg }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const clickCountRef = useRef(0);
  const clickResetRef = useRef(null);
  const menuRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { activeTheme, cycleTheme } = useTheme();

  const navItems = [
    { id: 'home',      label: 'Home',     path: '/' },
    { id: 'about',     label: 'About',    path: '#about' },
    { id: 'services',  label: 'Services', path: '#services' },
    { id: 'projects',  label: 'Work',     path: '#projects' },
    { id: 'education', label: 'Resume',   path: '#education' },
    { id: 'contact',   label: 'Contact',  path: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setIsMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (item, e) => {
    if (e) e.preventDefault();
    setIsMenuOpen(false);
    if (item.path.startsWith('#')) {
      if (location.pathname !== '/') {
        navigate('/');
        setTimeout(() => scrollToSection(item.id), 120);
      } else {
        scrollToSection(item.id);
      }
    } else {
      navigate(item.path);
      onSectionChange(item.id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLogoClick = () => {
    onSectionChange('home');
    if (window.location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    clickCountRef.current += 1;
    if (clickResetRef.current) clearTimeout(clickResetRef.current);
    clickResetRef.current = setTimeout(() => { clickCountRef.current = 0; }, 1800);
    if (clickCountRef.current >= 5) {
      clickCountRef.current = 0;
      onLogoEasterEgg?.();
    }
  };

  const isActive = (path, id) => {
    if (path === '/') return location.pathname === '/' && activeSection === 'home';
    if (path.startsWith('#')) return location.pathname === '/' && activeSection === id;
    return false;
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 px-3 sm:px-6 lg:px-10 pt-3 sm:pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-7xl mx-auto rounded-2xl border-2 transition-all duration-300 ${
            isScrolled ? 'px-3.5 sm:px-5 py-2' : 'px-4 sm:px-6 py-2.5'
          }`}
          style={{
            backgroundColor: isScrolled
              ? 'var(--header-bg)'
              : 'color-mix(in srgb, var(--bg-card) 86%, transparent)',
            borderColor: isScrolled ? 'var(--border-accent)' : 'var(--border)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            boxShadow: isScrolled
              ? '0 5px 0 var(--bevel-lip), 0 16px 36px -10px var(--shadow-color), inset 0 1px 0 rgba(255,255,255,0.16)'
              : '0 4px 0 var(--bevel-lip), 0 12px 28px -10px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.14)',
          }}
        >
          <div className="flex items-center justify-between gap-3">
            {/* ── 3D SCULPTED LOGO CUBE ── */}
            <Link
              to="/"
              onClick={handleLogoClick}
              className="group flex items-center gap-3 select-none min-w-0 flex-shrink-0"
              aria-label="Muhammad Asad Kamal Shah — Full Stack Developer"
            >
              <div
                className="relative flex items-center justify-center w-10 h-10 rounded-xl border-2 transition-all duration-200 group-hover:-translate-y-0.5 group-active:translate-y-[2px]"
                style={{
                  background: 'linear-gradient(165deg, var(--bg-elevated) 0%, var(--bg-card) 100%)',
                  borderColor: 'var(--border-accent)',
                  boxShadow: '0 4px 0 var(--bevel-accent), 0 8px 16px -4px var(--shadow-color), inset 0 1.5px 0 rgba(255,255,255,0.28)',
                }}
              >
                <span className="font-mono font-black text-[15px] tracking-tighter leading-none">
                  <span style={{ color: 'var(--accent)' }}>{siteConfig.owner.initials[0]}</span>
                  <span style={{ color: 'var(--text-primary)' }}>{siteConfig.owner.initials[1]}</span>
                </span>
              </div>

              <div className="flex flex-col leading-none gap-[3px] min-w-0">
                <span
                  className="text-xs sm:text-sm font-extrabold tracking-[0.04em] uppercase truncate"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {siteConfig.owner.shortName}
                </span>
                <span
                  className="text-[9px] sm:text-[10px] font-mono tracking-[0.12em] uppercase truncate flex items-center gap-1.5"
                  style={{ color: 'var(--accent)' }}
                >
                  <span
                    className="inline-block w-1.5 h-1.5 rounded-full animate-pulse flex-shrink-0"
                    style={{ background: 'var(--accent)' }}
                  />
                  <span className="truncate">{siteConfig.owner.roleTitle}</span>
                </span>
              </div>
            </Link>

            {/* ── 3D KEYCAP DESKTOP NAV ── */}
            <nav
              className="hidden lg:flex items-center gap-1.5 p-1 rounded-xl border"
              style={{
                background: 'var(--bg-surface)',
                borderColor: 'var(--border)',
                boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.12)',
              }}
              aria-label="Primary Navigation"
            >
              {navItems.map((item) => {
                const active = isActive(item.path, item.id);
                const hovered = hoveredItem === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.path}
                    onClick={(e) => handleNavClick(item, e)}
                    onMouseEnter={() => setHoveredItem(item.id)}
                    onMouseLeave={() => setHoveredItem(null)}
                    className={`relative px-3.5 py-1.5 rounded-lg font-mono text-[11.5px] font-bold tracking-wide transition-all duration-150 ${
                      active
                        ? '-translate-y-[1px]'
                        : hovered
                        ? '-translate-y-[1px]'
                        : ''
                    } active:translate-y-[1px]`}
                    style={
                      active
                        ? {
                            background: 'linear-gradient(180deg, var(--accent-2) 0%, var(--accent) 100%)',
                            color: 'var(--text-on-accent)',
                            boxShadow: '0 3px 0 var(--bevel-accent), inset 0 1px 0 rgba(255,255,255,0.32)',
                          }
                        : {
                            background: hovered ? 'var(--bg-card)' : 'transparent',
                            color: hovered ? 'var(--text-primary)' : 'var(--text-muted)',
                            boxShadow: hovered ? '0 2px 0 var(--bevel-lip)' : 'none',
                          }
                    }
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* ── 3D TACTILE ACTIONS ── */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {/* 3D CV Button */}
              <a
                href={cvFile}
                download="Muhammad_Asad_Kamal_Shah_CV.pdf"
                className="hidden xl:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl font-mono text-[10.5px] font-bold border-2 transition-all hover:-translate-y-0.5 active:translate-y-[2px]"
                style={{
                  borderColor: 'var(--border)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  boxShadow: '0 3px 0 var(--bevel-lip), inset 0 1px 0 rgba(255,255,255,0.18)',
                }}
                aria-label="Download Resume PDF"
              >
                <FaDownload className="text-[9px]" style={{ color: 'var(--accent)' }} />
                CV
              </a>

              {/* 3D Theme Keycap */}
              <button
                onClick={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  cycleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
                }}
                className="w-9 h-9 flex items-center justify-center rounded-xl border-2 transition-all hover:-translate-y-0.5 active:translate-y-[2px]"
                style={{
                  borderColor: 'var(--border)',
                  background: 'var(--bg-card)',
                  color: 'var(--accent)',
                  boxShadow: '0 3px 0 var(--bevel-lip), inset 0 1px 0 rgba(255,255,255,0.18)',
                }}
                title={`Theme: ${activeTheme.name}`}
                aria-label="Switch theme"
              >
                <FaPalette className="text-xs" />
              </button>

              {/* 3D Primary CTA */}
              <MagneticButton>
                <button
                  onClick={(e) => handleNavClick({ id: 'contact', path: '#contact' }, e)}
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-mono text-[11px] font-extrabold uppercase tracking-wider border transition-all hover:-translate-y-0.5 active:translate-y-[2px] whitespace-nowrap"
                  style={{
                    background: 'linear-gradient(180deg, var(--accent-2) 0%, var(--accent) 100%)',
                    borderColor: 'var(--accent)',
                    color: 'var(--text-on-accent)',
                    boxShadow: '0 4px 0 var(--bevel-accent), 0 10px 20px -6px var(--shadow-color), inset 0 1.5px 0 rgba(255,255,255,0.34)',
                  }}
                >
                  Get a Free Quote
                  <FaArrowRight className="text-[9px]" />
                </button>
              </MagneticButton>

              {/* 3D Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl border-2 transition-all active:translate-y-[2px]"
                style={{
                  borderColor: 'var(--border)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  boxShadow: '0 3px 0 var(--bevel-lip), inset 0 1px 0 rgba(255,255,255,0.18)',
                }}
                aria-label="Toggle navigation"
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? <FaTimes className="text-sm" /> : <FaBars className="text-sm" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── MOBILE DRAWER ── */}
      <div
        ref={menuRef}
        className={`fixed inset-y-0 right-0 z-[90] w-[82vw] max-w-[300px] flex flex-col transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{
          background: 'var(--bg-base)',
          borderLeft: '2px solid var(--border)',
          backdropFilter: 'blur(20px)',
          boxShadow: '-12px 0 40px rgba(0,0,0,0.3)',
        }}
      >
        <div
          className="flex items-center justify-between px-5 py-4 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: 'var(--accent)' }}
            />
            <span className="font-mono text-xs tracking-widest uppercase font-bold" style={{ color: 'var(--text-muted)' }}>
              Menu
            </span>
          </div>
          <button
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close menu"
            className="w-8 h-8 flex items-center justify-center rounded-xl border-2 active:translate-y-[2px]"
            style={{
              borderColor: 'var(--border)',
              color: 'var(--text-primary)',
              background: 'var(--bg-card)',
              boxShadow: '0 2px 0 var(--bevel-lip)',
            }}
          >
            <FaTimes className="text-xs" />
          </button>
        </div>

        <nav className="flex flex-col flex-1 px-4 py-5 gap-2 overflow-y-auto" aria-label="Mobile Navigation">
          {navItems.map((item, i) => {
            const active = isActive(item.path, item.id);
            return (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => handleNavClick(item, e)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl font-mono text-sm font-bold transition-all border"
                style={
                  active
                    ? {
                        background: 'linear-gradient(180deg, var(--accent-2) 0%, var(--accent) 100%)',
                        color: 'var(--text-on-accent)',
                        borderColor: 'var(--accent)',
                        boxShadow: '0 3px 0 var(--bevel-accent), inset 0 1px 0 rgba(255,255,255,0.28)',
                      }
                    : {
                        background: 'var(--bg-card)',
                        color: 'var(--text-secondary)',
                        borderColor: 'var(--border)',
                        boxShadow: '0 2px 0 var(--bevel-lip)',
                      }
                }
              >
                <span className="text-[10px] opacity-60 font-bold">{String(i + 1).padStart(2, '0')}</span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="px-5 py-5 space-y-3 border-t" style={{ borderColor: 'var(--border)' }}>
          <button
            onClick={(e) => handleNavClick({ id: 'contact', path: '#contact' }, e)}
            className="btn-primary w-full"
          >
            Get a Free Quote <FaArrowRight className="text-xs" />
          </button>
          <a href={cvFile} download="Muhammad_Asad_Kamal_Shah_CV.pdf" className="btn-secondary w-full">
            <FaDownload className="text-xs" /> Download Resume
          </a>
        </div>
      </div>

      {isMenuOpen && (
        <div
          className="fixed inset-0 z-[85] backdrop-blur-sm lg:hidden"
          style={{ background: 'rgba(0,0,0,0.55)' }}
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Header;
