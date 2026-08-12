// ─────────────────────────────────────────────
// lib/data.ts  —  All static portfolio content
// ─────────────────────────────────────────────

export interface Skill {
  name: string;
  category: SkillCategory;
}

export type SkillCategory =
  | "Languages"
  | "Frontend"
  | "Backend"
  | "Databases"
  | "DevOps & Tools"
  | "AI & Automation";

export const skills: Skill[] = [
  // Languages
  { name: "Java", category: "Languages" },
  { name: "JavaScript", category: "Languages" },
  { name: "Python", category: "Languages" },

  // Frontend
  { name: "React.js", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "React Native", category: "Frontend" },
  { name: "Flutter", category: "Frontend" },
  { name: "Angular", category: "Frontend" },
  { name: "Material UI", category: "Frontend" },

  // Backend
  { name: "Spring Boot", category: "Backend" },
  { name: "Node.js", category: "Backend" },
  { name: "REST APIs", category: "Backend" },
  { name: ".NET", category: "Backend" },

  // Databases
  { name: "MySQL", category: "Databases" },
  { name: "MongoDB", category: "Databases" },
  { name: "SQLite", category: "Databases" },

  // DevOps & Tools
  { name: "Kubernetes", category: "DevOps & Tools" },
  { name: "Git", category: "DevOps & Tools" },
  { name: "GitLab CI/CD", category: "DevOps & Tools" },
  { name: "OpenLens", category: "DevOps & Tools" },

  // AI & Automation
  { name: "LangGraph", category: "AI & Automation" },
  { name: "AI Chatbot Integration", category: "AI & Automation" },
  { name: "Voice-enabled Agents", category: "AI & Automation" },
  { name: "Anthropic Claude", category: "AI & Automation" },
  { name: "AI Agents", category: "AI & Automation" },
  { name: "MCP", category: "AI & Automation" },
];

export const skillCategories: SkillCategory[] = [
  "Languages",
  "Frontend",
  "Backend",
  "Databases",
  "DevOps & Tools",
  "AI & Automation",
];

// ─── Experience ──────────────────────────────

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export const experiences: ExperienceItem[] = [
  {
    role: "Trainee Software Engineer",
    company: "CodeGen International (Pvt) Ltd",
    period: "Dec 2024 – Jan 2026",
    highlights: [
      "Engineered a real-time conversational AI agent with dynamic MCP orchestration and autonomous tool execution.",
      "Implemented real-time voice interaction for AI-powered customer conversations.",
      "Integrated AI-powered chatbots across social media platforms.",
      "Integrated custom web chatbots for real-time customer interaction.",
      "Monitored Kubernetes workloads using OpenLens.",
      "Developed and published an Android application on Google Play Store.",
      "Worked as a Full-Stack Developer using React/Next.js, Spring Boot/Node.js, REST APIs, and databases.",
      "Delivered features within Agile development teams.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Arimax Solution",
    period: "Aug 2024 – Oct 2024",
    highlights: [
      "Designed and developed custom client websites.",
      "Developed RESTful APIs for web applications.",
      "Troubleshot full-stack application issues.",
      "Delivered production-ready solutions within deadlines.",
    ],
  },
];

// ─── Projects ────────────────────────────────

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  features: string[];
  githubUrl?: string;
  demoUrl?: string;
  highlight?: boolean;
  type: "ai" | "mobile" | "web" | "fullstack";
}

