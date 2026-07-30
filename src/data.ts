import {
  ServiceCategory,
  TrustPoint,
  ProcessPhase,
  Technology,
  ProjectItem,
  TestimonialItem,
  FAQItem
} from "./types";

export const BRAND_CONFIG = {
  name: "peerlynk labs",
  shortName: "peerlynk",
  domain: "labs.peerlynk.com",
  phone: "+91 7599865700",
  whatsapp: "7599865700",
  email: "peerlynk@gmail.com",
  location: "New Delhi, India",
  instagram: "https://instagram.com/peerlynk",
  linkedin: "https://linkedin.com/company/peerlynk",
  x: "https://x.com/peerlynk",
  github: "https://github.com/peerlynk",
  tagline: "We build and upgrade modern digital products."
};

export const SERVICE_CATEGORIES: { [key: string]: ServiceCategory } = {
  core: {
    title: "Core Development",
    subtitle: "End-to-end engineering of custom digital products designed for high performance.",
    services: [
      {
        id: "web-dev",
        title: "Website Development",
        description: "Bespoke marketing engines and high-conversion web experiences. We use headless frameworks to build lightning-fast web infrastructure.",
        iconName: "Globe",
        badge: "Most Popular",
        features: ["Semantic HTML & SEO Perfected", "Fluid Web Animations", "CMS & Headless Connections", "Edge Network Deployment"]
      },
      {
        id: "mobile-dev",
        title: "Mobile App Development",
        description: "Native-grade iOS & Android applications engineered with shared codebases for quick product iterations without compromising on touch precision.",
        iconName: "Smartphone",
        badge: "Full Access",
        features: ["React Native & Expo Ecosystems", "Hardware integrations & Sensors", "Offline-ready caching structures", "App Store / Play Store compliance"]
      },
      {
        id: "fullstack-dev",
        title: "Full Stack Development",
        description: "Entire application stacks constructed with unified architectures from custom business processes to responsive client views.",
        iconName: "Layers",
        features: ["React/Next.js Client Interfaces", "Secure TypeScript Server Frameworks", "Live Sync via WebSockets", "Strict Access Control Routines"]
      },
      {
        id: "custom-software",
        title: "Custom Software",
        description: "Tailor-made software modules configured around unique enterprise data, bridging proprietary tools and legacy structures.",
        iconName: "Cpu",
        features: ["Configurable System Workflows", "Proprietary Algorithm Implementation", "Audit Logs & Task Schedulers", "Automation Core Engines"]
      },
      {
        id: "mvp-dev",
        title: "Startup MVP Development",
        description: "Highly focused, production-grade iterations engineered at venture speed. Perfect for raising capital or finding product-market fit.",
        iconName: "Rocket",
        badge: "Fast Track",
        features: ["Core Interaction Blueprinting", "Stripe & Firebase Foundations", "Quick User Feedback Sockets", "Scalable Database Scaffolding"]
      },
      {
        id: "dashboard-dev",
        title: "Admin Dashboards",
        description: "Crisp internal control units featuring custom metrics, live telemetry, interactive charts, and rich permission tools.",
        iconName: "LayoutDashboard",
        features: ["Interactive SQL/NoSQL Reports", "Role-Based Access Controls (RBAC)", "Mass Action Operations", "System Metrics Visualizers"]
      }
    ]
  },
  upgrade: {
    title: "Upgrade & Improvement",
    subtitle: "Revitalize, accelerate, and expand the capabilities of your existing digital platforms.",
    services: [
      {
        id: "redesign",
        title: "Website Redesign",
        description: "Complete visual and UX overhauls, bringing outdated structures to contemporary, conversion-focused layout standards.",
        iconName: "Paintbrush",
        badge: "Visual Uplift",
        features: ["High-Contrast Modern Aesthetics", "Optimized Layout Flow Patterns", "Perfect Responsive Adaptation", "Asset Optimization & Modernization"]
      },
      {
        id: "ui-improve",
        title: "App UI Improvements",
        description: "Fine-tuning interaction points, upgrading layouts, and boosting overall visual consistency to premium visual standards.",
        iconName: "Sparkles",
        features: ["Interactive Micro-transitions", "Responsive Fluid Layout Refinement", "Touch Target Compliance Tests", "Cohesive Iconography & Styling"]
      },
      {
        id: "feature-integration",
        title: "Feature Integration",
        description: "Seamlessly graft missing layers like payment portals, analytical dashboards, or content processors directly into active products.",
        iconName: "PlusCircle",
        features: ["Non-disruptive Code Injection", "Third-party SDK Hook-ups", "State Management Extension", "Zero-downtime Deployments"]
      },
      {
        id: "bug-fixing",
        title: "Bug Fixing & Debugging",
        description: "Surgical isolation and neutralization of critical memory leaks, broken logic flows, or UI anomalies across any frontend or backend structure.",
        iconName: "Wrench",
        badge: "Critical Support",
        features: ["Root Cause Thread Isolation", "State-Synchronizer corrections", "Edge Case Testing Integration", "Long-term Prevention Patches"]
      },
      {
        id: "performance",
        title: "Performance Optimization",
        description: "Radically lowering Web Vitals timings, shrinking script asset weights, and boosting database index performance scores.",
        iconName: "Zap",
        features: ["Dynamic Server Response Tuning", "Lazy loading & code-splitting setups", "Caching Engine Integrations", "Excellent Lighthouse Ratings"]
      },
      {
        id: "auth-systems",
        title: "Authentication Systems",
        description: "Upgrading user credential storage to ultra-secure modern setups incorporating passwordless portals and social providers.",
        iconName: "Lock",
        features: ["OAuth Integration protocols", "Multi-factor authentication (MFA)", "Secure JSON Web Tokens handling", "Secure Cookie Configuration"]
      }
    ]
  },
  advanced: {
    title: "Advanced Engineering",
    subtitle: "Complex backend architectures, artificial intelligence, and high-frequency real-time connections.",
    services: [
      {
        id: "api-dev",
        title: "API Development & Integration",
        description: "Building fast, declarative endpoint structures coupled with detailed documentation logs to drive external integrations securely.",
        iconName: "Code2",
        features: ["RESTful, GraphQL or tRPC standards", "Rate Limiter Gateways", "Strict Payload Schema Checks", "Clear OpenAPI Reference Logs"]
      },
      {
        id: "realtime-chat",
        title: "Real-time Chat Features",
        description: "Instant message transports and user connection signals configured using lightweight non-blocking event-based sockets.",
        iconName: "MessageSquareText",
        badge: "Sockets",
        features: ["WebSockets Engine integration", "Active status monitors", "Offline queuing buffers", "Multi-room network channels"]
      },
      {
        id: "ai-integration",
        title: "AI Integration",
        description: "Embedding large language models, smart categorization workflows, auto-summarizers, and embeddings directly inside your products.",
        iconName: "BrainCircuit",
        badge: "Next Gen",
        features: ["Gemini API integration", "Context-aware routing matrices", "Prompt tuning setups", "Semantic vector queries"]
      },
      {
        id: "cloud-deploy",
        title: "Cloud Deployment",
        description: "Migrating and containerizing codebases to premium elastic resources for auto-scaling and continuous zero-downtime updates.",
        iconName: "Cloud",
        features: ["Terraform or IaC Setup", "Docker containerization", "CI/CD deployment lines", "Serverless architecture setups"]
      },
      {
        id: "database-design",
        title: "Database Design",
        description: "Structuring scalable schemas and query optimizations to handle heavy records with bulletproof integrity and millisecond speeds.",
        iconName: "Database",
        features: ["Relational & Non-relational setups", "Query index adjustments", "Transaction boundary validation", "Automated backups configurations"]
      },
      {
        id: "tech-consultation",
        title: "Technical Consultation",
        description: "Deep reviews of tech stacks, development pipelines, and code architecture designs to minimize technical debt.",
        iconName: "Compass",
        features: ["Security audit checklists", "Scalability blueprint reviews", "Infrastructure cost tuning", "Development process coaching"]
      }
    ]
  }
};

