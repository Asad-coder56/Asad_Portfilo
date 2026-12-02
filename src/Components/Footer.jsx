import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  FaGithub, FaLinkedin, FaEnvelope,
  FaArrowUp, FaMapMarkerAlt, FaPhone, FaWhatsapp
} from 'react-icons/fa';
import { siteConfig } from '../config/siteConfig.js';

const Footer = () => {
  const year = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();

  const socials = [
    { icon: FaGithub, url: siteConfig.socials.github, label: 'GitHub' },
    { icon: FaLinkedin, url: siteConfig.socials.linkedin, label: 'LinkedIn' },
    { icon: FaWhatsapp, url: siteConfig.contact.whatsappUrl, label: 'WhatsApp' },
    { icon: FaEnvelope, url: siteConfig.socials.email, label: 'Email' },
  ];

  const navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Projects', id: 'projects' },
    { label: 'Resume', id: 'education' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleNav = (id) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      className="relative transition-colors duration-500 overflow-hidden border-t"
      style={{
        background: 'var(--bg-surface)',
        borderColor: 'var(--border)',
      }}
    >
      {/* Top gradient hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full opacity-70"
        style={{ background: 'linear-gradient(90deg, transparent 0%, var(--accent) 35%, var(--accent-2) 65%, transparent 100%)' }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-12 sm:pt-14 pb-24 sm:pb-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 pb-12 border-b" style={{ borderColor: 'var(--border)' }}>
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span
                className="flex items-center justify-center w-10 h-10 rounded-xl border-2"
                style={{ borderColor: 'var(--border-accent)', background: 'var(--bg-card)', boxShadow: '0 3px 0 var(--bevel-accent)' }}
              >
                <span className="font-mono font-black text-[14px]">
                  <span style={{ color: 'var(--accent)' }}>A</span>
                  <span style={{ color: 'var(--text-primary)' }}>K</span>
                </span>
              </span>
              <div className="flex flex-col leading-none gap-0.5">
                <span className="text-sm font-bold tracking-[0.04em] uppercase" style={{ color: 'var(--text-primary)' }}>
                  {siteConfig.owner.fullName}
                </span>
                <span className="text-[10px] font-mono tracking-[0.12em] uppercase" style={{ color: 'var(--accent)' }}>
                  {siteConfig.owner.roleTitle}
                </span>
              </div>
            </div>

            <p className="text-[13px] leading-relaxed max-w-xs" style={{ color: 'var(--text-muted)' }}>
              Web · Design · Apps for businesses worldwide. Building scalable, memorable digital products.
            </p>

            <div className="flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 flex items-center justify-center rounded-xl border-2 transition-all hover:-translate-y-0.5 active:translate-y-[2px]"
                  style={{
                    borderColor: 'var(--border)',
                    background: 'var(--bg-card)',
                    color: 'var(--text-secondary)',
                    boxShadow: '0 3px 0 var(--bevel-lip)',
                  }}
                >
                  <s.icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-mono tracking-[0.2em] uppercase font-bold" style={{ color: 'var(--text-primary)' }}>
              Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-2.5 max-w-xs">
              {navLinks.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNav(item.id)}
                    className="text-[13px] font-mono transition-colors hover:underline"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <span style={{ color: 'var(--accent)' }} className="mr-1.5">▸</span>
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="flex flex-col gap-3">
            <h4 className="text-xs font-mono tracking-[0.2em] uppercase font-bold" style={{ color: 'var(--text-primary)' }}>
              Direct Contact
            </h4>
            <div className="flex flex-col gap-2.5 text-[13px]" style={{ color: 'var(--text-muted)' }}>
              <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-2.5 hover:underline" style={{ color: 'var(--text-secondary)' }}>
                <FaEnvelope style={{ color: 'var(--accent)' }} className="text-xs flex-shrink-0" />
                {siteConfig.contact.email}
              </a>
              <a href={siteConfig.contact.phoneHref} className="flex items-center gap-2.5 hover:underline" style={{ color: 'var(--text-secondary)' }}>
                <FaPhone style={{ color: 'var(--accent)' }} className="text-xs flex-shrink-0" />
                {siteConfig.contact.phone}
              </a>
              <a href={siteConfig.contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:underline" style={{ color: 'var(--text-secondary)' }}>
                <FaWhatsapp style={{ color: 'var(--accent)' }} className="text-xs flex-shrink-0" />
                WhatsApp Direct
              </a>
              <span className="flex items-center gap-2.5">
                <FaMapMarkerAlt style={{ color: 'var(--accent)' }} className="text-xs flex-shrink-0" />
                {siteConfig.contact.location}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
          <p>© {year} {siteConfig.owner.fullName} · {siteConfig.owner.roleTitle}.</p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border-2 font-bold transition-all hover:-translate-y-0.5 active:translate-y-[2px]"
            style={{ borderColor: 'var(--border)', background: 'var(--bg-card)', color: 'var(--text-primary)', boxShadow: '0 3px 0 var(--bevel-lip)' }}
            aria-label="Scroll to top"
          >
            Back to top <FaArrowUp className="text-xs" style={{ color: 'var(--accent)' }} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
