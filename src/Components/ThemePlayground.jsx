import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPalette, FaCheck, FaTimes } from 'react-icons/fa';
import { useTheme } from '../context/ThemeContext.jsx';

const ThemePlayground = () => {
  const { themes, themeId, activeTheme, switchTheme, toast } = useTheme();
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);

  useEffect(() => {
    const onOutside = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onEsc = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onOutside);
    window.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      window.removeEventListener('keydown', onEsc);
    };
  }, []);

  const handleSelect = (id, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    switchTheme(id, {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
    setOpen(false);
  };

  return (
    <>
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: -12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="fixed top-20 right-4 sm:right-6 z-[75] flex items-center gap-2.5 px-4 py-2.5 rounded-xl border-2 max-w-[85vw]"
            style={{
              background: 'var(--bg-card)',
              borderColor: 'var(--border-accent)',
              color: 'var(--text-primary)',
              boxShadow: '0 4px 0 var(--bevel-lip), 0 12px 24px -6px var(--shadow-color)',
            }}
          >
            <span
              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
              style={{ background: 'var(--accent)' }}
            />
            <span className="text-xs font-mono font-medium">{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Try-a-Theme Trigger & Panel */}
      <div
        ref={panelRef}
        className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-[70]"
      >
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="mb-3 w-72 sm:w-80 rounded-2xl border-2 p-4"
              style={{
                background: 'var(--bg-card)',
                borderColor: 'var(--border-accent)',
                boxShadow: '0 8px 0 var(--bevel-lip), 0 22px 44px -10px var(--shadow-color)',
              }}
              role="dialog"
              aria-label="Theme Playground"
            >
              <div className="flex items-center justify-between mb-3 pb-2.5 border-b" style={{ borderColor: 'var(--border)' }}>
                <div>
                  <p className="text-xs font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                    Theme Playground
                  </p>
                  <p className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                    Changes site + 3D scene live
                  </p>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close theme panel"
                  className="w-7 h-7 rounded-lg flex items-center justify-center border transition-colors"
                  style={{ borderColor: 'var(--border)', color: 'var(--text-muted)' }}
                >
                  <FaTimes className="text-xs" />
                </button>
              </div>

              <div className="grid gap-2">
                {themes.map((t) => {
                  const isActive = t.id === themeId;
                  return (
                    <button
                      key={t.id}
                      onClick={(e) => handleSelect(t.id, e)}
                      className="w-full flex items-center justify-between gap-3 p-2.5 rounded-xl border text-left transition-all duration-200 hover:translate-x-0.5"
                      style={{
                        background: isActive ? 'var(--accent-subtle)' : 'var(--bg-surface)',
                        borderColor: isActive ? 'var(--border-accent)' : 'var(--border)',
                      }}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {/* Swatch preview */}
                        <span
                          className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center border relative overflow-hidden"
                          style={{ background: t.bg, borderColor: `${t.accent}66` }}
                        >
                          <span
                            className="w-3.5 h-3.5 rounded-full"
                            style={{ background: t.accent, boxShadow: `0 0 8px ${t.accent}` }}
                          />
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                            {t.name}
                          </div>
                          <div className="text-[10px] font-mono truncate" style={{ color: 'var(--text-muted)' }}>
                            {t.shortDesc}
                          </div>
                        </div>
                      </div>
                      {isActive && (
                        <FaCheck className="text-xs flex-shrink-0" style={{ color: 'var(--accent)' }} />
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Button */}
        <button
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Try a theme"
          className="group flex items-center gap-2.5 px-3.5 py-2.5 sm:px-4 rounded-2xl border-2 transition-all duration-150 hover:-translate-y-0.5 active:translate-y-[2px]"
          style={{
            background: 'var(--bg-card)',
            borderColor: 'var(--border-accent)',
            color: 'var(--text-primary)',
            boxShadow: '0 4px 0 var(--bevel-lip), 0 12px 24px -6px var(--shadow-color), inset 0 1px 0 rgba(255,255,255,0.16)',
          }}
        >
          <span
            className="w-6 h-6 rounded-full flex items-center justify-center"
            style={{ background: 'var(--accent-subtle)', color: 'var(--accent)' }}
          >
            <FaPalette className="text-xs" />
          </span>
          <span className="text-xs font-mono font-semibold whitespace-nowrap">
            Try a theme
          </span>
          <span className="hidden sm:flex items-center gap-1 pl-1">
            {themes.map((t) => (
              <span
                key={t.id}
                className="w-2 h-2 rounded-full transition-transform"
                style={{
                  background: t.accent,
                  transform: t.id === activeTheme.id ? 'scale(1.35)' : 'scale(0.9)',
                  opacity: t.id === activeTheme.id ? 1 : 0.5,
                }}
              />
            ))}
          </span>
        </button>
      </div>
    </>
  );
};

export default ThemePlayground;
