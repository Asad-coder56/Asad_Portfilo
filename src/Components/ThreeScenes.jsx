import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext.jsx';

/* Shared WebGL capability & reduced-motion check */
function useCanRenderWebGL() {
  const [ok, setOk] = useState(true);
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setOk(false);
      return;
    }
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setOk(false);
    } catch {
      setOk(false);
    }
  }, []);
  return ok;
}

/* Shared helper to attach Three.js renderer with IntersectionObserver pause & DPR<=2 */
function createManagedRenderer(container) {
  const width = container.clientWidth || 320;
  const height = container.clientHeight || 320;
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);
  return renderer;
}

/* ══════════════════════════════════════════════════════
   1. HERO 3D DRAGGABLE SCULPTURE (WITH INERTIA)
   ══════════════════════════════════════════════════════ */
export const Hero3DCanvas = () => {
  const mountRef = useRef(null);
  const { activeTheme } = useTheme();
  const canWebGL = useCanRenderWebGL();
  const themeRef = useRef(activeTheme);
  const matsRef = useRef(null);

  useEffect(() => {
    themeRef.current = activeTheme;
    if (matsRef.current) {
      const { primary, wire, ring1, ring2, particles } = matsRef.current;
      primary.color.setHex(activeTheme.threeAccent);
      primary.emissive.setHex(activeTheme.threeAccent);
      wire.color.setHex(activeTheme.threeSecondary);
      ring1.color.setHex(activeTheme.threeAccent);
      ring2.color.setHex(activeTheme.threeSecondary);
      particles.color.setHex(activeTheme.threeAccent);
    }
  }, [activeTheme]);

  useEffect(() => {
    if (!canWebGL || !mountRef.current) return;
    const container = mountRef.current;
    const isLowPower = window.innerWidth < 768 || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);

    let renderer;
    try {
      renderer = createManagedRenderer(container);
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, (container.clientWidth || 320) / (container.clientHeight || 320), 0.1, 100);
    camera.position.set(0, 0, 5.2);

    const t = themeRef.current;

    const ambient = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambient);
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.4);
    dirLight.position.set(4, 5, 5);
    scene.add(dirLight);
    const rimLight = new THREE.PointLight(t.threeAccent, 2.2, 14);
    rimLight.position.set(-4, -3, 3);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Inner faceted core
    const coreGeo = new THREE.IcosahedronGeometry(1.15, isLowPower ? 0 : 1);
    const primaryMat = new THREE.MeshStandardMaterial({
      color: t.threeAccent,
      emissive: t.threeAccent,
      emissiveIntensity: 0.22,
      metalness: 0.45,
      roughness: 0.22,
      flatShading: true,
    });
    const coreMesh = new THREE.Mesh(coreGeo, primaryMat);
    rootGroup.add(coreMesh);

    // Outer geodesic wireframe shell
    const shellGeo = new THREE.IcosahedronGeometry(1.52, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: t.threeSecondary,
      wireframe: true,
      transparent: true,
      opacity: 0.36,
    });
    const shellMesh = new THREE.Mesh(shellGeo, wireMat);
    rootGroup.add(shellMesh);

    // Tilted Orbital Rings
    const ringGeo1 = new THREE.TorusGeometry(1.95, 0.025, 12, isLowPower ? 48 : 84);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: t.threeAccent,
      transparent: true,
      opacity: 0.65,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.18;
    rootGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.22, 0.018, 10, isLowPower ? 40 : 72);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: t.threeSecondary,
      transparent: true,
      opacity: 0.4,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.y = -Math.PI * 0.35;
    rootGroup.add(ring2);

    // Orbiting particles
    const pCount = isLowPower ? 45 : 95;
    const pPositions = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const r = 1.9 + Math.random() * 1.1;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: t.threeAccent,
      size: 0.055,
      transparent: true,
      opacity: 0.85,
    });
    const particles = new THREE.Points(pGeo, pMat);
    rootGroup.add(particles);

    matsRef.current = {
      primary: primaryMat,
      wire: wireMat,
      ring1: ringMat1,
      ring2: ringMat2,
      particles: pMat,
    };

    // Drag & inertia state
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let velX = 0.0022;
    let velY = 0.006;
    let mouseTargetX = 0;
    let mouseTargetY = 0;

    const dom = renderer.domElement;
    dom.style.touchAction = 'none';

    const onPointerDown = (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      dom.setPointerCapture?.(e.pointerId);
    };

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouseTargetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.45;
      mouseTargetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.45;

      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      velY = dx * 0.011;
      velX = dy * 0.011;
      rootGroup.rotation.y += velY;
      rootGroup.rotation.x += velX;
    };

    const onPointerUp = (e) => {
      isDragging = false;
      dom.releasePointerCapture?.(e.pointerId);
    };

    const onGlobalMouse = (e) => {
      if (isDragging) return;
      mouseTargetX = (e.clientX / window.innerWidth - 0.5) * 0.35;
      mouseTargetY = (e.clientY / window.innerHeight - 0.5) * 0.35;
    };

    dom.addEventListener('pointerdown', onPointerDown);
    dom.addEventListener('pointermove', onPointerMove);
    dom.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('mousemove', onGlobalMouse, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 320;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    let inView = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    let rafId;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!inView || document.hidden) return;

      const elapsed = clock.getElapsedTime();

      if (!isDragging) {
        rootGroup.rotation.y += velY;
        rootGroup.rotation.x += velX;
        // Inertia decay back toward gentle idle rotation
        velY += (0.0045 - velY) * 0.035;
        velX += (0.0012 - velX) * 0.035;
      }

      // Smooth mouse parallax offset on camera
      camera.position.x += (mouseTargetX - camera.position.x) * 0.06;
      camera.position.y += (-mouseTargetY - camera.position.y) * 0.06;
      camera.lookAt(0, 0, 0);

      shellMesh.rotation.y = -elapsed * 0.22;
      ring1.rotation.z = elapsed * 0.35;
      ring2.rotation.z = -elapsed * 0.28;
      particles.rotation.y = elapsed * 0.08;
      coreMesh.position.y = Math.sin(elapsed * 1.4) * 0.06;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      dom.removeEventListener('pointerdown', onPointerDown);
      dom.removeEventListener('pointermove', onPointerMove);
      dom.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('mousemove', onGlobalMouse);
      renderer.dispose();
      coreGeo.dispose();
      shellGeo.dispose();
      ringGeo1.dispose();
      ringGeo2.dispose();
      pGeo.dispose();
      primaryMat.dispose();
      wireMat.dispose();
      ringMat1.dispose();
      ringMat2.dispose();
      pMat.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, [canWebGL]);

  if (!canWebGL) {
    return (
      <div
        className="w-full h-full flex items-center justify-center rounded-2xl border"
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border)' }}
      >
        <div
          className="w-36 h-36 rounded-3xl rotate-12 border-2 flex items-center justify-center shadow-lg"
          style={{ borderColor: 'var(--accent)', background: 'var(--accent-subtle)' }}
        >
          <span className="font-display text-4xl font-black" style={{ color: 'var(--accent)' }}>
            M1
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      data-cursor="drag"
      aria-label="Interactive 3D geometric sculpture — drag to rotate"
      className="w-full h-full cursor-grab active:cursor-grabbing select-none"
    />
  );
};

