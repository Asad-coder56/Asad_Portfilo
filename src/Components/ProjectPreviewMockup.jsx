import React from 'react';

/* ─── Domain-specific configs so every project looks visually unique ─── */
const PROJECT_UI = {
  cuemetrics: {
    layout: 'bracket-booking',
    bg: '#0b1c2b', surface: '#122b40', card: '#1a3f5c', accent: '#38bdf8', accent2: '#14b8a6',
    text: '#f8fafc', muted: '#94a3b8', light: false,
    nav: ['Brackets', 'Tables', 'Rankings'],
    title: 'Spring Open Championship', sub: 'Round Robin · Knockout · 60s Forfeit Cron',
    tables: [
      { name: 'Table 01', status: 'LIVE', score: '4 - 2' },
      { name: 'Table 02', status: 'LIVE', score: '3 - 3' },
      { name: 'Table 03', status: 'OPEN', score: 'Book' },
    ],
    bracket: ['R. Khan (4)', 'A. Ali (2)', 'M. Raza (4)', 'S. Tariq (1)'],
  },
  trunorth: {
    layout: 'saas-analytics',
    bg: '#f1f5f9', surface: '#e2e8f0', card: '#ffffff', accent: '#2563eb', accent2: '#10b981',
    text: '#0f172a', muted: '#475569', light: true,
    nav: ['Accounts', 'Pay-in-4', 'SendGrid'],
    title: 'Settlement & 4-Pay Hub', sub: 'Authorize.net · 10k Bulk Import · Webhooks',
    kpis: [{ l: 'Cleared', v: '$48.2k' }, { l: 'Pay-in-4', v: '98.4%' }, { l: 'Records', v: '10,000' }],
    bars: [38, 56, 49, 72, 68, 88, 94],
  },
  recruiter: {
    layout: 'ai-score-split',
    bg: '#f8fafc', surface: '#eef2ff', card: '#ffffff', accent: '#4f46e5', accent2: '#06b6d4',
    text: '#0f172a', muted: '#475569', light: true,
    nav: ['Talent', 'ATS', 'Socket.IO'],
    title: 'GI 2 AI Talent Match', sub: 'PDF/DOCX CV Parser · Real-Time Recruiter Chat',
    score: 96, scoreLabel: 'AI MATCH',
    items: [
      { label: 'Senior ML Engineer · Parsed CV', badge: '96%' },
      { label: 'Full Stack React / Node.js', badge: '92%' },
      { label: 'Socket.IO Live Interview', badge: 'CHAT' },
    ],
  },
  'highbridge-snooker': {
    layout: 'bracket-booking',
    bg: '#071c10', surface: '#0c2b19', card: '#14532d', accent: '#22c55e', accent2: '#eab308',
    text: '#f0fdf4', muted: '#a7f3d0', light: false,
    nav: ['24/7 Book', 'Leagues', 'Breaks'],
    title: 'Berrow & Highbridge Snooker', sub: '3 Tables 24/7 · Lifetime Break Stats · DB Indexed',
    tables: [
      { name: 'Table 1 · Match', status: 'BOOKED', score: '19:00' },
      { name: 'Table 2 · Star', status: 'OPEN', score: 'Reserve' },
      { name: 'Table 3 · Club', status: 'OPEN', score: 'Reserve' },
    ],
    bracket: ['High Break: 134', 'Div 1 Leader', 'Frames: 42-11', 'JWT Secured'],
  },
  scsm: {
    layout: 'map-3d-showcase',
    variant: 'hotspot',
    bg: '#091322', surface: '#0f1f36', card: '#142845', accent: '#3b82f6', accent2: '#10b981',
    text: '#f8fafc', muted: '#94a3b8', light: false,
    nav: ['Lodge', 'AI Triage', 'Hotspots'],
    title: 'Civic Complaint & Hotspot AI', sub: 'PyTorch FastAPI NLP · Socket.IO · Duplicate Merge',
    tags: ['Water: 98% AI', 'TF-IDF Merge', '4 Active Zones'],
  },
  fineflow: {
    layout: 'saas-analytics',
    bg: '#f8fafc', surface: '#f1f5f9', card: '#ffffff', accent: '#ef4444', accent2: '#3b82f6',
    text: '#0f172a', muted: '#475569', light: true,
    nav: ['Fleet', 'Appeals', 'Groq AI'],
    title: 'Fleet PCN & Appeal Analytics', sub: 'IMAP Fine Scan · Groq AI Assistant · Stripe & jsPDF',
    kpis: [{ l: 'Win Rate', v: '84%' }, { l: 'Appeals', v: '142' }, { l: 'Groq AI', v: 'Online' }],
    bars: [44, 62, 58, 79, 86, 74, 92],
  },
  'watt-machinery': {
    layout: 'map-3d-showcase',
    variant: 'laser',
    bg: '#0f1219', surface: '#171c26', card: '#1e2433', accent: '#ef4444', accent2: '#3b82f6',
    text: '#f9fafb', muted: '#9ca3af', light: false,
    nav: ['Fiber Lasers', 'CNC', 'CAD Docs'],
    title: 'Industrial Fiber Laser Portal', sub: 'Strapi v5 Headless CMS · CAD Manuals & Agent Hub',
    tags: ['12kW Fiber', 'Tube CNC', 'CAD Downloads'],
  },
  matchxpert: {
    layout: 'ai-score-split',
    bg: '#160134', surface: '#21094a', card: '#2a0f5c', accent: '#6772e5', accent2: '#2ecc71',
    text: '#ffffff', muted: '#c4b5fd', light: false,
    nav: ['ATS Scan', 'Rewriter', 'Stripe'],
    title: 'MatchXpert ATS Analyzer', sub: 'OpenAI Resume Parser · Credit Billing (40+ Users)',
    score: 94, scoreLabel: 'ATS FIT',
    items: [
      { label: 'Strengths: React · Node · SQL', badge: 'PASS' },
      { label: 'AI Bullet Rewrite Applied', badge: '+18%' },
      { label: 'ATS PDF Resume Export', badge: 'READY' },
    ],
  },
  'moms-natural': {
    layout: 'ecommerce-grid',
    bg: '#fffbeb', surface: '#fef3c7', card: '#ffffff', accent: '#d97706', accent2: '#15803d',
    text: '#1c1917', muted: '#78716c', light: true,
    nav: ['EN', 'AR', 'NL', 'TR'],
    title: "Mom's Natural Granola", sub: '4-Language i18n · Extra Virgin Olive Oil · Video Hero',
    products: [
      { name: 'Honey Almond Granola', price: '$12.50', tag: 'ORGANIC' },
      { name: 'Dark Choco Olive', price: '$13.90', tag: '4 LANGS' },
    ],
  },
  humanlyk9: {
    layout: 'ai-score-split',
    bg: '#fffaf0', surface: '#fef3c7', card: '#ffffff', accent: '#f59e0b', accent2: '#10b981',
    text: '#1f2937', muted: '#6b7280', light: true,
    nav: ['Meal Quiz', 'Recipes', 'Plans'],
    title: 'Custom Canine Meal Quiz', sub: '4-Step Dog Profile · Fresh Human-Grade Portions',
    score: 98, scoreLabel: 'PLAN FIT',
    items: [
      { label: 'Golden Retriever · 28kg Active', badge: 'STEP 2' },
      { label: 'Turkey & Sweet Potato Bowl', badge: '420g/d' },
      { label: 'Weekly Fresh Subscription', badge: '20% OFF' },
    ],
  },
  vtax: {
    layout: 'map-3d-showcase',
    variant: 'iot',
    bg: '#06101e', surface: '#0b1b33', card: '#102544', accent: '#06b6d4', accent2: '#8b5cf6',
    text: '#f8fafc', muted: '#94a3b8', light: false,
    nav: ['IoT Grid', 'Vehicles', 'Media'],
    title: 'VTAX — Innovating Tomorrow', sub: 'Smart Home & Vehicle IoT · 4 Divisions · 10+ Yrs',
    tags: ['Smart Home IoT', '142 Vehicles', 'React Spring'],
  },
  bookdesign: {
    layout: 'map-3d-showcase',
    variant: 'book',
    bg: '#0d1b2a', surface: '#14263b', card: '#1b314b', accent: '#eab308', accent2: '#38bdf8',
    text: '#f8fafc', muted: '#cbd5e1', light: false,
    nav: ['3D Reader', 'PoetryDB', 'Library'],
    title: 'Stanza-Aware 3D Flipbook', sub: 'Edgar Allan Poe · Smart Typesetting · MySQL2 API',
    tags: ['3D Page Curl', 'Zero Stanza Split', 'PoetryDB'],
  },
  'mra-developers': {
    layout: 'map-3d-showcase',
    variant: 'webgl',
    bg: '#09111f', surface: '#0f1c33', card: '#152542', accent: '#3b82f6', accent2: '#eab308',
    text: '#f8fafc', muted: '#94a3b8', light: false,
    nav: ['3D Lab', 'Services', 'Work'],
    title: 'MRA Developers 3D Studio', sub: 'Three.js · Spline 3D · WebGL Fluid & GSAP Scroll',
    tags: ['WebGL Fluid', 'Spline 3D', '60 FPS Tilt'],
  },
  'phantom-products': {
    layout: 'ecommerce-grid',
    bg: '#090a0d', surface: '#12141c', card: '#191c26', accent: '#ef4444', accent2: '#f8fafc',
    text: '#f8fafc', muted: '#94a3b8', light: false,
    nav: ['Men', 'Women', 'Phantom 4'],
    title: 'UA Phantom 4 Drop', sub: 'Run Shoe Tech · Street Style Drip · Mega-Menu',
    products: [
      { name: 'UA Phantom 4 Chrome', price: '₹14,999', tag: 'DROP' },
      { name: 'UA HOVR 24/7 Storm', price: '₹13,499', tag: 'NEW' },
    ],
  },
  'wise-ai': {
    layout: 'saas-analytics',
    bg: '#1e1e2f', surface: '#25273d', card: '#2d304a', accent: '#007bff', accent2: '#38bdf8',
    text: '#ffffff', muted: '#cbd5e1', light: false,
    nav: ['Predict', 'Syllabus', 'Metrics'],
    title: 'WISE AI Performance ML', sub: 'Random Forest · 20k Kaggle Rows · EN/UR Syllabus',
    kpis: [{ l: 'Predicted', v: '86.4%' }, { l: 'Dataset', v: '20,000' }, { l: 'Syllabus', v: 'EN / UR' }],
    bars: [52, 61, 64, 73, 78, 84, 91],
  },
  techsolutions: {
    layout: 'ecommerce-grid',
    bg: '#002626', surface: '#003232', card: '#003e3e', accent: '#adcb21', accent2: '#0093af',
    text: '#ffffff', muted: '#cbd5e1', light: false,
    nav: ['Hardware', 'Wishlist', 'Cart (3)'],
    title: 'TechSolutions Store', sub: 'React 19 + TypeScript · Express v5 + MySQL2 Admin',
    products: [
      { name: 'RTX Workstation Pro', price: 'Featured', tag: 'IN STOCK' },
      { name: 'Fly-to-Cart & Admin', price: 'JWT + SQL', tag: 'LIVE' },
    ],
  },
  'med-one-lab': {
    layout: 'healthcare-portal',
    bg: '#f8fafc', surface: '#eff6ff', card: '#ffffff', accent: '#0a2463', accent2: '#0ea5e9',
    text: '#0f172a', muted: '#475569', light: true,
    nav: ['Tests', 'Home Visit', 'Portal'],
    title: 'Med One Lab — Lahore', sub: 'Diagnostic Catalog · Home Collection · jsPDF & PWA',
    tests: [
      { name: 'Complete Blood Count (CBC)', meta: 'Same Day · Lahore', tag: 'LAB' },
      { name: 'Home Sample Collection', meta: 'Multi-Branch Dispatch', tag: 'BOOK' },
      { name: 'Patient Portal & Clock-In', meta: 'jsPDF Report Download', tag: 'PWA' },
    ],
  },
};

