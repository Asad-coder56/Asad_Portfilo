import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';

export const THEMES = [
  {
    id: 'dark-teal',
    name: 'Dark Teal',
    shortDesc: 'Signature Med One obsidian & teal',
    isDark: true,
    bg: '#071318',
    surface: '#0c2028',
    card: '#102933',
    text: '#e6f4f1',
    accent: '#2dd4bf',
    accent2: '#5eead4',
    threeBg: 0x071318,
    threeAccent: 0x2dd4bf,
    threeSecondary: 0x38bdf8,
  },
  {
    id: 'editorial-cream',
    name: 'Obsidian Gold',
    shortDesc: 'Deep charcoal & molten amber',
    isDark: true,
    bg: '#0d0b09',
    surface: '#16120e',
    card: '#1d1712',
    text: '#faf5eb',
    accent: '#f59e0b',
    accent2: '#fbbf24',
    threeBg: 0x0d0b09,
    threeAccent: 0xf59e0b,
    threeSecondary: 0xfbbf24,
  },
  {
    id: 'bold-indigo',
    name: 'Midnight Sapphire',
    shortDesc: 'Deep obsidian navy & sky cobalt',
    isDark: true,
    bg: '#070d19',
    surface: '#0d172a',
    card: '#122038',
    text: '#eef4ff',
    accent: '#38bdf8',
    accent2: '#60a5fa',
    threeBg: 0x070d19,
    threeAccent: 0x38bdf8,
    threeSecondary: 0x60a5fa,
  },
  {
    id: 'corporate-blue',
    name: 'Carbon Emerald',
    shortDesc: 'Deep obsidian forest & luminous emerald',
    isDark: true,
    bg: '#06120e',
    surface: '#0b1f18',
    card: '#102b21',
    text: '#ecfdf5',
    accent: '#34d399',
    accent2: '#6ee7b7',
    threeBg: 0x06120e,
    threeAccent: 0x34d399,
    threeSecondary: 0x6ee7b7,
  },
];

const ThemeContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  const [themeId, setThemeId] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme-v2');
      if (saved && THEMES.some((t) => t.id === saved)) return saved;
    } catch {
      // ignore storage errors
    }
    return 'dark-teal';
  });

  const [toast, setToast] = useState(null);
  const [reveal, setReveal] = useState(null);
  const toastTimerRef = useRef(null);
  const revealTimerRef = useRef(null);

  const activeTheme = THEMES.find((t) => t.id === themeId) || THEMES[0];

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', activeTheme.id);
    if (activeTheme.isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme-v2', activeTheme.id);
    } catch {
      // ignore
    }
  }, [activeTheme]);

  const showToast = useCallback((message) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), message });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 2800);
  }, []);

  const switchTheme = useCallback(
    (nextId, origin = null) => {
      const next = THEMES.find((t) => t.id === nextId);
      if (!next || next.id === themeId) return;

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!prefersReduced) {
        const x = origin?.x ?? (typeof window !== 'undefined' ? window.innerWidth * 0.15 : 120);
        const y = origin?.y ?? (typeof window !== 'undefined' ? window.innerHeight * 0.85 : 600);
        if (revealTimerRef.current) clearTimeout(revealTimerRef.current);
        setReveal({
          id: Date.now(),
          x,
          y,
          bg: next.bg,
          accent: next.accent,
        });
        setTimeout(() => {
          setThemeId(next.id);
        }, 160);
        revealTimerRef.current = setTimeout(() => {
          setReveal(null);
        }, 720);
      } else {
        setThemeId(next.id);
      }

      showToast(`You're viewing the ${next.name} theme.`);
    },
    [themeId, showToast]
  );

  const cycleTheme = useCallback(
    (origin = null) => {
      const idx = THEMES.findIndex((t) => t.id === themeId);
      const next = THEMES[(idx + 1) % THEMES.length];
      switchTheme(next.id, origin);
    },
    [themeId, switchTheme]
  );

  return (
    <ThemeContext.Provider
      value={{
        themes: THEMES,
        themeId,
        activeTheme,
        isDark: activeTheme.isDark,
        switchTheme,
        cycleTheme,
        toast,
        showToast,
        reveal,
      }}
    >
      {children}
      {/* Circular Reveal Overlay */}
      {reveal && (
        <div
          key={reveal.id}
          aria-hidden="true"
          className="fixed inset-0 z-[9990] pointer-events-none theme-circular-reveal"
          style={{
            '--reveal-x': `${reveal.x}px`,
            '--reveal-y': `${reveal.y}px`,
            background: `radial-gradient(circle at ${reveal.x}px ${reveal.y}px, ${reveal.accent}22 0%, ${reveal.bg} 42%)`,
          }}
        />
      )}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
};