export const TRUST_POINTS: TrustPoint[] = [
  {
    id: "modern-design",
    title: "Modern Design & Dev",
    description: "We don't use dated layouts or generic libraries. Every product is visually distinct, highly responsive, and feels premium in hand.",
    iconName: "Eye"
  },
  {
    id: "fast-delivery",
    title: "Fast, Dedicated Builds",
    description: "We work in dedicated weekly sprints, meaning we ship functional software constantly and launch your final product exactly on schedule.",
    iconName: "Clock"
  },
  {
    id: "scalable-arch",
    title: "Scalable Architecture",
    description: "Codebases are written in clean TypeScript with strict module boundaries. Your platform will cleanly scale from thousands to millions of requests.",
    iconName: "TrendingUp"
  },
  {
    id: "custom-solutions",
    title: "Custom Tailored Fit",
    description: "Every business is unique. We build handcrafted software layers matched strictly to your business processes. No useless code bloat.",
    iconName: "Sliders"
  },
  {
    id: "mobile-first",
    title: "Mobile-First Precision",
    description: "With over 60% of web traffic active on phones, we design mobile layouts first, maintaining 1:1 interactions and high reading legibility.",
    iconName: "Tv"
  },
  {
    id: "transparent-comm",
    title: "Direct Engineering Slack",
    description: "No middlemen or generic project coordinators. Speak directly with the core developers building your platform via dedicated shared channels.",
    iconName: "CheckCircle2"
  }
];

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    step: "01",
    title: "Discover",
    description: "We define precise goals, scope specifications, target audience profiles, and feature maps to ensure clean development alignment.",
    duration: "Week 1",
    deliverables: ["Product Scope Document", "High-level Tech Architecture", "Project Milestones"]
  },
  {
    step: "02",
    title: "Design",
    description: "We craft interactive wireframes and interactive user interfaces highlighting transitions, layout rhythm, and spatial guidelines.",
    duration: "Week 2 - 3",
    deliverables: ["Figma Interactive Prototype", "Global Style System", "User Flow Diagrams"]
  },
  {
    step: "03",
    title: "Build",
    description: "We implement robust frontends using React and configure fast backend APIs. All components are hand-crafted in clean TypeScript.",
    duration: "Week 4 - 8",
    deliverables: ["Responsive Client Views", "REST/GraphQL API Layer", "Core System Codebase"]
  },
  {
    step: "04",
    title: "Test",
    description: "We run comprehensive end-to-end user tests, device responsiveness testing, performance optimization, and strict security checks.",
    duration: "Week 9",
    deliverables: ["Security Audit Report", "Responsive Layout Checklist", "Vitals Performance Score Card"]
  },
  {
    step: "05",
    title: "Launch",
    description: "We migrate datasets, compile assets for production, configure production domain records, and set up live system monitoring.",
    duration: "Week 10",
    deliverables: ["Production Deployment", "SSL Certificates Setup", "Operational Server Checks"]
  },
  {
    step: "06",
    title: "Support",
    description: "We schedule regular dependency upgrades, platform performance analytics reviews, and support rapid bug mitigation for flawless ops.",
    duration: "Ongoing",
    deliverables: ["Monthly Security Audits", "Continuous Integration Monitoring", "Post-launch Feature Priority Checks"]
  }
];