/* ══════════════════════════════════════════════════════
   2. MORPHING SERVICE 3D CANVAS (browser / phone / pen / store)
   ══════════════════════════════════════════════════════ */
export const Service3DCanvas = ({ activeShape = 'browser' }) => {
  const mountRef = useRef(null);
  const { activeTheme } = useTheme();
  const canWebGL = useCanRenderWebGL();
  const shapeRef = useRef(activeShape);
  const themeRef = useRef(activeTheme);
  const matsRef = useRef([]);

  useEffect(() => {
    shapeRef.current = activeShape;
  }, [activeShape]);

  useEffect(() => {
    themeRef.current = activeTheme;
    matsRef.current.forEach(({ mat, role }) => {
      if (role === 'accent') {
        mat.color.setHex(activeTheme.threeAccent);
        if (mat.emissive) mat.emissive.setHex(activeTheme.threeAccent);
      } else if (role === 'secondary') {
        mat.color.setHex(activeTheme.threeSecondary);
      }
    });
  }, [activeTheme]);

  useEffect(() => {
    if (!canWebGL || !mountRef.current) return;
    const container = mountRef.current;

    let renderer;
    try {
      renderer = createManagedRenderer(container);
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, (container.clientWidth || 300) / (container.clientHeight || 300), 0.1, 100);
    camera.position.set(0, 0.1, 5.4);

    scene.add(new THREE.AmbientLight(0xffffff, 0.85));
    const key = new THREE.DirectionalLight(0xffffff, 1.3);
    key.position.set(3, 5, 5);
    scene.add(key);

    const t = themeRef.current;
    const trackedMats = [];

    const makeAccentMat = (opacity = 1, wireframe = false) => {
      const m = new THREE.MeshStandardMaterial({
        color: t.threeAccent,
        emissive: t.threeAccent,
        emissiveIntensity: 0.25,
        roughness: 0.28,
        metalness: 0.4,
        transparent: opacity < 1,
        opacity,
        wireframe,
      });
      trackedMats.push({ mat: m, role: 'accent' });
      return m;
    };

    const makeSecMat = (opacity = 0.85) => {
      const m = new THREE.MeshStandardMaterial({
        color: t.threeSecondary,
        roughness: 0.35,
        metalness: 0.35,
        transparent: opacity < 1,
        opacity,
      });
      trackedMats.push({ mat: m, role: 'secondary' });
      return m;
    };

    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.4,
      metalness: 0.55,
    });

    // Shape 1: Browser Window
    const browserGroup = new THREE.Group();
    const bBack = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.75, 0.12), frameMat);
    const bTopBar = new THREE.Mesh(new THREE.BoxGeometry(2.54, 0.28, 0.15), makeAccentMat(0.95));
    bTopBar.position.y = 0.71;
    const bCard1 = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.85, 0.16), makeSecMat(0.85));
    bCard1.position.set(-0.4, -0.15, 0.04);
    const bCard2 = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.85, 0.16), makeAccentMat(0.45));
    bCard2.position.set(0.78, -0.15, 0.04);
    browserGroup.add(bBack, bTopBar, bCard1, bCard2);

    // Shape 2: Smartphone
    const phoneGroup = new THREE.Group();
    const pBody = new THREE.Mesh(new THREE.BoxGeometry(1.22, 2.35, 0.16), frameMat);
    const pScreen = new THREE.Mesh(new THREE.BoxGeometry(1.06, 2.08, 0.18), makeAccentMat(0.32));
    const pTile1 = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.52, 0.22), makeAccentMat(0.95));
    pTile1.position.set(0, 0.42, 0.04);
    const pTile2 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.48, 0.22), makeSecMat(0.9));
    pTile2.position.set(-0.23, -0.25, 0.04);
    const pTile3 = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.48, 0.22), makeSecMat(0.65));
    pTile3.position.set(0.23, -0.25, 0.04);
    phoneGroup.add(pBody, pScreen, pTile1, pTile2, pTile3);

    // Shape 3: Stylus / Design Pen + Bezier Ring
    const penGroup = new THREE.Group();
    const penPivot = new THREE.Group();
    penPivot.rotation.z = -Math.PI * 0.22;
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 1.85, 24), frameMat);
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.45, 24), makeSecMat(0.95));
    grip.position.y = -0.35;
    const nib = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.55, 24), makeAccentMat(1));
    nib.rotation.x = Math.PI;
    nib.position.y = -1.18;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.28, 24), makeAccentMat(0.9));
    cap.position.y = 1.05;
    penPivot.add(barrel, grip, nib, cap);
    const penRing = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.03, 14, 64), makeAccentMat(0.7));
    penRing.rotation.x = Math.PI * 0.38;
    penGroup.add(penPivot, penRing);

    // Shape 4: E-Commerce Store Cube
    const storeGroup = new THREE.Group();
    const bagBody = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.55, 1.05), makeAccentMat(0.85));
    bagBody.position.y = -0.15;
    const bagWire = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.75, 1.25), makeSecMat(0.45));
    bagWire.material.wireframe = true;
    bagWire.position.y = -0.15;
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.07, 12, 32, Math.PI), makeSecMat(1));
    handle.position.y = 0.65;
    storeGroup.add(bagBody, bagWire, handle);

    matsRef.current = trackedMats;

    const groups = {
      browser: browserGroup,
      phone: phoneGroup,
      pen: penGroup,
      store: storeGroup,
    };

    Object.entries(groups).forEach(([keyName, g]) => {
      g.scale.setScalar(keyName === shapeRef.current ? 1 : 0.001);
      g.visible = keyName === shapeRef.current;
      scene.add(g);
    });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 300;
      const h = container.clientHeight || 300;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    let inView = true;
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
    });
    io.observe(container);

    let rafId;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!inView || document.hidden) return;
      const elapsed = clock.getElapsedTime();
      const targetKey = shapeRef.current;

      Object.entries(groups).forEach(([k, g]) => {
        const targetScale = k === targetKey ? 1 : 0.001;
        const nextScale = g.scale.x + (targetScale - g.scale.x) * 0.14;
        g.scale.setScalar(nextScale);
        g.visible = nextScale > 0.02;
        if (g.visible) {
          g.rotation.y = Math.sin(elapsed * 0.85) * 0.38;
          g.rotation.x = Math.cos(elapsed * 0.65) * 0.14;
          g.position.y = Math.sin(elapsed * 1.5) * 0.09;
        }
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      renderer.dispose();
      frameMat.dispose();
      trackedMats.forEach(({ mat }) => mat.dispose());
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
    };
  }, [canWebGL]);

  if (!canWebGL) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div
          className="px-6 py-4 rounded-2xl border font-mono text-sm uppercase tracking-widest"
          style={{ borderColor: 'var(--border-accent)', color: 'var(--accent)', background: 'var(--accent-subtle)' }}
        >
          {activeShape}
        </div>
      </div>
    );
  }

  return <div ref={mountRef} className="w-full h-full" aria-hidden="true" />;
};

