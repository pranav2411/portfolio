export type ProjectCategory =
  | "Full-Stack"
  | "AI & Voice"
  | "Enterprise & ERP"
  | "Systems & Tooling";

export interface Project {
  id: string;
  index: string;
  title: string;
  category: ProjectCategory;
  year: string;
  tagline: string;
  description: string;
  architecture: string[];
  metrics: string;
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const portfolioData = {
  name: "Pranav Khandelwal",
  monogram: "PK",
  role: "Software Engineer",
  headline: "Building scalable backends, AI agents & full-stack systems.",
  summary:
    "Software Engineer (B.Tech CSE-AI, 9.51 CGPA) placed at TCS and currently interning at AKFD Studio, where I built an ERP connected with live Tally. Experienced across Java/Spring Boot, Next.js/TypeScript, FastAPI, real-time WebSockets, and Gemini AI.",
  location: "Jaipur, IN",
  timezone: "IST (UTC+5:30)",
  availability: {
    active: true,
    label: "Intern @ AKFD Studio · Placed @ TCS",
  },
  email: "pranavkh2411@gmail.com",
  phone: "+91-9413967929",
  socials: [
    { label: "GitHub (Latest)", href: "https://github.com/pranav2411" },
    { label: "GitHub (Archive)", href: "https://github.com/pranavkhandelwal24" },
    { label: "LinkedIn", href: "https://linkedin.com/in/pranavkh2411" },
    { label: "Email", href: "mailto:pranavkh2411@gmail.com" },
  ],
  metrics: [
    { label: "Placement", value: "TCS (Post-Session)" },
    { label: "Current", value: "Intern @ AKFD Studio" },
    { label: "Education", value: "B.Tech CSE-AI · 9.51" },
  ],
  projects: [
    {
      id: "akfd-erp",
      index: "01",
      title: "AKFD Studio ERP × Live Tally",
      category: "Enterprise & ERP",
      year: "2026",
      tagline: "Production ERP connected with live Tally for real-time accounting & operations sync.",
      description:
        "Built an end-to-end ERP system at AKFD Studio integrated with live Tally to synchronize vouchers, ledgers, inventory, and studio workflows without manual double-entry.",
      architecture: [
        "Built a live Tally bridge for real-time voucher, ledger, and stock synchronization.",
        "Developed full-stack backend and frontend modules with Google Sheets verification and automated workflows.",
        "Secured remote access and testing via VPN and ngrok tunneling.",
      ],
      metrics: "Live Tally Sync · Production ERP",
      stack: ["Python", "TypeScript", "Tally Integration", "SQLite", "REST APIs"],
      githubUrl: "https://github.com/pranav2411/AKFD-prod1",
    },
    {
      id: "aicall",
      index: "02",
      title: "AIcall — Real-Time Voice Agent",
      category: "AI & Voice",
      year: "2026",
      tagline: "Real-time AI voice calling agent using Twilio Media Streams and Gemini Multimodal Live API.",
      description:
        "Engineered a low-latency conversational voice agent bridging Twilio telephony audio streams with Gemini's Multimodal Live API over WebSockets, backed by a containerized distributed architecture.",
      architecture: [
        "Streamed bidirectional μ-law audio between Twilio Media Streams and Gemini Live API via WebSockets.",
        "Structured a multi-service distributed system with Caddy reverse proxy and Docker Compose.",
        "Added automated end-to-end verification scripts for stream stability.",
      ],
      metrics: "Twilio + Gemini Live · Real-Time Audio",
      stack: ["Node.js", "WebSockets", "Twilio", "Gemini Live API", "Docker", "Caddy"],
    },
    {
      id: "printflow",
      index: "03",
      title: "PrintFlow — Smart QR Print Store",
      category: "Full-Stack",
      year: "2026",
      tagline: "Multi-tenant smart QR print store system with real-time job queues and PDF processing.",
      description:
        "Built a multi-tenant print-shop SaaS allowing customers to scan store QR codes, preview/configure PDFs in-browser, and track print jobs in real time via Socket.IO.",
      architecture: [
        "Implemented real-time print queue updates using Socket.IO and JWT-authenticated multi-tenant APIs.",
        "Added client-side PDF rendering (pdfjs-dist), server-side PDF manipulation (pdf-lib), and QR scanning.",
        "Integrated Leaflet store locator maps and automated cleanup cron jobs.",
      ],
      metrics: "Multi-Tenant · Real-Time Socket.IO",
      stack: ["React", "Vite", "Node.js", "Express", "Socket.IO", "pdf-lib"],
      githubUrl: "https://github.com/pranav2411/PrintFlow",
    },
    {
      id: "geopothole",
      index: "04",
      title: "GeoPothole AI — Civic Reporter",
      category: "AI & Voice",
      year: "2026",
      tagline: "AI-powered pothole detection & geospatial civic reporting platform.",
      description:
        "Built an intelligent road-hazard reporting app using Google Gemini AI to classify pothole severity from images, Geofire + Firebase for geospatial indexing, and Resend for automated municipal alerts.",
      architecture: [
        "Integrated @google/generative-ai for automated image severity assessment and metadata extraction.",
        "Used Firebase Admin + Geofire-common for spatial radius queries and duplicate report clustering.",
        "Built an admin dashboard and automated email notifications via Resend.",
      ],
      metrics: "Gemini AI · Geospatial Indexing",
      stack: ["Node.js", "Gemini AI", "Firebase", "Geofire", "Resend"],
      githubUrl: "https://github.com/pranav2411/pothole-reporter-app",
      liveUrl: "https://pothole-reporter-app.vercel.app/",
    },
    {
      id: "pixorva",
      index: "05",
      title: "Pixorva — AI Multi-Agent Platform",
      category: "AI & Voice",
      year: "2025",
      tagline: "Modular multi-agent AI platform integrating NLP & ML models for task automation.",
      description:
        "Designed and launched a multi-agent AI platform uniting specialized NLP and ML models behind scalable RESTful APIs and a responsive web interface.",
      architecture: [
        "Orchestrated task-specific AI agents for automated multi-step workflows.",
        "Built scalable backend APIs paired with a fast web frontend.",
      ],
      metrics: "Multi-Agent AI · Live Production",
      stack: ["Python", "Flask", "React", "NLP", "REST APIs"],
      liveUrl: "https://www.pixorva.com/",
    },
    {
      id: "tunnelsnap",
      index: "06",
      title: "TunnelSnap — Localhost Exposer",
      category: "Systems & Tooling",
      year: "2026",
      tagline: "Publicly expose localhost websites and dev servers with instant shareable URLs.",
      description:
        "Built a developer tunneling utility to securely expose local development servers to the public internet for webhook testing, mobile debugging, and live client demos.",
      architecture: [
        "Proxies local HTTP/WebSocket traffic through a public tunnel endpoint with minimal latency.",
        "Designed for zero-config developer ergonomics during rapid full-stack testing.",
      ],
      metrics: "Instant Public URLs · Live Tooling",
      stack: ["Node.js", "Networking", "Reverse Proxy", "CLI"],
      liveUrl: "https://tunnelsnap.pixorva.com/",
    },
    {
      id: "ar-gesture",
      index: "07",
      title: "AR Magic Window & Gesture OS",
      category: "Systems & Tooling",
      year: "2026",
      tagline: "Browser-based spatial AR magic window and touchless hand-gesture OS interface.",
      description:
        "Built an interactive augmented-reality magic window and gesture-controlled OS experience running directly in the browser with real-time hand tracking.",
      architecture: [
        "Implemented real-time hand-gesture recognition to drive window manipulation and OS controls.",
        "Built spatial depth/perspective rendering for a responsive magic-window effect in the browser.",
      ],
      metrics: "Spatial AR · Touchless Gestures",
      stack: ["JavaScript", "WebAR", "Computer Vision", "Canvas / WebGL"],
      liveUrl: "https://ar-five-ebon.vercel.app/",
    },
    {
      id: "junkmail",
      index: "08",
      title: "JunkMail — Gmail Auto-Cleaner",
      category: "Systems & Tooling",
      year: "2026",
      tagline: "Automated spam and promotional email deleter for Gmail.",
      description:
        "Built an inbox automation tool that connects with Gmail to detect, filter, and bulk-delete spam and promotional clutter automatically.",
      architecture: [
        "Integrated Gmail API OAuth and query-based message classification.",
        "Automated safe batch-deletion workflows to keep primary inboxes clean.",
      ],
      metrics: "Gmail Automation · Zero Clutter",
      stack: ["Next.js", "TypeScript", "Gmail API", "OAuth 2.0"],
      liveUrl: "https://junkmail.vercel.app/",
    },
    {
      id: "jharokha",
      index: "09",
      title: "Jharokha AI — Custom Marketplace",
      category: "AI & Voice",
      year: "2026",
      tagline: "AI-assisted custom marketplace platform with dedicated frontend and backend services.",
      description:
        "Designed and built a custom e-commerce marketplace platform integrating AI-driven discovery and catalog workflows.",
      architecture: [
        "Separated frontend storefront and backend API services with persistent SQLite storage.",
        "Built custom product workflows tailored for artisan and regional commerce.",
      ],
      metrics: "Full-Stack Marketplace · AI Discovery",
      stack: ["Python", "React", "SQLite", "REST APIs"],
      githubUrl: "https://github.com/pranav2411/jharokhaAI",
      liveUrl: "https://jharokha-ai.vercel.app/",
    },
    {
      id: "artisan-marketplace",
      index: "10",
      title: "AI Artisan Marketplace",
      category: "AI & Voice",
      year: "2026",
      tagline: "AI-powered e-commerce marketplace connecting local artisans with buyers.",
      description:
        "Built an AI-enhanced artisan storefront featuring smart product discovery, curated listings, and modern responsive checkout flows.",
      architecture: [
        "Designed AI-assisted product categorization and discovery workflows.",
        "Deployed a fast, responsive web storefront on Vercel.",
      ],
      metrics: "AI Discovery · Live Storefront",
      stack: ["Next.js", "TypeScript", "AI Integration", "Tailwind CSS"],
      liveUrl: "https://artisan-maketplace.vercel.app/",
    },
    {
      id: "lotus-infosys",
      index: "11",
      title: "The Lotus Infosys Platform",
      category: "Full-Stack",
      year: "2026",
      tagline: "Containerized Next.js 16 & FastAPI full-stack web platform with PostgreSQL.",
      description:
        "Architected a production-ready web application pairing a Next.js 16 + TypeScript frontend with a FastAPI + SQLAlchemy + PostgreSQL backend behind Nginx.",
      architecture: [
        "Built typed REST APIs with FastAPI, Pydantic v2, and SQLAlchemy ORM on PostgreSQL.",
        "Containerized frontend, backend, and database services with Docker Compose and Nginx routing.",
      ],
      metrics: "Next.js 16 + FastAPI · Dockerized",
      stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL", "Docker", "Nginx"],
    },
    {
      id: "jaipur-game",
      index: "12",
      title: "Jaipur Game",
      category: "Full-Stack",
      year: "2025",
      tagline: "Interactive browser-based game built with vanilla JavaScript & HTML5.",
      description:
        "Developed an interactive web game with custom game-loop logic, responsive UI, and audio/visual assets, deployed on Vercel.",
      architecture: [
        "Implemented clean modular JS state management, animations, and responsive controls.",
        "Configured zero-build static deployment on Vercel.",
      ],
      metrics: "HTML5 + JS · Live on Vercel",
      stack: ["JavaScript", "HTML5", "CSS3", "Vercel"],
      githubUrl: "https://github.com/pranav2411/jaipur-game",
      liveUrl: "https://jaipur-game.vercel.app/",
    },
  ] satisfies Project[],
  experience: [
    {
      role: "Incoming Software Engineer (Placed)",
      company: "TCS (Tata Consultancy Services)",
      period: "Joining Post-Session",
      location: "India",
      summary:
        "Selected through campus placement; scheduled to join full-time upon completion of the current B.Tech academic session.",
      highlights: [
        "Cleared technical and HR assessments across DSA, OOP, DBMS, and core Java.",
      ],
    },
    {
      role: "Software Engineering Intern",
      company: "AKFD Studio",
      period: "2026 — Present",
      location: "Jaipur, India",
      summary:
        "Building internal enterprise software, most notably a custom ERP system connected with live Tally.",
      highlights: [
        "Architected and shipped an ERP platform integrated with live Tally for real-time accounting and inventory sync.",
        "Streamlined studio operations and billing workflows, eliminating manual reconciliation.",
      ],
    },
    {
      role: "Java Developer Intern",
      company: "Euonus IT Solutions",
      period: "Aug 2025 — Mar 2026",
      location: "Jaipur, India",
      summary:
        "Designed and developed scalable backend software modules using Java, Spring Boot, REST APIs, and MySQL.",
      highlights: [
        "Applied OOP and clean code practices to improve long-term maintainability.",
        "Built unit tests and performed debugging to ensure reliable Agile feature delivery.",
        "Collaborated closely with developers, testers, and business teams.",
      ],
    },
    {
      role: "Java Developer Intern",
      company: "North Western Railways",
      period: "Jun 2025 — Jul 2025",
      location: "Jaipur, India",
      summary:
        "Created a Document Management System with CRUD functionality, role-based access control, and secure authentication.",
      highlights: [
        "Optimized MySQL queries and backend logic to improve document retrieval speed.",
        "Implemented modular Java components for maintainability and future expansion.",
      ],
    },
    {
      role: "ML & DL Trainee",
      company: "REGex Software Services",
      period: "Jul 2024",
      location: "Jaipur, India",
      summary:
        "Engineered an AI chatbot and performed data analysis using TensorFlow and Scikit-learn.",
      highlights: [
        "Gained hands-on experience in NLP-based task automation and deep learning pipelines.",
      ],
    },
  ] satisfies ExperienceItem[],
  skills: [
    {
      category: "Languages & Core",
      items: ["Java", "TypeScript / JS", "Python", "SQL", "HTML5 / CSS3", "JRuby"],
    },
    {
      category: "Frameworks & AI",
      items: ["Next.js / React", "Spring Boot", "FastAPI", "Node.js / Express", "Gemini AI & Live", "Hibernate & Flask"],
    },
    {
      category: "Data, Infra & Real-Time",
      items: ["PostgreSQL & MySQL", "Firebase & Geofire", "Docker & Compose", "WebSockets / Socket.IO", "Nginx & Caddy", "Tally & Twilio APIs"],
    },
  ] satisfies SkillGroup[],
  education: [
    {
      degree: "B.Tech — Computer Science & Engineering (AI)",
      institution: "Poornima College of Engineering, Jaipur",
      period: "2023 — 2027",
      score: "CGPA: 9.51 / 10",
    },
    {
      degree: "CBSE Class XII & Class X",
      institution: "Tagore Public School, Jaipur",
      period: "2022",
      score: "XII: 88.4% · X: 80.8%",
    },
  ],
  certifications: [
    "Google Cloud Career Launchpad — Generative AI Leader Track",
    "Advanced Java Programming — Udemy",
    "Java Programming Offline Professional Course",
    "The Joy of Computing using Python — NPTEL (IIT Ropar)",
  ],
  awards: [
    "1st Place in Robo Soccer at JECRC Techfest",
    "3rd Position at BIT Mesra Technical Event",
    "Captain of the Coding Club — mentoring & fostering peer learning",
    "Mentor at Aadhar Techfest — guiding participants on technical projects",
  ],
};
