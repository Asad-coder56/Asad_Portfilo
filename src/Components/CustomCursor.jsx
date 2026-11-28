import React, { useEffect, useRef, useState } from 'react';

const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [cursorMode, setCursorMode] = useState('default'); // 'default' | 'link' | 'view' | 'drag'
  const [visible, setVisible] = useState(false);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: -100, y: -100, rx: -100, ry: -100 });

  useEffect(() => {
    const check = () => {
      const fine = window.matchMedia('(pointer: fine)').matches;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const wide = window.innerWidth >= 1024;
      const active = fine && !reduced && wide;
      setEnabled(active);
      if (active) {
        document.body.classList.add('has-custom-cursor');
      } else {
        document.body.classList.remove('has-custom-cursor');
      }
    };
    check();
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('resize', check);
      document.body.classList.remove('has-custom-cursor');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let rafId;
    const onMove = (e) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      setVisible(true);

      const target = e.target;
      if (!target || typeof target.closest !== 'function') {
        setCursorMode('default');
        return;
      }

      const cursorEl = target.closest('[data-cursor]');
      if (cursorEl) {
        const mode = cursorEl.getAttribute('data-cursor');
        if (mode === 'view' || mode === 'drag' || mode === 'link') {
          setCursorMode(mode);
          return;
        }
      }

      const interactive = target.closest('a, button, [role="button"], input, textarea, select, label');
      setCursorMode(interactive ? 'link' : 'default');
    };

    const onLeave = () => setVisible(false);

    const render = () => {
      const { x, y } = pos.current;
      pos.current.rx += (x - pos.current.rx) * 0.18;
      pos.current.ry += (y - pos.current.ry) * 0.18;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.current.rx}px, ${pos.current.ry}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(render);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled || !visible) return null;

  const isLabeled = cursorMode === 'view' || cursorMode === 'drag';
  const ringSize = isLabeled ? 66 : cursorMode === 'link' ? 46 : 30;

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-[9998]">
      {/* Outer Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 rounded-full flex items-center justify-center transition-[width,height,background-color,border-color] duration-200 ease-out"
        style={{
          width: `${ringSize}px`,
          height: `${ringSize}px`,
          border: `1.5px solid var(--accent)`,
          background: isLabeled ? 'var(--accent)' : cursorMode === 'link' ? 'var(--accent-subtle)' : 'transparent',
          color: 'var(--text-on-accent)',
          boxShadow: isLabeled ? '0 6px 24px var(--shadow-color)' : 'none',
        }}
      >
        {isLabeled && (
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider select-none">
            {cursorMode === 'view' ? 'View' : 'Drag'}
          </span>
        )}
      </div>

      {/* Inner Dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 rounded-full transition-opacity duration-150"
        style={{
          width: '6px',
          height: '6px',
          background: 'var(--accent)',
          opacity: isLabeled ? 0 : 1,
        }}
      />
    </div>
  );
};

export default CustomCursor;
