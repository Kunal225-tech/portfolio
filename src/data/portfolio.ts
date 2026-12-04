export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  period: string;
  category: "Full-Stack" | "AI / Automation" | "Mobile";
  summary: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  metrics: { label: string; value: string }[];
  architecture: {
    overview: string;
    layers: { title: string; detail: string }[];
  };
  highlights: string[];
}

export interface TechItem {
  name: string;
  category: "Languages" | "Frontend" | "Backend & DB" | "Tools & DevOps";
  note: string;
}

export interface CredentialItem {
  title: string;
  issuer: string;
  date: string;
  kind: "Patent" | "Achievement" | "Training" | "Certificate";
  detail: string;
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  score: string;
  period: string;
}

export const PROFILE = {
  name: "Kunal Kishore",
  handle: "kunal.",
  role: "Full Stack Developer",
  headlinePrefix: "Building",
  headlineItalic: "resilient",
  headlineSuffix: "web systems & thoughtful digital products.",
  bio: "I build scalable, reliable full-stack web applications with clean interfaces and solid backend architecture.",
  location: "Punjab, India",
  availability: "Open to Software Engineering Internships & Full-Stack Roles",
  email: "kishorekunal225@gmail.com",
  phone: "+91-9693245344",
  githubUsername: "Kunal225-tech",
  avatarUrl: "https://github.com/Kunal225-tech.png",
  links: {
    github: "https://github.com/Kunal225-tech",
    linkedin: "https://www.linkedin.com/in/kunal-kishore-/",
    instagram: "https://www.instagram.com/kunal.225_/",
    leetcode: "https://leetcode.com/",
  },
};

