// Centralized editable configuration for portfolio & Med One Solutions agency details.
// Keep stats, testimonials, clientLogos, and responseTimeText empty until you have real verified data;
// sections backed by empty arrays or empty strings are automatically hidden.

export const siteConfig = {
  owner: {
    fullName: "Muhammad Asad Kamal Shah",
    shortName: "Asad Kamal",
    initials: "AK",
    roleTitle: "Full Stack Developer",
    secondaryRole: "MERN · MySQL · Python AI Engineer",
    location: "Islamabad, Pakistan",
    experienceYears: "2+",
    educationHighlight: "BS Software Engineering (CGPA 3.38/4.00) · Pursuing MS in SE / AI",
    availabilityBadge: "Full Stack Developer · Available for Projects",
  },

  // Editable response time or availability note (e.g. "We usually reply within 2 hours").
  // Leave empty ("") to hide this notice cleanly.
  responseTimeText: "",

  contact: {
    email: "kamalasad57@gmail.com",
    phone: "+92 305 1958933",
    phoneHref: "tel:+923051958933",
    whatsappNumber: "923051958933",
    whatsappUrl: "https://wa.me/923051958933",
    location: "Islamabad, Pakistan",
  },

  socials: {
    github: "https://github.com/Asad-coder56",
    linkedin: "https://www.linkedin.com/in/muhammad-asad-kamal-shah-076053318",
    email: "mailto:kamalasad57@gmail.com",
    // Optional extras — hidden automatically when empty:
    twitter: "",
    instagram: "",
    agencyWebsite: "",
  },

  // Optional EmailJS configuration for direct email submissions from the Contact form.
  // When empty, form submissions open a pre-filled WhatsApp brief or mailto fallback.
  emailjs: {
    serviceId: "",
    templateId: "",
    publicKey: "",
  },

  // Real client/agency data ONLY. Keep empty until verified; hidden automatically when empty.
  stats: [
    // Example: { value: "100%", label: "Client Satisfaction" }
  ],

  testimonials: [
    // Example: { name: "...", role: "...", company: "...", content: "...", rating: 5 }
  ],

  clientLogos: [
    // Example: { name: "Client Name", url: "https://..." }
  ],

  projectIdeaOptions: [
    { id: "Website", label: "Website", hint: "High-converting marketing site or corporate portal" },
    { id: "App", label: "App", hint: "Custom SaaS platform, dashboard, or mobile-ready web app" },
    { id: "Design", label: "Design", hint: "UI/UX system, interactive prototype, and brand identity" },
    { id: "E-commerce", label: "E-commerce", hint: "Fast online storefront with payments & order flows" },
    { id: "Marketing", label: "Marketing", hint: "Landing pages, SEO structure & conversion funnels" },
  ],

  services: [
    {
      id: "web",
      number: "01",
      title: "Web Platforms & SaaS",
      shortTag: "Web",
      shape: "browser",
      summary: "Fast, conversion-ready websites and multi-role SaaS products built to scale.",
      example: "Built CueMetrics & TrueNorth serving live clubs and US payment workflows.",
      deliverables: ["React / Vite Frontends", "REST APIs & Databases", "Payment & Email Integrations"],
      ideaValue: "Website",
    },
    {
      id: "apps",
      number: "02",
      title: "Apps & AI Systems",
      shortTag: "Apps",
      shape: "phone",
      summary: "Interactive web apps, real-time dashboards, and practical AI-powered tools.",
      example: "Engineered MatchXpert AI resume analysis and SCSM real-time triage.",
      deliverables: ["Real-Time Socket.IO", "OpenAI & FastAPI ML", "Role-Based Portals"],
      ideaValue: "App",
    },
    {
      id: "design",
      number: "03",
      title: "UI/UX & Interactive Design",
      shortTag: "Design",
      shape: "pen",
      summary: "Distinctive interfaces with purposeful motion that turn visitors into inquiries.",
      example: "Crafted 3D WebGL agency showcases and multi-lingual brand experiences.",
      deliverables: ["Design Systems", "3D & Motion UI", "Responsive Prototypes"],
      ideaValue: "Design",
    },
    {
      id: "ecommerce",
      number: "04",
      title: "E-Commerce & Growth",
      shortTag: "E-commerce",
      shape: "store",
      summary: "Storefronts, custom configurators, and checkout flows built for conversion.",
      example: "Delivered Mom's Natural (4 languages) and PhantomProducts storefronts.",
      deliverables: ["Custom Storefronts", "Checkout & Subscriptions", "Speed & SEO Polish"],
      ideaValue: "E-commerce",
    },
  ],

  processSteps: [
    {
      step: "01",
      title: "Discover & Scope",
      shape: "compass",
      headline: "Map the goal before writing a line of code.",
      detail: "We align on your audience, core features, and timeline so every sprint moves toward measurable business results.",
    },
    {
      step: "02",
      title: "Design & Prototype",
      shape: "wireframe",
      headline: "Shape an interface visitors remember.",
      detail: "Interactive wireframes, visual hierarchy, and responsive layouts built around clarity and conversion.",
    },
    {
      step: "03",
      title: "Build & Integrate",
      shape: "matrix",
      headline: "Production engineering, end to end.",
      detail: "Clean React interfaces, resilient Node.js or Python APIs, secure auth, and real payment/messaging integrations.",
    },
    {
      step: "04",
      title: "Launch & Support",
      shape: "core",
      headline: "Ship fast, monitor, and keep improving.",
      detail: "Thorough testing across devices, performance tuning, smooth deployment, and dependable after-launch care.",
    },
  ],

  howWeWork: [
    {
      title: "Clear communication",
      description: "Direct updates in plain language — no jargon, no disappearing between milestones.",
    },
    {
      title: "On-time delivery",
      description: "Realistic milestones broken into weekly deliverables you can test live.",
    },
    {
      title: "After-launch support",
      description: "Smooth handover, documentation, and ongoing help once your product is in users' hands.",
    },
  ],
};
