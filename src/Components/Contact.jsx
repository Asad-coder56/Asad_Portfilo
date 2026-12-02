import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  FaEnvelope, FaPhone, FaMapMarkerAlt,
  FaGithub, FaLinkedin, FaWhatsapp,
  FaCheckCircle, FaPaperPlane, FaUser, FaExclamationCircle,
} from 'react-icons/fa';
import { siteConfig } from '../config/siteConfig.js';
import { MagneticButton } from './InteractiveEffects.jsx';

const NEED_OPTIONS = [...siteConfig.projectIdeaOptions.map((o) => o.id), 'Other'];

const Contact = ({ setActiveSection, isStandalone = false, selectedNeed = '', onSelectNeed }) => {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    need: selectedNeed || 'Website',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ sending: false, success: false, message: '' });

  useEffect(() => {
    if (selectedNeed) {
      setFormData((prev) => ({ ...prev, need: selectedNeed }));
    }
  }, [selectedNeed]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && setActiveSection) setActiveSection('contact');
      },
      { threshold: 0.08 }
    );
    const el = sectionRef.current;
    if (el) obs.observe(el);
    return () => {
      if (el) obs.unobserve(el);
    };
  }, [setActiveSection]);

  const validateField = (name, value) => {
    if (name === 'name') {
      if (!value.trim() || value.trim().length < 2) return 'Please enter your name.';
    }
    if (name === 'email') {
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
      if (!ok) return 'Enter a valid email address.';
    }
    if (name === 'message') {
      if (!value.trim() || value.trim().length < 10) return 'Tell me a bit more (at least 10 characters).';
    }
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handlePickNeed = (opt) => {
    setFormData((prev) => ({ ...prev, need: opt }));
    onSelectNeed?.(opt);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      message: validateField('message', formData.message),
    };
    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.email || nextErrors.message) return;

    setStatus({ sending: true, success: false, message: '' });

    const { serviceId, templateId, publicKey } = siteConfig.emailjs || {};

    if (serviceId && templateId && publicKey) {
      try {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: formData.name,
            from_email: formData.email,
            project_need: formData.need,
            message: formData.message,
          },
          publicKey
        );
        setStatus({
          sending: false,
          success: true,
          message: 'Message sent! Thanks for reaching out — I got your brief.',
        });
        setFormData({ name: '', email: '', need: selectedNeed || 'Website', message: '' });
        return;
      } catch {
        // Fall through to WhatsApp handoff on EmailJS network failure
      }
    }

    const text =
      `*New Project Brief*%0A` +
      `*Name:* ${encodeURIComponent(formData.name)}%0A` +
      `*Email:* ${encodeURIComponent(formData.email)}%0A` +
      `*What I need:* ${encodeURIComponent(formData.need)}%0A%0A` +
      `*Details:*%0A${encodeURIComponent(formData.message)}`;

    const whatsappUrl = `${siteConfig.contact.whatsappUrl}?text=${text}`;

    setTimeout(() => {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setStatus({
        sending: false,
        success: true,
        message: 'Brief ready! Opening WhatsApp with your details pre-filled.',
      });
      setFormData({ name: '', email: '', need: selectedNeed || 'Website', message: '' });
    }, 550);
  };

  const contactItems = [
    { icon: FaWhatsapp, label: 'WhatsApp', value: '+92 305 1958933', href: siteConfig.contact.whatsappUrl },
    { icon: FaEnvelope, label: 'Email', value: siteConfig.contact.email, href: `mailto:${siteConfig.contact.email}` },
    { icon: FaPhone, label: 'Phone', value: siteConfig.contact.phone, href: siteConfig.contact.phoneHref },
    { icon: FaMapMarkerAlt, label: 'Location', value: siteConfig.contact.location, href: null },
  ];

  const socials = [
    { icon: FaGithub, href: siteConfig.socials.github, label: 'GitHub' },
    { icon: FaLinkedin, href: siteConfig.socials.linkedin, label: 'LinkedIn' },
    { icon: FaEnvelope, href: siteConfig.socials.email, label: 'Email' },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`relative py-16 sm:py-20 lg:py-24 overflow-hidden transition-colors duration-500 ${isStandalone ? 'pt-28 sm:pt-32' : ''}`}
      style={{
        background: 'var(--bg-base)',
        scrollMarginTop: '4rem',
      }}
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="mb-12">
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 rounded-full font-mono text-[11px] tracking-[0.15em] uppercase font-bold border-2"
            style={{
              borderColor: 'var(--border-accent)',
              background: 'var(--bg-card)',
              color: 'var(--accent)',
              boxShadow: '0 3px 0 var(--bevel-lip), inset 0 1px 0 rgba(255,255,255,0.2)',
            }}
          >
            <FaEnvelope className="text-xs" />
            Get a Free Consultation
          </div>
          <h2 className="font-display text-[clamp(2rem,4.8vw,3.3rem)] font-black leading-tight tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Let&apos;s Build Something{' '}
            <span
              style={{
                background: 'linear-gradient(120deg, var(--accent), var(--accent-2))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Memorable.
            </span>
          </h2>
          <p className="mt-2 max-w-lg text-[15px] leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Share what you&apos;re planning — quick scope, honest feedback, zero pressure.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Direct Channels */}
          <div className="lg:col-span-5 min-w-0 flex flex-col gap-3.5">
            {contactItems.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-4 p-4 rounded-2xl border-2 transition-all hover:-translate-y-0.5"
                style={{ background: 'var(--bg-card)', borderColor: 'var(--border)', boxShadow: '0 4px 0 var(--bevel-lip)' }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center border"
                  style={{ background: 'var(--accent-subtle)', borderColor: 'var(--border-accent)' }}
                >
                  <item.icon className="text-sm" style={{ color: 'var(--accent)' }} />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-mono tracking-widest uppercase mb-0.5" style={{ color: 'var(--text-muted)' }}>
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.href.startsWith('http') ? '_blank' : undefined}
                      rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="text-sm font-semibold hover:underline truncate block"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{item.value}</span>
                  )}
                </div>
              </div>
            ))}

            {/* Social Links */}
            <div className="p-5 rounded-2xl border-2" style={{ background: 'var(--bg-card)', borderColor: 'var(--border)', boxShadow: '0 4px 0 var(--bevel-lip)' }}>
              <p className="text-[10px] font-mono tracking-[0.15em] uppercase mb-3.5" style={{ color: 'var(--text-muted)' }}>
                Connect Directly
              </p>
              <div className="flex gap-2.5">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-10 h-10 flex items-center justify-center rounded-xl border-2 transition-all hover:-translate-y-0.5 active:translate-y-[2px]"
                    style={{ borderColor: 'var(--border)', background: 'var(--bg-surface)', color: 'var(--text-secondary)', boxShadow: '0 3px 0 var(--bevel-lip)' }}
                  >
                    <s.icon className="text-sm" />
                  </a>
                ))}
              </div>
            </div>

            {/* Config-driven Response Time Notice (Hidden automatically if empty) */}
            {siteConfig.responseTimeText && siteConfig.responseTimeText.trim() !== '' && (
              <div
                className="p-5 rounded-2xl border"
                style={{
                  borderColor: 'var(--border-accent)',
                  background: 'var(--accent-subtle)',
                }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--accent)' }} />
                  <span className="text-[11px] font-mono uppercase tracking-widest font-bold" style={{ color: 'var(--accent)' }}>
                    Response Time
                  </span>
                </div>
                <p className="text-sm" style={{ color: 'var(--text-primary)' }}>
                  {siteConfig.responseTimeText}
                </p>
              </div>
            )}
          </div>

          {/* RIGHT: Short High-Converting Form */}
          <div className="lg:col-span-7 min-w-0">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="relative overflow-hidden p-6 sm:p-8 rounded-3xl border-2"
              style={{
                background: 'var(--bg-card)',
                borderColor: 'var(--border-accent)',
                boxShadow: '0 8px 0 var(--bevel-lip), 0 24px 50px -12px var(--shadow-color), inset 0 1.5px 0 rgba(255,255,255,0.18)',
              }}
            >
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[2px]"
                style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }}
              />
              <div className="mb-6 pb-4 border-b" style={{ borderColor: 'var(--border)' }}>
                <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                  Start Your Project Brief
                </h3>
                <p className="text-xs font-mono mt-1" style={{ color: 'var(--text-muted)' }}>
                  4 quick fields — takes under 60 seconds.
                </p>
              </div>

              {/* What you need chips */}
              <div className="mb-5">
                <label className="block text-[11px] font-mono tracking-[0.12em] uppercase mb-2.5" style={{ color: 'var(--text-muted)' }}>
                  What you need
                </label>
                <div className="flex flex-wrap gap-2">
                  {NEED_OPTIONS.map((opt) => {
                    const active = formData.need === opt;
                    return (
                      <button
                        type="button"
                        key={opt}
                        onClick={() => handlePickNeed(opt)}
                        className="px-3.5 py-1.5 rounded-xl font-mono text-xs font-bold border-2 transition-all active:translate-y-[2px]"
                        style={{
                          background: active
                            ? 'linear-gradient(180deg, var(--accent-2) 0%, var(--accent) 100%)'
                            : 'var(--bg-surface)',
                          color: active ? 'var(--text-on-accent)' : 'var(--text-secondary)',
                          borderColor: active ? 'var(--accent)' : 'var(--border)',
                          boxShadow: active ? '0 3px 0 var(--bevel-accent)' : '0 2px 0 var(--bevel-lip)',
                        }}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name + Email */}
              <div className="grid sm:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="contact-name" className="block text-[11px] font-mono tracking-[0.12em] uppercase mb-2" style={{ color: 'var(--text-muted)' }}>
                    <FaUser className="inline text-[9px] mr-1 opacity-70" /> Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Your name"
                    className="w-full px-4 py-3 rounded-xl text-xs font-mono border outline-none transition-colors"
                    style={{
                      background: 'var(--bg-surface)',
                      borderColor: errors.name ? '#ef4444' : 'var(--border)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-[11px] font-mono text-red-500 flex items-center gap-1">
                      <FaExclamationCircle /> {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-[11px] font-mono tracking-[0.12em] uppercase mb-2" style={{ color: 'var(--text-muted)' }}>
                    <FaEnvelope className="inline text-[9px] mr-1 opacity-70" /> Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl text-xs font-mono border outline-none transition-colors"
                    style={{
                      background: 'var(--bg-surface)',
                      borderColor: errors.email ? '#ef4444' : 'var(--border)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-[11px] font-mono text-red-500 flex items-center gap-1">
                      <FaExclamationCircle /> {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div className="mb-6">
                <label htmlFor="contact-message" className="block text-[11px] font-mono tracking-[0.12em] uppercase mb-2" style={{ color: 'var(--text-muted)' }}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  rows={4}
                  placeholder={`Tell me about your ${formData.need.toLowerCase()} idea, goals, or timeline...`}
                  className="w-full px-4 py-3 rounded-xl text-xs font-mono border outline-none resize-none transition-colors"
                  style={{
                    background: 'var(--bg-surface)',
                    borderColor: errors.message ? '#ef4444' : 'var(--border)',
                    color: 'var(--text-primary)',
                  }}
                />
                {errors.message && (
                  <p className="mt-1.5 text-[11px] font-mono text-red-500 flex items-center gap-1">
                    <FaExclamationCircle /> {errors.message}
                  </p>
                )}
              </div>

              {/* Success Animation Banner */}
              <AnimatePresence>
                {status.success && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: -8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mb-5 p-4 rounded-xl border flex items-center gap-3 text-xs font-mono"
                    style={{
                      borderColor: 'var(--border-accent)',
                      background: 'var(--accent-subtle)',
                      color: 'var(--accent)',
                    }}
                  >
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 14 }}
                    >
                      <FaCheckCircle className="text-lg flex-shrink-0" />
                    </motion.span>
                    <span>{status.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <MagneticButton className="w-full">
                <button
                  type="submit"
                  disabled={status.sending}
                  className="btn-primary w-full"
                >
                  {status.sending ? (
                    <span>Preparing Brief...</span>
                  ) : (
                    <>
                      <FaPaperPlane className="text-xs" />
                      Send Project Inquiry
                    </>
                  )}
                </button>
              </MagneticButton>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