export const LISTENING_TRACKS = [
  { title: "52 Bars", artist: "Karan Aujla" },
  { title: "Midnight City", artist: "M83" },
  { title: "Resonance", artist: "HOME" },
  { title: "Nights", artist: "Frank Ocean" },
  { title: "Cornfield Chase", artist: "Hans Zimmer" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "worknear",
    slug: "worknear",
    title: "WorkNear",
    tagline: "Full-Stack Local Job Marketplace",
    period: "Jun 2026 – Jul 2026",
    category: "Full-Stack",
    summary:
      "A location-aware local job marketplace connecting nearby workers and employers with MongoDB 2dsphere geospatial proximity search, NextAuth v5 authentication, real-time messaging, and modular RBAC APIs.",
    technologies: [
      "Next.js",
      "TypeScript",
      "MongoDB",
      "Tailwind CSS",
      "NextAuth v5",
      "TanStack Query",
      "Zod",
      "Cloudinary",
      "Nodemailer",
      "REST APIs",
    ],
    githubUrl: "https://github.com/Kunal225-tech/WorkNear",
    liveUrl: "https://work-near-five.vercel.app/",
    featured: true,
    metrics: [
      { label: "API Surface", value: "10+ Endpoints" },
      { label: "Geo Indexing", value: "2dsphere" },
      { label: "Auth Model", value: "Stateless JWT + OAuth" },
    ],
    architecture: {
      overview:
        "Built around Next.js App Router with strict Zod schema validation at the boundary, stateless JWT sessions via NextAuth v5, and MongoDB geospatial indexing for low-latency neighborhood job discovery.",
      layers: [
        {
          title: "Geospatial Discovery",
          detail:
            "MongoDB 2dsphere indexes power radius-based job filtering and proximity queries with low query latency.",
        },
        {
          title: "Security & RBAC",
          detail:
            "Email/password (bcrypt) + Google OAuth via NextAuth v5, enforcing role-based access control across 10+ REST endpoints covering jobs, applications, reviews, messaging, and notifications.",
        },
        {
          title: "Client Sync & Media",
          detail:
            "TanStack Query handles caching and state synchronization, paired with React Hook Form + Zod validation, Cloudinary uploads, and Nodemailer transactional emails.",
        },
      ],
    },
    highlights: [
      "Architected and developed a location-based job marketplace enabling users to post, discover, and apply for local jobs using MongoDB 2dsphere indexing.",
      "Engineered authentication supporting email/password and Google OAuth via NextAuth v5 with stateless JWT session management and bcrypt password hashing.",
      "Designed and deployed 10+ RESTful API endpoints covering jobs, applications, users, reviews, messaging, notifications, and file uploads with RBAC.",
      "Integrated Cloudinary for media storage, Nodemailer for transactional emails, real-time messaging, Zod + React Hook Form validation, and TanStack Query caching.",
    ],
  },
  {
    id: "moodlogs",
    slug: "moodlogs",
    title: "MoodLogs",
    tagline: "AI-Powered Mental Wellness Platform",
    period: "Aug 2026 – Sept 2026",
    category: "AI / Automation",
    summary:
      "A full-stack mental wellness companion combining daily mood logging, private journaling, historical emotion analytics, automated Node-Cron check-in reminders, and a contextual Google Gemini AI assistant.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Google Gemini API",
      "Node-Cron",
      "REST APIs",
    ],
    githubUrl: "https://github.com/Kunal225-tech/MoodLogs",
    liveUrl: "https://mood-logs.vercel.app/",
    featured: true,
    metrics: [
      { label: "AI Engine", value: "Gemini API" },
      { label: "Scheduler", value: "Node-Cron" },
      { label: "Data Export", value: "Full History" },
    ],
    architecture: {
      overview:
        "Decoupled React.js client communicating with an Express.js REST backend and MongoDB persistence layer, enriched by Google Gemini contextual prompts and scheduled Node-Cron check-in jobs.",
      layers: [
        {
          title: "Contextual AI Companion",
          detail:
            "Google Gemini API powers an AI-driven chatbot delivering personalized mental wellness reflections grounded in user inputs.",
        },
        {
          title: "Automated Engagement",
          detail:
            "Node-Cron orchestrates automated daily check-in reminders to build consistent journaling habits.",
        },
        {
          title: "Analytics & Ownership",
          detail:
            "Interactive dashboard visualizes historical mood trends alongside full mood-history tracking and user data export.",
        },
      ],
    },
    highlights: [
      "Architected and developed a full-stack mental wellness platform for daily mood tracking, personal journaling, and historical emotional analytics.",
      "Engineered secure Node.js and Express.js RESTful APIs backed by MongoDB for persistent user-specific wellness records.",
      "Integrated Google Gemini API to power a contextual AI chatbot providing personalized wellness assistance.",
      "Implemented automated daily check-in reminders using Node-Cron, interactive analytics, and data export functionality.",
    ],
  },
  {
    id: "govguide",
    slug: "govguide",
    title: "GovGuide Bihar",
    tagline: "AI-Powered Civic Welfare & Eligibility Platform",
    period: "2026",
    category: "AI / Automation",
    summary:
      "A bilingual (English / हिंदी) civic discovery and deterministic eligibility platform unifying Bihar state initiatives and Central flagship welfare schemes with Qdrant vector search and Google Gemini Flash.",
    technologies: [
      "React.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Python",
      "FastAPI",
      "Qdrant",
      "Google Gemini",
      "MongoDB",
      "Mongoose",
    ],
    githubUrl: "https://github.com/Kunal225-tech/GovGuide-Bihar",
    liveUrl: "https://gov-guide-eight.vercel.app/",
    featured: true,
    metrics: [
      { label: "Languages", value: "EN / हिंदी" },
      { label: "Vector DB", value: "Qdrant + Gemini" },
      { label: "Backends", value: "Express + FastAPI" },
    ],
    architecture: {
      overview:
        "Multi-service platform pairing a React + TypeScript frontend with an Express 5 / MongoDB core service and a Python FastAPI AI microservice backed by Qdrant vector search and Google Gemini Flash + Embeddings.",
      layers: [
        {
          title: "Semantic & Eligibility Discovery",
          detail:
            "Combines deterministic scheme eligibility filtering with Qdrant vector retrieval and Google Gemini Flash + Embeddings.",
        },
        {
          title: "Bilingual Civic Coverage",
          detail:
            "Supports English and हिंदी across Bihar state programs (Saat Nischay-1 & 2, Bihar Laghu Udyami Yojana, Kanya Utthan, Student Credit Card) and Central schemes (PM-KISAN, Ayushman Bharat, PMAY-G).",
        },
        {
          title: "Polyglot Backend",
          detail:
            "Express 5 + MongoDB (Mongoose) handles application data while Python FastAPI serves AI and vector workflows.",
        },
      ],
    },
    highlights: [
      "Built a bilingual (English / हिंदी) civic welfare discovery and deterministic eligibility platform for Bihar residents.",
      "Unified Bihar state programs (Saat Nischay-1 & 2, Kanya Utthan, Student Credit Card, Bihar Laghu Udyami Yojana) with Central schemes (PM-KISAN, Ayushman Bharat, PMAY-G).",
      "Engineered a React + TypeScript client backed by Node.js/Express 5, MongoDB/Mongoose, Python FastAPI, Qdrant Vector DB, and Google Gemini Flash + Embeddings.",
      "Deployed live on Vercel at gov-guide-eight.vercel.app.",
    ],
  },
  {
    id: "inventory-android",
    slug: "inventory-android",
    title: "Inventory Manager",
    tagline: "Native Android Inventory Application",
    period: "Jun 2026 – Jul 2026",
    category: "Mobile",
    summary:
      "Built during LPU's intensive 'Android for Beginners: Build Your First App' skill development training using Kotlin, Android Studio, and XML layouts to manage core stock workflows.",
    technologies: ["Kotlin", "Android Studio", "XML"],
    githubUrl: "https://github.com/Kunal225-tech/InventoryManagement",
    featured: false,
    metrics: [
      { label: "Platform", value: "Native Android" },
      { label: "Language", value: "Kotlin" },
      { label: "Program", value: "LPU Training" },
    ],
    architecture: {
      overview:
        "Native Android application built with Kotlin and XML UI components following structured activity lifecycles for tracking items and stock quantities.",
      layers: [
        {
          title: "Android UI Layer",
          detail:
            "Structured XML layouts crafted in Android Studio for crisp item listing, creation, and stock updates.",
        },
        {
          title: "Core Inventory Logic",
          detail:
            "Kotlin business logic managing item records, quantities, and clean state transitions across screens.",
        },
      ],
    },
    highlights: [
      "Completed LPU's skill development training program focused on native Android application development.",
      "Gained hands-on experience with Android Studio, Kotlin, and XML UI components.",
      "Delivered an Inventory Management application implementing core stock tracking functionality.",
    ],
  },
];

