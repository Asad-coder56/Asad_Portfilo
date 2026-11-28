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
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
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
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          isScrolled ? 'py-2' : 'py-4'
        }`}
        style={
          isScrolled
            ? {
                backgroundColor: 'var(--header-bg)',
                borderBottom: '1px solid var(--border)',
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
                boxShadow: '0 4px 24px -4px var(--accent-glow)',
              }
            : {}
        }
      >
        {/* Accent glow line at top of header when scrolled */}
        {isScrolled && (
          <div
            className="absolute top-0 left-0 right-0 h-[1.5px]"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, var(--accent) 30%, var(--accent-2) 70%, transparent 100%)',
              opacity: 0.6,
            }}
          />
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between gap-3">

            {/* ── LOGO ── */}
            <Link
              to="/"
              onClick={handleLogoClick}
              className="group flex items-center gap-3 select-none min-w-0 flex-shrink-0"
              aria-label="Muhammad Asad Kamal Shah — Full Stack Developer"
            >
              {/* Logo mark — layered squares with glow */}
              <div className="relative w-10 h-10 flex-shrink-0">
                {/* outer glow ring */}
                <span
                  className="absolute inset-0 rounded-xl blur-md opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'var(--accent-glow)' }}
                />
                {/* rotating accent square on hover */}
                <span
                  className="absolute inset-[2px] rounded-lg border transition-all duration-500 group-hover:rotate-12 group-hover:scale-105"
                  style={{ borderColor: 'var(--border-accent)', background: 'var(--accent-subtle)' }}
                />
                {/* main square */}
                <span
                  className="relative flex items-center justify-center w-10 h-10 rounded-xl"
                  style={{ background: 'var(--bg-card)', border: '1.5px solid var(--border-accent)' }}
                >
                  <span className="font-mono font-black text-[14px] tracking-tighter leading-none z-10">
                    <span style={{ color: 'var(--accent)' }}>{siteConfig.owner.initials[0]}</span>
                    <span style={{ color: 'var(--text-primary)' }}>{siteConfig.owner.initials[1]}</span>
                  </span>
                </span>
              </div>

              {/* Brand text */}
              <div className="flex flex-col leading-none gap-[3px] min-w-0">
                <span
                  className="text-xs sm:text-sm font-bold tracking-[0.05em] uppercase truncate"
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

            {/* ── DESKTOP NAV ── */}
            <nav
              className="hidden lg:flex items-center gap-0.5 px-2 py-1.5 rounded-2xl border"
              style={{
                background: 'color-mix(in srgb, var(--bg-card) 70%, transparent)',
                borderColor: 'var(--border-muted)',
                backdropFilter: 'blur(12px)',
              }}
              aria-label="Primary Navigation"
            >
              {navItems.map((item) => {
                const active = isActive(item.path, item.id);
                return (
                  <a
                    key={item.id}
                    href={item.path}
                    onClick={(e) => handleNavClick(item, e)}
                    onMouseEnter={() => setHoveredItem(item.id)}
                    onMouseLeave={() => setHoveredItem(null)}
                    className="relative px-3.5 py-1.5 rounded-xl transition-all duration-200 group"
                    style={{
                      background: active
                        ? 'var(--accent-subtle)'
                        : hoveredItem === item.id
                        ? 'var(--bg-surface)'
                        : 'transparent',
                    }}
                  >
                    <span
                      className="relative z-10 font-mono text-[11.5px] font-semibold tracking-wide"
                      style={{
                        color: active ? 'var(--accent)' : 'var(--text-muted)',
                      }}
                    >
                      {item.label}
                    </span>
                    {active && (
                      <span
                        className="absolute bottom-[3px] left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                        style={{ background: 'var(--accent)' }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* ── ACTIONS ── */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {/* Resume download */}
              <a
                href={cvFile}
                download="Muhammad_Asad_Kamal_Shah_CV.pdf"
                className="hidden xl:flex items-center gap-1.5 px-3 py-2 rounded-xl font-mono text-[10.5px] font-semibold border transition-all hover:-translate-y-0.5"
                style={{
                  borderColor: 'var(--border)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-secondary)',
                  boxShadow: '0 2px 8px var(--accent-glow)',
                }}
                aria-label="Download Resume PDF"
              >
                <FaDownload className="text-[9px]" style={{ color: 'var(--accent)' }} />
                CV
              </a>

              {/* Theme toggle */}
              <button
                onClick={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  cycleTheme({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
                }}
                className="w-9 h-9 flex items-center justify-center rounded-xl border transition-all hover:-translate-y-0.5 hover:scale-105"
                style={{
                  borderColor: 'var(--border)',
                  background: 'var(--bg-card)',
                  color: 'var(--accent)',
                  boxShadow: '0 2px 8px var(--accent-glow)',
                }}
                title={`Theme: ${activeTheme.name}`}
                aria-label={`Switch theme`}
              >
                <FaPalette className="text-xs" />
              </button>

              {/* CTA */}
              <MagneticButton>
                <button
                  onClick={(e) => handleNavClick({ id: 'contact', path: '#contact' }, e)}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 md:px-4 py-2 rounded-xl font-mono text-[11px] font-bold uppercase tracking-wider transition-all active:scale-95 hover:-translate-y-0.5 whitespace-nowrap"
                  style={{
                    background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-2) 100%)',
                    color: 'var(--text-on-accent)',
                    boxShadow: '0 4px 18px -2px var(--shadow-color), inset 0 1px 0 rgba(255,255,255,0.22)',
                  }}
                >
                  Get a Free Quote
                  <FaArrowRight className="text-[9px]" />
                </button>
              </MagneticButton>

              {/* Hamburger */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden w-9 h-9 flex items-center justify-center rounded-xl border transition-all"
                style={{
                  borderColor: 'var(--border)',
                  background: 'var(--bg-card)',
                  color: 'var(--text-primary)',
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
          borderLeft: '1px solid var(--border)',
          backdropFilter: 'blur(20px)',
          boxShadow: '-8px 0 40px rgba(0,0,0,0.3)',
        }}
      >
        {/* Drawer header */}
        <div
          className="flex items-center justify-between px-5 py-4 border-b"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: 'var(--accent)' }}
            />
            <span className="font-mono text-xs tracking-widest uppercase" style={{ color: 'var(--text-muted)' }}>
              Menu
            </span>
          </div>
          <button
            onClick={() => setIsMenuOpen(false)}
            aria-label="Close menu"
            className="w-8 h-8 flex items-center justify-center rounded-xl border"
            style={{ borderColor: 'var(--border)', color: 'var(--text-primary)', background: 'var(--bg-card)' }}
          >
            <FaTimes className="text-xs" />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex flex-col flex-1 px-4 py-5 gap-1.5 overflow-y-auto" aria-label="Mobile Navigation">
          {navItems.map((item, i) => {
            const active = isActive(item.path, item.id);
            return (
              <a
                key={item.id}
                href={item.path}
                onClick={(e) => handleNavClick(item, e)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl font-mono text-sm transition-all"
                style={{
                  background: active ? 'var(--accent-subtle)' : 'transparent',
                  color: active ? 'var(--accent)' : 'var(--text-secondary)',
                  border: active ? '1px solid var(--border-accent)' : '1px solid transparent',
                }}
              >
                <span className="text-[10px] opacity-40 font-bold">{String(i + 1).padStart(2, '0')}</span>
                <span>{item.label}</span>
                {active && <span className="ml-auto w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }} />}
              </a>
            );
          })}
        </nav>

        {/* Drawer footer */}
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

      {/* Drawer overlay */}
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