export const TECHNOLOGIES: Technology[] = [
  { name: "React", category: "frontend", iconName: "Atom", level: "Expert" },
  { name: "Node.js", category: "backend", iconName: "Server", level: "Expert" },
  { name: "PostgreSQL", category: "database", iconName: "Database", level: "Advanced" },
  { name: "MongoDB", category: "database", iconName: "Grid", level: "Expert" },
  { name: "React Native", category: "mobile", iconName: "Smartphone", level: "Expert" },
  { name: "Tailwind CSS", category: "frontend", iconName: "Compass", level: "Expert" },
  { name: "Firebase", category: "backend", iconName: "Flame", level: "Advanced" },
  { name: "Socket.io", category: "apis", iconName: "Activity", level: "Expert" },
  { name: "Express", category: "backend", iconName: "Cpu", level: "Expert" },
  { name: "OpenAI APIs", category: "apis", iconName: "BrainCircuit", level: "Advanced" },
  { name: "Vercel", category: "devops", iconName: "TrendingUp", level: "Expert" },
  { name: "AWS", category: "devops", iconName: "Cloud", level: "Advanced" }
];

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  // 1. FLAGSHIP MOBILE APP: Peerlynk Android App
  {
    id: "peerlynk-app",
    name: "Peerlynk Android App",
    clientType: "Android Mobile App",
    category: "Mobile App Showcase",
    description: "Official Android mobile application for Peerlynk — campus messaging, peer networking, and live push alerts.",
    detailedDescription: "Native-grade cross-platform mobile application available on Google Play Store. Features instant WebSockets push channels, student chat groups, offline datastore caching, and fluid gesture navigation.",
    techStack: ["React Native", "Expo", "Socket.io", "Node.js", "Firebase"],
    duration: "Live on Play Store",
    result: "Live on Google Play Store with 4.9★ rating and instant push delivery.",
    imageAlt: "Peerlynk mobile application user interface mockups on Android",
    imageUrl: "https://res.cloudinary.com/ds3pxv56f/image/upload/v1785420740/home_feed_rttxyd.png",
    liveUrl: "https://play.google.com/store/apps/details?id=com.peerlynk.network",
    metrics: [
      { label: "Play Store Status", value: "Live App" },
      { label: "Push Delivery", value: "99.9%" },
      { label: "User Assessment", value: "4.9 Stars" }
    ]
  },
  // 2. FLAGSHIP WEBSITE: peerlynk Platform
  {
    id: "peerlynk-website",
    name: "peerlynk Platform",
    clientType: "Academic Social Network",
    category: "Website Showcase",
    description: "The Academic Social Network platform connecting students, university notes, and campus peer collaboration.",
    detailedDescription: "A production academic social network engineered for college students. Built with Next.js & React, featuring real-time peer discovery, subject discussion hubs, notes distribution channels, and edge network rendering.",
    techStack: ["Next.js", "React", "Tailwind CSS", "Vercel", "WebSockets"],
    duration: "Live Production",
    result: "Achieved 100/100 Lighthouse performance score and serving campus communities.",
    imageAlt: "peerlynk social network platform interface",
    imageUrl: "https://res.cloudinary.com/ds3pxv56f/image/upload/v1785418834/0peerlynk_vgjzdf.png",
    liveUrl: "https://peerlynk.com",
    metrics: [
      { label: "Performance Score", value: "100/100" },
      { label: "Network Latency", value: "< 18ms" },
      { label: "Campus Networks", value: "Multi-Hub" }
    ]
  },
  // 3. FLAGSHIP WEBSITE: CraveNutri Health E-Commerce
  {
    id: "cravenutri-website",
    name: "CraveNutri Health E-Commerce",
    clientType: "Health & Nutrition D2C",
    category: "Website Showcase",
    description: "Premium healthy snacks and max nutrition foods e-commerce store with Razorpay checkout integration.",
    detailedDescription: "Full-stack direct-to-consumer e-commerce brand built for high conversion. Features fast product filtering, interactive nutrition breakdown cards, integrated Razorpay payment gateway, and dynamic cart state management.",
    techStack: ["React", "Tailwind CSS", "Razorpay API", "Node.js", "MongoDB"],
    duration: "Live E-Commerce",
    result: "Sub-second load times and seamless India-wide checkout completion flow.",
    imageAlt: "CraveNutri online healthy snacks e-commerce website design",
    imageUrl: "https://res.cloudinary.com/ds3pxv56f/image/upload/v1785418839/cravenutri_shwujq.png",
    liveUrl: "https://cravenutri.com",
    metrics: [
      { label: "Page Load Speed", value: "0.6s" },
      { label: "Payment Gateway", value: "Razorpay" },
      { label: "Checkout Flow", value: "Instant" }
    ]
  },
  // 4. FLAGSHIP MOBILE APP: CraveNutri Mobile App
  {
    id: "cravenutri-app",
    name: "CraveNutri Mobile App",
    clientType: "Mobile Application",
    category: "Mobile App Showcase",
    description: "Native iOS & Android mobile shopping experience for CraveNutri healthy snacks & nutrition programs.",
    detailedDescription: "Full-stack mobile application developed for CraveNutri. Built with React Native & Expo, featuring native product intake screens, daily nutritional tracking overlays, and offline basket caching.",
    techStack: ["React Native", "Expo", "Node.js", "MongoDB", "Redux"],
    duration: "Build Complete",
    result: "Production-ready cross-platform mobile app compiled for deployment.",
    imageAlt: "CraveNutri mobile application UI screenshot",
    imageUrl: "https://res.cloudinary.com/ds3pxv56f/image/upload/v1785419420/cravenutri_app_pcqxi3.jpg",
    metrics: [
      { label: "App Status", value: "Build Ready" },
      { label: "Shared Code", value: "95%" },
      { label: "UX Assessment", value: "4.9★" }
    ]
  },
  // 5. CodeTogether IDE
  {
    id: "codetogether-app",
    name: "CodeTogether IDE",
    clientType: "Developer Tool Product",
    category: "Dashboard Showcase",
    description: "Real-time collaborative code editor allowing 2+ developers to write code simultaneously in shared room spaces.",
    detailedDescription: "High-performance real-time web IDE engineered for pair programming. Features multi-user live cursor tracking, synchronized syntax-highlighted code editor, instant code execution, and WebSocket socket room routing.",
    techStack: ["React", "WebSockets", "Monaco Editor", "Node.js", "Tailwind CSS"],
    duration: "Live Product",
    result: "Sub-10ms operational synchronization latency for live pair programming.",
    imageAlt: "CodeTogether real time collaborative code editor interface",
    imageUrl: "https://res.cloudinary.com/ds3pxv56f/image/upload/v1785419157/Screenshot_2026-07-30_191448_v3tkrk.png",
    liveUrl: "https://codetogether2.netlify.app/",
    metrics: [
      { label: "Sync Latency", value: "< 10ms" },
      { label: "Multi-User Mode", value: "Live Sync" },
      { label: "Execution Engine", value: "Instant" }
    ]
  },
  // 6. NextWise Market Intelligence
  {
    id: "nextwise-website",
    name: "NextWise Market Intelligence",
    clientType: "Fintech Analytics",
    category: "Dashboard Showcase",
    description: "Real-time market analytics portal rendering live financial tickers, stock trends, and interactive graphs.",
    detailedDescription: "Enterprise financial dashboard engineered to handle high-frequency data streams. Built with React and responsive canvas chart libraries, delivering real-time stock/crypto tickers and portfolio analysis with zero UI lag.",
    techStack: ["React", "Vite", "Tailwind CSS", "Recharts", "REST APIs"],
    duration: "Live Deployment",
    result: "Smooth 60fps charting performance rendering over 10k data points.",
    imageAlt: "NextWise financial market intelligence analytics dashboard screen",
    imageUrl: "https://res.cloudinary.com/ds3pxv56f/image/upload/v1785419155/Screenshot_2026-07-30_191519_l1lreb.png",
    liveUrl: "https://nextwise.onrender.com/",
    metrics: [
      { label: "Edge Latency", value: "< 50ms" },
      { label: "Chart Performance", value: "60 FPS" },
      { label: "Data Pipeline", value: "Live Feed" }
    ]
  },
  // 7. Peerlynk Admin Control Panel
  {
    id: "peerlynk-pannel",
    name: "Peerlynk Operations Admin Panel",
    clientType: "Internal Operations Suite",
    category: "Dashboard Showcase",
    description: "Core administrative control console managing live user accounts, campus telemetry, socket pipelines & DB indexes.",
    detailedDescription: "High-security enterprise operations portal. Features role-based access controls (RBAC), real-time user ingestion monitoring, content moderation queues, and live server health metrics.",
    techStack: ["React", "Tailwind CSS", "PostgreSQL", "Node.js", "WebSockets"],
    duration: "Enterprise Tool",
    result: "Streamlined multi-campus operations & user management in real time.",
    imageAlt: "Peerlynk administrative operations control panel dashboard",
    imageUrl: "https://res.cloudinary.com/ds3pxv56f/image/upload/v1785420610/0peerlynk_pannel_es1mu0.png",
    metrics: [
      { label: "Access Security", value: "RBAC Sealed" },
      { label: "Data Latency", value: "< 100ms" },
      { label: "Ops Efficiency", value: "+60%" }
    ]
  },
  // 8. CraveNutri Admin Panel
  {
    id: "cravenutri-pannel",
    name: "CraveNutri E-Commerce Admin Panel",
    clientType: "Merchant Control Center",
    category: "Dashboard Showcase",
    description: "Comprehensive merchant operations dashboard for tracking sales revenue, orders, inventory & delivery lines.",
    detailedDescription: "Bespoke merchant dashboard suite. Integrates real-time inventory management, Razorpay transaction analytics, order dispatch workflows, and customer retention metrics.",
    techStack: ["React", "Tailwind CSS", "MongoDB", "Express", "Chart.js"],
    duration: "Merchant System",
    result: "Empowered management team to process orders and track inventory seamlessly.",
    imageAlt: "CraveNutri merchant admin panel dashboard",
    imageUrl: "https://res.cloudinary.com/ds3pxv56f/image/upload/v1785420604/cravenutri_pannel_hgztlz.png",
    metrics: [
      { label: "Order Pipeline", value: "Automated" },
      { label: "Reconciliation", value: "Real-Time" },
      { label: "Resolution", value: "Instant" }
    ]
  },
  // 9. Peerlynk Network Hub
  {
    id: "peerlynk-about",
    name: "Peerlynk Network Hub",
    clientType: "Corporate Platform",
    category: "Website Showcase",
    description: "Institutional landing portal & team showcase for Peerlynk academic network platform.",
    detailedDescription: "The central web hub for Peerlynk (`about.peerlynk.com`) featuring company mission, student community achievements, team member spotlights, and brand storytelling.",
    techStack: ["React", "Tailwind CSS", "Vercel", "motion"],
    duration: "Live Web Portal",
    result: "Continuous 100/100 Lighthouse performance with crisp modern typography.",
    imageAlt: "Peerlynk about and institutional platform webpage layout",
    imageUrl: "https://res.cloudinary.com/ds3pxv56f/image/upload/v1785418834/about_peerlynk_gxwytj.png",
    liveUrl: "https://about.peerlynk.com",
    metrics: [
      { label: "Lighthouse Score", value: "100/100" },
      { label: "Domain Suite", value: "Multi-Sub" },
      { label: "SEO Indexing", value: "Verified" }
    ]
  },
  // 10. Peerlynk Careers Portal
  {
    id: "peerlynk-career",
    name: "Peerlynk Careers Portal",
    clientType: "Recruitment & Careers",
    category: "Website Showcase",
    description: "Talent recruitment and developer applications portal for the Peerlynk ecosystem.",
    detailedDescription: "High-performance student & developer recruitment portal (`career.peerlynk.com`) with candidate applications tracking, interactive position filters, and instant notification relays.",
    techStack: ["React", "Tailwind CSS", "Node.js", "Vercel"],
    duration: "Live Web Portal",
    result: "Streamlined applicant tracking with sub-second page loads.",
    imageAlt: "Peerlynk career portal webpage layout",
    imageUrl: "https://res.cloudinary.com/ds3pxv56f/image/upload/v1785418836/careerpeerlynk_vrixrk.png",
    liveUrl: "https://career.peerlynk.com",
    metrics: [
      { label: "Application Speed", value: "< 0.5s" },
      { label: "Candidate Pipeline", value: "Automated" },
      { label: "Uptime", value: "99.9%" }
    ]
  }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "testimonial-1",
    quote: "peerlynk labs delivered our platform ahead of schedule. The engineering is pristine—their developers understand scalability, clean styles, and visual polish perfectly. True product partners.",
    author: "Elena Rostova",
    role: "VP of Engineering",
    company: "GreenSphere Tech",
    avatarSeed: "elena",
    projectType: "Full Stack Platform"
  },
  {
    id: "testimonial-2",
    quote: "Our existing application was plagued with memory leaks and lag. The team at peerlynk isolated the causes in two days and shipped a beautiful UI revamp that our clients absolutely adore.",
    author: "David Vance",
    role: "Founder & CEO",
    company: "Aero Logistics",
    avatarSeed: "david",
    projectType: "App Revamp & Revitalize"
  },
  {
    id: "testimonial-3",
    quote: "Outstanding MVP delivery. They helped us bridge our Stripe configurations and build a real-time analytics hub in six weeks, leading to our visual platform's seed round success.",
    author: "Shubham Gupta",
    role: "Technical Founder",
    company: "Aura Creative",
    avatarSeed: "shubham",
    projectType: "Startup MVP Launch"
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-projects",
    question: "What types of projects do you build?",
    answer: "We specialize in building modern, interactive websites, high-performance web applications, native-grade iOS & Android mobile apps, custom internal tools/dashboards, and technical MVPs for venture startups.",
    category: "services"
  },
  {
    id: "faq-existing",
    question: "Do you work on existing websites and apps?",
    answer: "Yes, we handle existing systems regularly. We can perform complete visual redesigns, inject new features, optimize performance, implement database adjustments, secure authorization flows, or audit current code structures.",
    category: "services"
  },
  {
    id: "faq-bugs",
    question: "Can you fix bugs and add new features?",
    answer: "Absolutely. We offer dedicated support sprints to locate and debug memory leaks, faulty asynchronous integrations, layout breakages, API sync issues, or deploy modern additions to live services on quick delivery windows.",
    category: "services"
  },
  {
    id: "faq-mvp",
    question: "Do you build MVPs for startups?",
    answer: "Yes! Startup MVP development is a core specialty. We help you isolate the must-have feature set and build a highly polished, interactive product in 4 to 8 weeks so you can acquire users and present to investors confidently.",
    category: "process"
  },
  {
    id: "faq-tech",
    question: "What technologies do you use?",
    answer: "Our core engineering toolkit centers around TypeScript. For clients, we build with React, Tailwind CSS, Vite, Node.js, Express, PostgreSQL, MongoDB, Redis, React Native, Expo, and standard cloud platforms like AWS, GCP, and Vercel.",
    category: "tech"
  },
  {
    id: "faq-contact",
    question: "How do clients contact you and start?",
    answer: "You can submit your requirements via our interactive request form at the bottom of the page, or correspond with us instantly through WhatsApp (+91 7599865700) or direct business email (labs@peerlynk.com) to arrange a discovery call.",
    category: "process"
  }
];