export const TECH_STACK: TechItem[] = [
  { name: "TypeScript", category: "Languages", note: "Type-safe full-stack apps" },
  { name: "JavaScript", category: "Languages", note: "ES6+ async & DOM systems" },
  { name: "C++", category: "Languages", note: "400+ LeetCode DSA solutions" },
  { name: "Python", category: "Languages", note: "Scripting & automation" },
  { name: "Java", category: "Languages", note: "OOP & backend fundamentals" },
  { name: "C", category: "Languages", note: "Systems & memory basics" },

  { name: "Next.js", category: "Frontend", note: "App Router, SSR & API routes" },
  { name: "React.js", category: "Frontend", note: "Component systems & hooks" },
  { name: "Tailwind CSS", category: "Frontend", note: "Responsive editorial UI" },
  { name: "HTML / CSS", category: "Frontend", note: "Semantic markup & layouts" },

  { name: "Node.js", category: "Backend & DB", note: "Event-driven server runtime" },
  { name: "Express.js", category: "Backend & DB", note: "Modular REST services" },
  { name: "MongoDB", category: "Backend & DB", note: "2dsphere geo & aggregation" },
  { name: "Mongoose", category: "Backend & DB", note: "ODM schema modeling" },
  { name: "MySQL", category: "Backend & DB", note: "Relational schema & SQL" },
  { name: "REST APIs", category: "Backend & DB", note: "RBAC, JWT & Zod validation" },

  { name: "Docker", category: "Tools & DevOps", note: "Containerized environments" },
  { name: "Git", category: "Tools & DevOps", note: "Branching & release history" },
  { name: "GitHub", category: "Tools & DevOps", note: "Collaboration & CI workflows" },
  { name: "Postman", category: "Tools & DevOps", note: "API testing & collections" },
  { name: "MongoDB Compass", category: "Tools & DevOps", note: "Query & index profiling" },
  { name: "Vercel", category: "Tools & DevOps", note: "Edge & Next.js deployments" },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    title: "Smart Agri Rover for Detecting & Spraying Rotten Vegetables",
    issuer: "Patent Co-Inventor",
    date: "Jul 2025",
    kind: "Patent",
    detail:
      "Co-inventor of an agricultural robotics patent designed to automatically detect and spray rotten vegetables.",
  },
  {
    title: "400+ Problems Solved on LeetCode",
    issuer: "Competitive Programming & DSA",
    date: "Present",
    kind: "Achievement",
    detail:
      "Consistent algorithmic problem solving across trees, graphs, dynamic programming, and sliding window patterns.",
  },
  {
    title: "Android for Beginners: Build Your First App",
    issuer: "Lovely Professional University (LPU)",
    date: "Jun 2026 – Jul 2026",
    kind: "Training",
    detail:
      "Hands-on native Android training with Kotlin, XML, and Android Studio; built an Inventory Management app.",
  },
  {
    title: "Database Management System",
    issuer: "Infosys",
    date: "Jun 2026",
    kind: "Certificate",
    detail: "Relational database design, normalization, indexing, and SQL querying.",
  },
  {
    title: "Programming Using C++",
    issuer: "Infosys",
    date: "Jul 2025",
    kind: "Certificate",
    detail: "Object-oriented programming, STL containers, and algorithmic efficiency.",
  },
  {
    title: "C Programming",
    issuer: "I am Neo",
    date: "Jan 2025",
    kind: "Certificate",
    detail: "Foundational structured programming, pointers, and memory management.",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "Lovely Professional University",
    location: "Punjab, India",
    degree: "Bachelor of Technology in Computer Science and Engineering",
    score: "CGPA 8.40",
    period: "Aug 2024 – Present",
  },
  {
    institution: "Holy Kids International School",
    location: "Chapra, Bihar",
    degree: "Intermediate (Class XII)",
    score: "86%",
    period: "Mar 2022 – Mar 2023",
  },
  {
    institution: "Chapra Central School",
    location: "Chapra, Bihar",
    degree: "Matriculation (Class X)",
    score: "90%",
    period: "Mar 2020 – Mar 2021",
  },
];