const ProjectPreviewMockup = ({ project, tall = false }) => {
  const ui = PROJECT_UI[project.slug] || PROJECT_UI.cuemetrics;
  const borderCol = ui.light ? 'rgba(15, 23, 42, 0.10)' : 'rgba(255, 255, 255, 0.11)';

  return (
    <div
      className={`w-full h-full select-none overflow-hidden flex flex-col justify-between ${tall ? 'p-4 sm:p-6 gap-3.5' : 'p-2.5 sm:p-3 gap-2'}`}
      style={{
        background: `radial-gradient(circle at 85% 20%, ${ui.accent2}24, transparent 55%), radial-gradient(circle at 15% 85%, ${ui.accent}1a, transparent 55%), ${ui.bg}`,
        color: ui.text,
      }}
    >
      {/* Top App Bar */}
      <div
        className={`flex items-center justify-between gap-2 rounded-xl border ${tall ? 'px-4 py-2 text-xs' : 'px-2.5 py-1 text-[9px]'}`}
        style={{ background: ui.card, borderColor: borderCol }}
      >
        <div className="flex items-center gap-1.5 min-w-0 font-mono">
          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: ui.accent }} />
          <span className="font-bold truncate">{project.title}</span>
        </div>
        <div className={`hidden sm:flex items-center font-mono flex-shrink-0 ${tall ? 'gap-3 text-[10px]' : 'gap-2 text-[7.5px]'}`} style={{ color: ui.muted }}>
          {ui.nav.map((n) => (
            <span key={n}>{n}</span>
          ))}
        </div>
      </div>

      {/* ─── LAYOUT A: SaaS Analytics Dashboard (KPIs + Bar Chart) ─── */}
      {ui.layout === 'saas-analytics' && (
        <div className={`grid flex-1 items-center ${tall ? 'sm:grid-cols-12 gap-4' : 'grid-cols-12 gap-2'}`}>
          <div className={`${tall ? 'sm:col-span-6' : 'col-span-6'} min-w-0 flex flex-col justify-center`}>
            <div className={`font-display font-black leading-tight ${tall ? 'text-lg sm:text-2xl' : 'text-[11px] sm:text-xs'}`}>{ui.title}</div>
            <div className={`font-mono truncate mt-0.5 ${tall ? 'text-xs' : 'text-[8px]'}`} style={{ color: ui.muted }}>{ui.sub}</div>
            <div className={`grid grid-cols-3 gap-1.5 ${tall ? 'mt-3.5' : 'mt-2'}`}>
              {ui.kpis.map((k) => (
                <div key={k.l} className={`rounded-lg border ${tall ? 'p-2.5' : 'p-1.5'}`} style={{ background: ui.card, borderColor: borderCol }}>
                  <div className={`font-display font-black ${tall ? 'text-base' : 'text-[10px]'}`} style={{ color: ui.accent }}>{k.v}</div>
                  <div className={`font-mono truncate ${tall ? 'text-[9px]' : 'text-[7px]'}`} style={{ color: ui.muted }}>{k.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className={`${tall ? 'sm:col-span-6 p-4' : 'col-span-6 p-2'} h-full max-h-[190px] rounded-xl border flex flex-col justify-between`} style={{ background: ui.card, borderColor: borderCol }}>
            <div className="flex items-center justify-between font-mono text-[8px]" style={{ color: ui.muted }}>
              <span>LIVE ANALYTICS</span>
              <span style={{ color: ui.accent2 }}>▲ +24%</span>
            </div>
            <div className="flex items-end justify-between gap-1.5 flex-1 pt-2">
              {ui.bars.map((h, i) => (
                <div key={i} className="flex-1 rounded-t-md transition-all" style={{ height: `${h}%`, background: i === ui.bars.length - 1 ? ui.accent2 : ui.accent, opacity: 0.7 + i * 0.04 }} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ─── LAYOUT B: Bracket & Live Table Booking ─── */}
      {ui.layout === 'bracket-booking' && (
        <div className={`grid flex-1 items-center ${tall ? 'sm:grid-cols-12 gap-4' : 'grid-cols-12 gap-2'}`}>
          <div className={`${tall ? 'sm:col-span-6' : 'col-span-6'} min-w-0 flex flex-col gap-1.5`}>
            <div className={`font-display font-black leading-tight ${tall ? 'text-lg sm:text-xl' : 'text-[10.5px] sm:text-xs'}`}>{ui.title}</div>
            <div className={`font-mono truncate ${tall ? 'text-xs mb-1' : 'text-[7.5px]'}`} style={{ color: ui.muted }}>{ui.sub}</div>
            {ui.tables.map((tb) => (
              <div key={tb.name} className={`flex items-center justify-between rounded-lg border ${tall ? 'px-3 py-1.5 text-xs' : 'px-2 py-1 text-[8px]'}`} style={{ background: ui.surface, borderColor: borderCol }}>
                <span className="font-semibold truncate">{tb.name}</span>
                <span className="font-mono font-bold px-1.5 py-0.5 rounded text-[8px]" style={{ background: `${ui.accent2}26`, color: ui.accent2 }}>{tb.status} · {tb.score}</span>
              </div>
            ))}
          </div>
          <div className={`${tall ? 'sm:col-span-6 p-3.5' : 'col-span-6 p-2'} rounded-xl border flex flex-col justify-center gap-1.5`} style={{ background: ui.card, borderColor: `${ui.accent}44` }}>
            <div className="font-mono text-[8px] uppercase tracking-wider mb-0.5" style={{ color: ui.accent }}>Tournament / League Matrix</div>
            <div className="grid grid-cols-2 gap-1.5">
              {ui.bracket.map((b) => (
                <div key={b} className={`rounded-lg border font-mono truncate ${tall ? 'px-2.5 py-2 text-[10px]' : 'px-1.5 py-1 text-[7.5px]'}`} style={{ background: ui.surface, borderColor: borderCol }}>
                  {b}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ─── LAYOUT C: AI Circular Score Ring + Insights ─── */}
      {ui.layout === 'ai-score-split' && (
        <div className={`grid flex-1 items-center ${tall ? 'sm:grid-cols-12 gap-4' : 'grid-cols-12 gap-2'}`}>
          <div className={`${tall ? 'sm:col-span-5' : 'col-span-5'} flex flex-col items-center justify-center rounded-xl border ${tall ? 'p-4' : 'p-2'}`} style={{ background: ui.card, borderColor: `${ui.accent}40` }}>
            <svg viewBox="0 0 100 100" className={tall ? 'w-24 h-24' : 'w-14 h-14'}>
              <circle cx="50" cy="50" r="40" fill="none" stroke={borderCol} strokeWidth="9" />
              <circle cx="50" cy="50" r="40" fill="none" stroke={ui.accent2} strokeWidth="9" strokeDasharray={`${ui.score * 2.51} 251`} strokeLinecap="round" transform="rotate(-90 50 50)" />
              <text x="50" y="54" textAnchor="middle" fill={ui.text} fontSize="22" fontWeight="900" fontFamily="system-ui">{ui.score}%</text>
            </svg>
            <div className={`font-mono font-bold mt-1 ${tall ? 'text-[10px]' : 'text-[7px]'}`} style={{ color: ui.accent2 }}>{ui.scoreLabel}</div>
          </div>
          <div className={`${tall ? 'sm:col-span-7' : 'col-span-7'} min-w-0 flex flex-col gap-1.5`}>
            <div className={`font-display font-black leading-tight ${tall ? 'text-lg sm:text-xl' : 'text-[10.5px] sm:text-xs'}`}>{ui.title}</div>
            <div className={`font-mono truncate ${tall ? 'text-xs mb-1' : 'text-[7.5px]'}`} style={{ color: ui.muted }}>{ui.sub}</div>
            {ui.items.map((it) => (
              <div key={it.label} className={`flex items-center justify-between gap-1 rounded-lg border ${tall ? 'px-3 py-1.5 text-xs' : 'px-2 py-1 text-[8px]'}`} style={{ background: ui.card, borderColor: borderCol }}>
                <span className="truncate font-medium">{it.label}</span>
                <span className="font-mono font-bold px-1.5 py-0.5 rounded text-[7.5px]" style={{ background: `${ui.accent}24`, color: ui.light ? ui.accent : ui.accent2 }}>{it.badge}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─── LAYOUT D: E-Commerce Product Storefront Grid ─── */}
      {ui.layout === 'ecommerce-grid' && (
        <div className={`grid flex-1 items-center ${tall ? 'sm:grid-cols-12 gap-4' : 'grid-cols-12 gap-2'}`}>
          <div className={`${tall ? 'sm:col-span-5' : 'col-span-5'} min-w-0`}>
            <div className={`font-display font-black leading-tight ${tall ? 'text-lg sm:text-2xl' : 'text-[11px] sm:text-xs'}`}>{ui.title}</div>
            <div className={`font-mono mt-1 ${tall ? 'text-xs' : 'text-[7.5px] line-clamp-2'}`} style={{ color: ui.muted }}>{ui.sub}</div>
            <span className={`inline-block rounded-lg font-mono font-bold ${tall ? 'mt-3 px-3 py-1.5 text-xs' : 'mt-1.5 px-2 py-0.5 text-[8px]'}`} style={{ background: ui.accent, color: ui.accent === '#adcb21' ? '#002626' : '#ffffff' }}>
              Shop Collection →
            </span>
          </div>
          <div className={`${tall ? 'sm:col-span-7 gap-3' : 'col-span-7 gap-1.5'} grid grid-cols-2`}>
            {ui.products.map((pr) => (
              <div key={pr.name} className={`rounded-xl border flex flex-col justify-between ${tall ? 'p-3.5' : 'p-2'}`} style={{ background: ui.card, borderColor: `${ui.accent}44` }}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="w-6 h-6 rounded-lg flex items-center justify-center text-[10px] font-bold" style={{ background: `${ui.accent}26`, color: ui.accent }}>★</span>
                  <span className="font-mono text-[7.5px] font-bold px-1.5 py-0.5 rounded" style={{ background: `${ui.accent2}24`, color: ui.light ? ui.accent2 : ui.accent }}>{pr.tag}</span>
                </div>
                <div className={`font-bold truncate ${tall ? 'text-xs' : 'text-[8.5px]'}`}>{pr.name}</div>
                <div className={`font-mono font-black mt-0.5 ${tall ? 'text-sm' : 'text-[9px]'}`} style={{ color: ui.accent }}>{pr.price}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─── LAYOUT E: Healthcare Diagnostic Portal (Med One Lab) ─── */}
      {ui.layout === 'healthcare-portal' && (
        <div className={`grid flex-1 items-center ${tall ? 'sm:grid-cols-12 gap-4' : 'grid-cols-12 gap-2'}`}>
          <div className={`${tall ? 'sm:col-span-5' : 'col-span-5'} min-w-0`}>
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[8px] font-mono font-bold mb-1.5" style={{ background: `${ui.accent2}20`, color: ui.accent }}>
              + LAHORE DIAGNOSTICS
            </div>
            <div className={`font-display font-black leading-tight ${tall ? 'text-lg sm:text-2xl' : 'text-[11px] sm:text-xs'}`}>{ui.title}</div>
            <div className={`font-mono mt-1 ${tall ? 'text-xs' : 'text-[7.5px] line-clamp-2'}`} style={{ color: ui.muted }}>{ui.sub}</div>
          </div>
          <div className={`${tall ? 'sm:col-span-7 gap-2' : 'col-span-7 gap-1'} flex flex-col`}>
            {ui.tests.map((ts) => (
              <div key={ts.name} className={`flex items-center justify-between gap-2 rounded-xl border ${tall ? 'px-3.5 py-2 text-xs' : 'px-2 py-1 text-[8px]'}`} style={{ background: ui.card, borderColor: borderCol }}>
                <div className="min-w-0">
                  <div className="font-bold truncate">{ts.name}</div>
                  {tall && <div className="text-[10px] font-mono" style={{ color: ui.muted }}>{ts.meta}</div>}
                </div>
                <span className="font-mono font-bold px-1.5 py-0.5 rounded text-[7.5px]" style={{ background: `${ui.accent2}22`, color: ui.accent }}>{ts.tag}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─── LAYOUT F: Custom Graphics (Hotspot Radar / Laser / IoT / 3D Book / WebGL) ─── */}
      {ui.layout === 'map-3d-showcase' && (
        <div className={`grid flex-1 items-center ${tall ? 'sm:grid-cols-12 gap-4' : 'grid-cols-12 gap-2'}`}>
          <div className={`${tall ? 'sm:col-span-6' : 'col-span-6'} min-w-0`}>
            <div className={`font-display font-black leading-tight ${tall ? 'text-lg sm:text-2xl' : 'text-[11px] sm:text-xs'}`}>{ui.title}</div>
            <div className={`font-mono mt-1 ${tall ? 'text-xs' : 'text-[7.5px] line-clamp-2'}`} style={{ color: ui.muted }}>{ui.sub}</div>
            <div className="flex flex-wrap gap-1 mt-2">
              {ui.tags.map((tg) => (
                <span key={tg} className={`rounded border font-mono font-semibold ${tall ? 'px-2 py-0.5 text-[10px]' : 'px-1.5 py-0.5 text-[7px]'}`} style={{ background: `${ui.accent}1c`, borderColor: `${ui.accent}44`, color: ui.text }}>
                  {tg}
                </span>
              ))}
            </div>
          </div>
          <div className={`${tall ? 'sm:col-span-6 p-3' : 'col-span-6 p-2'} h-full max-h-[190px] rounded-xl border flex items-center justify-center`} style={{ background: ui.card, borderColor: borderCol }}>
            <svg viewBox="0 0 180 100" className="w-full h-full">
              {ui.variant === 'hotspot' && (
                <>
                  <circle cx="90" cy="50" r="38" fill={ui.accent} fillOpacity="0.12" stroke={ui.accent} strokeDasharray="4 4" />
                  <circle cx="90" cy="50" r="20" fill={ui.accent} fillOpacity="0.25" />
                  <circle cx="90" cy="50" r="5" fill={ui.accent2} />
                  <circle cx="48" cy="34" r="10" fill={ui.accent2} fillOpacity="0.3" />
                  <circle cx="132" cy="68" r="12" fill="#f59e0b" fillOpacity="0.3" />
                </>
              )}
              {ui.variant === 'laser' && (
                <>
                  <line x1="20" y1="68" x2="160" y2="68" stroke={ui.accent} strokeWidth="2" strokeDasharray="6 4" />
                  <polygon points="75,20 105,20 90,66" fill={ui.accent2} fillOpacity="0.75" />
                  <circle cx="90" cy="68" r="8" fill={ui.accent} fillOpacity="0.45" />
                  <circle cx="90" cy="68" r="3" fill="#ffffff" />
                </>
              )}
              {ui.variant === 'iot' && (
                <>
                  <line x1="40" y1="30" x2="90" y2="52" stroke={ui.accent} strokeWidth="1.5" />
                  <line x1="140" y1="28" x2="90" y2="52" stroke={ui.accent2} strokeWidth="1.5" />
                  <line x1="50" y1="80" x2="90" y2="52" stroke={ui.accent} strokeWidth="1.5" />
                  <line x1="135" y1="78" x2="90" y2="52" stroke={ui.accent2} strokeWidth="1.5" />
                  <circle cx="90" cy="52" r="12" fill={ui.accent} fillOpacity="0.3" stroke={ui.accent} />
                  <circle cx="40" cy="30" r="6" fill={ui.accent2} />
                  <circle cx="140" cy="28" r="6" fill={ui.accent} />
                  <circle cx="50" cy="80" r="6" fill={ui.accent} />
                  <circle cx="135" cy="78" r="6" fill={ui.accent2} />
                </>
              )}
              {ui.variant === 'book' && (
                <>
                  <rect x="26" y="14" width="60" height="72" rx="4" fill={ui.surface} stroke={ui.accent} />
                  <rect x="92" y="14" width="60" height="72" rx="4" fill={ui.surface} stroke={ui.accent2} />
                  <line x1="36" y1="32" x2="76" y2="32" stroke={ui.accent} strokeWidth="2.5" />
                  <line x1="36" y1="44" x2="70" y2="44" stroke={ui.muted} strokeWidth="2" />
                  <line x1="102" y1="32" x2="142" y2="32" stroke={ui.accent2} strokeWidth="2.5" />
                  <line x1="102" y1="44" x2="136" y2="44" stroke={ui.muted} strokeWidth="2" />
                </>
              )}
              {ui.variant === 'webgl' && (
                <>
                  <polygon points="90,10 135,34 135,70 90,94 45,70 45,34" fill={ui.accent} fillOpacity="0.16" stroke={ui.accent} strokeWidth="1.5" />
                  <polygon points="90,24 120,40 120,64 90,80 60,64 60,40" fill={ui.accent2} fillOpacity="0.2" stroke={ui.accent2} />
                  <circle cx="90" cy="52" r="6" fill={ui.accent} />
                </>
              )}
            </svg>
          </div>
        </div>
      )}

      {/* Bottom Status Strip */}
      <div className={`flex items-center justify-between font-mono ${tall ? 'text-[10px]' : 'text-[7.5px]'}`} style={{ color: ui.muted }}>
        <span className="truncate">{project.slug}.app</span>
        <span style={{ color: ui.accent }}>● {project.status || 'Live'}</span>
      </div>
    </div>
  );
};

export default ProjectPreviewMockup;