export const projects: Project[] = [
  {
    id: "crypto-signal-ai",
    title: "CryptoSignal AI",
    subtitle: "AI-Powered Trading Signal Generation System",
    description:
      "An AI-powered cryptocurrency trading signal system combining technical analysis, real-time market data, and AI-based signal generation for intelligent trading decisions.",
    technologies: [
      "Python",
      "Next.js",
      "React",
      "JavaScript",
      "SQLite",
      "Anthropic Claude AI",
      "Binance API",
    ],
    features: [
      "Technical analysis engine",
      "AI signal generation",
      "Claude AI vision & reasoning",
      "Chart analysis",
      "Signal validation",
      "Risk management",
      "Backtesting module",
      "AI post-mortem analysis",
      "Self-improving feedback loop",
    ],
    highlight: true,
    type: "ai",
  },
  {
    id: "capture360",
    title: "Capture360",
    subtitle: "360° Event Video Booth Mobile Application",
    description:
      "Cross-platform iOS/Android application for 360° video booth operators to capture, process and manage event videos with professional effects and Firebase integration.",
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Firebase",
      "FFmpeg",
      "Zustand",
      "RevenueCat",
    ],
    features: [
      "360° video capture",
      "Offline FFmpeg processing",
      "Speed ramping effects",
      "Boomerang effects",
      "Frame overlays",
      "Music synchronization",
      "Event management",
      "Video galleries",
      "Firebase authentication",
      "Subscription feature gating",
    ],
    type: "mobile",
  },
  {
    id: "university-rms",
    title: "University Resource Management System",
    subtitle: "Academic Resource Management Platform",
    description:
      "Scalable academic resource management platform with intelligent grouping, real-time tracking, and automated timetable generation for university environments.",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
    features: [
      "Intelligent resource grouping",
      "Real-time tracking",
      "Automated timetable generation",
      "Role-based access control",
      "RESTful API architecture",
    ],
    type: "fullstack",
  },
  {
    id: "wavesplash",
    title: "WaveSplash",
    subtitle: "Full-Stack Resort Booking & E-commerce Platform",
    description:
      "Full-stack resort booking and e-commerce platform supporting experience booking, product advertising, and online shopping with a modern user experience.",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    features: [
      "Experience booking system",
      "Product advertising",
      "Online shopping cart",
      "User authentication",
      "Admin dashboard",
    ],
    type: "web",
  },
];

// ─── AI Capabilities ─────────────────────────

export interface AICapability {
  title: string;
  description: string;
  items: string[];
  icon: string;
}

export const aiCapabilities: AICapability[] = [
  {
    title: "AI Agents",
    description:
      "Building intelligent autonomous agents that can reason, plan, and execute complex multi-step tasks.",
    items: [
      "Autonomous task execution",
      "Tool calling & orchestration",
      "MCP orchestration",
      "Conversational AI",
      "LangGraph workflows",
    ],
    icon: "bot",
  },
  {
    title: "Generative AI",
    description:
      "Integrating state-of-the-art LLMs and multimodal AI into production applications.",
    items: [
      "LLM integration",
      "Anthropic Claude",
      "AI chatbot systems",
      "Multimodal AI",
      "AI signal generation",
    ],
    icon: "sparkles",
  },
  {
    title: "Automation",
    description:
      "Creating intelligent automation workflows that connect systems, APIs, and AI models seamlessly.",
    items: [
      "Agent workflows",
      "API & tool integration",
      "Voice-enabled interaction",
      "Social media chatbots",
      "Self-improving feedback loops",
    ],
    icon: "zap",
  },
];

// ─── Engineering Approach ────────────────────

export interface ApproachStep {
  number: string;
  title: string;
  description: string;
}

export const approachSteps: ApproachStep[] = [
  {
    number: "01",
    title: "Understand",
    description:
      "Analyze requirements, user problems, and business goals to build a solid foundation.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Design scalable system architecture, data models, and user experience flows.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Develop frontend, backend, AI integrations, and APIs with clean, maintainable code.",
  },
  {
    number: "04",
    title: "Test",
    description:
      "Validate functionality, performance, reliability, and edge cases thoroughly.",
  },
  {
    number: "05",
    title: "Deploy",
    description:
      "Deploy applications to production environments and manage cloud-native workloads.",
  },
  {
    number: "06",
    title: "Improve",
    description:
      "Monitor systems, analyze performance, and continuously iterate to improve quality.",
  },
];
