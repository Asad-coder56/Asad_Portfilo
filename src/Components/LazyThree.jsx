import React, { Suspense, lazy } from 'react';

const LazyHero3D = lazy(() =>
  import('./ThreeScenes.jsx').then((m) => ({ default: m.Hero3DCanvas }))
);
const LazyService3D = lazy(() =>
  import('./ThreeScenes.jsx').then((m) => ({ default: m.Service3DCanvas }))
);
const LazyProcess3D = lazy(() =>
  import('./ThreeScenes.jsx').then((m) => ({ default: m.Process3DCanvas }))
);

const SceneSkeleton = ({ label = 'Loading 3D Canvas...' }) => (
  <div
    className="w-full h-full flex flex-col items-center justify-center rounded-2xl border relative overflow-hidden"
    style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
  >
    <div
      className="w-28 h-28 rounded-full blur-2xl animate-pulse"
      style={{ background: 'var(--accent-glow)' }}
    />
    <span className="mt-3 font-mono text-[11px] uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
      {label}
    </span>
  </div>
);

export const Hero3DStage = () => (
  <Suspense fallback={<SceneSkeleton label="Initializing 3D" />}>
    <LazyHero3D />
  </Suspense>
);

export const Service3DStage = ({ activeShape }) => (
  <Suspense fallback={<SceneSkeleton label="Preparing 3D Preview" />}>
    <LazyService3D activeShape={activeShape} />
  </Suspense>
);

export const Process3DStage = ({ activeStep }) => (
  <Suspense fallback={<SceneSkeleton label="Loading Process Stage" />}>
    <LazyProcess3D activeStep={activeStep} />
  </Suspense>
);
