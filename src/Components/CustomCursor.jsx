import React, { useEffect, useRef, useState } from 'react';

const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [cursorMode, setCursorMode] = useState('default'); // 'default' | 'link' | 'view' | 'drag'
  const [visible, setVisible] = useState(false);
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: -100, y: -100, rx: -100, ry: -100 });
  const modeRef = useRef('default');
  const visibleRef = useRef(false);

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

    let rafId = null;

    const render = () => {
      const { x, y } = pos.current;
      const dx = x - pos.current.rx;
      const dy = y - pos.current.ry;
      pos.current.rx += dx * 0.22;
      pos.current.ry += dy * 0.22;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${pos.current.rx}px, ${pos.current.ry}px, 0) translate(-50%, -50%)`;
      }

      if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
        rafId = requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    };

    const scheduleRender = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(render);
      }
    };

    const onMove = (e) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
      scheduleRender();

      const target = e.target;
      let nextMode = 'default';
      if (target && typeof target.closest === 'function') {
        const cursorEl = target.closest('[data-cursor]');
        const attrMode = cursorEl?.getAttribute('data-cursor');
        if (attrMode === 'view' || attrMode === 'drag' || attrMode === 'link') {
          nextMode = attrMode;
        } else if (target.closest('a, button, [role="button"], input, textarea, select, label')) {
          nextMode = 'link';
        }
      }
      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setCursorMode(nextMode);
      }
    };

    const onLeave = () => {
      if (visibleRef.current) {
        visibleRef.current = false;
        setVisible(false);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      if (rafId) cancelAnimationFrame(rafId);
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
        className="fixed top-0 left-0 rounded-full flex items-center justify-center transition-[width,height,background-color,border-color] duration-200 ease-out will-change-transform"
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
        className="fixed top-0 left-0 rounded-full transition-opacity duration-150 will-change-transform"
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