/* ══════════════════════════════════════════════════════
   3. PINNED PROCESS STEP 3D CANVAS
   ══════════════════════════════════════════════════════ */
export const Process3DCanvas = ({ activeStep = 0 }) => {
  const mountRef = useRef(null);
  const { activeTheme } = useTheme();
  const canWebGL = useCanRenderWebGL();
  const stepRef = useRef(activeStep);
  const themeRef = useRef(activeTheme);
  const matsRef = useRef([]);

  useEffect(() => {
    stepRef.current = activeStep;
  }, [activeStep]);

  useEffect(() => {
    themeRef.current = activeTheme;
    matsRef.current.forEach(({ mat, role }) => {
      if (role === 'accent') {
        mat.color.setHex(activeTheme.threeAccent);
        if (mat.emissive) mat.emissive.setHex(activeTheme.threeAccent);
      } else {
        mat.color.setHex(activeTheme.threeSecondary);
      }
    });
  }, [activeTheme]);

  useEffect(() => {
    if (!canWebGL || !mountRef.current) return;
    const container = mountRef.current;

    let renderer;
    try {
      renderer = createManagedRenderer(container);
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, (container.clientWidth || 300) / (container.clientHeight || 300), 0.1, 100);
    camera.position.set(0, 0, 5.2);

    scene.add(new THREE.AmbientLight(0xffffff, 0.8));
    const dl = new THREE.DirectionalLight(0xffffff, 1.3);
    dl.position.set(4, 4, 4);
    scene.add(dl);

    const t = themeRef.current;
    const tracked = [];
    const accentMat = new THREE.MeshStandardMaterial({
      color: t.threeAccent,
      emissive: t.threeAccent,
      emissiveIntensity: 0.25,
      metalness: 0.45,
      roughness: 0.25,
      flatShading: true,
    });
    const secMat = new THREE.MeshBasicMaterial({
      color: t.threeSecondary,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    });
    tracked.push({ mat: accentMat, role: 'accent' }, { mat: secMat, role: 'secondary' });
    matsRef.current = tracked;

    // Step 0: Compass Octahedron
    const g0 = new THREE.Group();
    g0.add(new THREE.Mesh(new THREE.OctahedronGeometry(1.35, 0), accentMat));
    const g0Ring = new THREE.Mesh(new THREE.TorusGeometry(1.85, 0.03, 12, 64), secMat);
    g0Ring.rotation.x = Math.PI * 0.4;
    g0.add(g0Ring);

    // Step 1: Design TorusKnot
    const g1 = new THREE.Group();
    g1.add(new THREE.Mesh(new THREE.TorusKnotGeometry(1.0, 0.32, 72, 12), secMat));
    g1.add(new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 20), accentMat));

    // Step 2: Engineering Matrix Cubes
    const g2 = new THREE.Group();
    const cubeGeo = new THREE.BoxGeometry(0.45, 0.45, 0.45);
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          if (Math.abs(x) + Math.abs(y) + Math.abs(z) >= 2) {
            const m = new THREE.Mesh(cubeGeo, (x + y + z) % 2 === 0 ? accentMat : secMat);
            m.position.set(x * 0.65, y * 0.65, z * 0.65);
            g2.add(m);
          }
        }
      }
    }

    // Step 3: Launch Geodesic Core + Twin Rings
    const g3 = new THREE.Group();
    g3.add(new THREE.Mesh(new THREE.DodecahedronGeometry(1.15, 0), accentMat));
    const rA = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.035, 12, 64), secMat);
    const rB = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.025, 12, 64), accentMat);
    rA.rotation.x = 0.7;
    rB.rotation.y = 0.9;
    g3.add(rA, rB);

    const stepGroups = [g0, g1, g2, g3];
    stepGroups.forEach((g, idx) => {
      g.scale.setScalar(idx === stepRef.current ? 1 : 0.001);
      g.visible = idx === stepRef.current;
      scene.add(g);
    });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 300;
      const h = container.clientHeight || 300;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    let inView = true;
    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
    });
    io.observe(container);

    let rafId;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!inView || document.hidden) return;
      const elapsed = clock.getElapsedTime();
      const targetIdx = stepRef.current;

      stepGroups.forEach((g, i) => {
        const targetScale = i === targetIdx ? 1 : 0.001;
        const s = g.scale.x + (targetScale - g.scale.x) * 0.14;
        g.scale.setScalar(s);
        g.visible = s > 0.02;
        if (g.visible) {
          g.rotation.y = elapsed * 0.55;
          g.rotation.x = Math.sin(elapsed * 0.6) * 0.25;
        }
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      renderer.dispose();
      accentMat.dispose();
      secMat.dispose();
      cubeGeo.dispose();
      if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
    };
  }, [canWebGL]);

  if (!canWebGL) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <span className="font-display text-6xl font-black opacity-30" style={{ color: 'var(--accent)' }}>
          0{activeStep + 1}
        </span>
      </div>
    );
  }

  return <div ref={mountRef} className="w-full h-full" aria-hidden="true" />;
};
