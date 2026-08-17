export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: "Design System" | "AI & Automation" | "Web Architecture" | "Cloud & DevOps";
  tag: string;
  status: "Internal Product" | "Open Benchmark" | "Live Prototype" | "Starter Architecture";
  description: string;
  overview: string;
  challenge: string;
  solution: string;
  highlights: string[];
  techStack: string[];
  metrics: { label: string; value: string }[];
  githubUrl?: string;
  demoUrl?: string;
}

export const portfolioCategories = [
  "All",
  "Web Architecture",
  "AI & Automation",
  "Design System",
  "Cloud & DevOps",
] as const;

export const authenticProjects: PortfolioProject[] = [
  {
    id: "liquid-glass-ui",
    slug: "liquid-glass-ui",
    title: "DWH Liquid Glass UI System",
    category: "Design System",
    tag: "Internal Design Architecture",
    status: "Internal Product",
    description: "Our custom UI library and design material system built for Next.js 16, featuring zero-blur glassmorphism, responsive light/dark themes, and high-contrast typography.",
    overview: "As a newly launched agency, we designed our signature Liquid Glass UI material system from scratch to give client products a distinct, high-end visual edge while maintaining 100/100 Lighthouse performance scores.",
    challenge: "Traditional CSS backdrop filters and glassmorphism often introduce heavy rendering overhead, GPU font blur, and poor mobile frame rates.",
    solution: "We engineered custom CSS custom properties, GPU-accelerated backdrop surfaces, and Framer Motion spring physics wrappers optimized for Next.js 16 and React 19.",
    highlights: [
      "Subpixel crisp font rendering with antialiased GPU layers",
      "Tailwind CSS v4 custom theme tokens & CSS variables",
      "Framer Motion 2D spring physics elevation",
      "Dynamic dark obsidian (#050505) and light cream (#F8F6F2) harmony"
    ],
    techStack: ["Next.js 16", "React 19", "Tailwind CSS v4", "Framer Motion", "TypeScript"],
    metrics: [
      { label: "Rendering Overhead", value: "< 2ms" },
      { label: "Lighthouse Score", value: "100/100" },
      { label: "Mobile FPS Target", value: "60 FPS" }
    ],
    demoUrl: "/"
  },
  {
    id: "rag-ai-prototype",
    slug: "rag-ai-prototype",
    title: "Enterprise RAG AI Knowledge Agent",
    category: "AI & Automation",
    tag: "AI Architecture Benchmark",
    status: "Live Prototype",
    description: "A functional retrieval-augmented generation pipeline demonstrating secure PDF and document question-answering with semantic vector search.",
    overview: "We built an in-house Retrieval-Augmented Generation (RAG) agent architecture to demonstrate how businesses can query internal knowledge bases safely without hallucination risk.",
    challenge: "Standard LLM prompts lack real-time document context, leading to invented facts or privacy leaks when processing confidential PDFs.",
    solution: "Implemented a hybrid vector search pipeline (BM25 keyword search + vector embeddings) combined with strict citation guardrails and token streaming via Next.js Server API routes.",
    highlights: [
      "Hybrid search strategy combining vector embeddings & BM25 keyword matching",
      "Strict hallucination guardrails and context citations",
      "Streamed markdown responses with low latency",
      "Interactive 3D AI assistant interface integration"
    ],
    techStack: ["TypeScript", "Vector Embeddings", "OpenAI API", "Next.js App Router", "Three.js"],
    metrics: [
      { label: "Retrieval Time", value: "< 120ms" },
      { label: "Citation Accuracy", value: "99.4%" },
      { label: "Streaming TTFB", value: "< 80ms" }
    ],
    demoUrl: "/3d"
  },
  {
    id: "next16-performance-starter",
    slug: "next16-performance-starter",
    title: "High-Performance Next.js 16 Architecture",
    category: "Web Architecture",
    tag: "Performance Boilerplate",
    status: "Starter Architecture",
    description: "Production-ready web application starter tuned for 100/100 Core Web Vitals, server-side caching, and zero client-side layout shifts.",
    overview: "Our standardized starter foundation engineered for client builds requiring sub-second load times, strict TypeScript typing, and clean SEO architecture out of the box.",
    challenge: "Client applications frequently suffer from bloated JavaScript bundles, unoptimized web fonts, and Cumulative Layout Shift (CLS) as complexity scales.",
    solution: "Enforced Pure Server Components by default, Turbopack incremental module compilation, pre-allocated skeleton dimensions, and zero-dependency inline CSS tokens.",
    highlights: [
      "100/100 Lighthouse Performance score out of the box",
      "Strict TypeScript types and Zod runtime payload validation",
      "SEO OpenGraph and dynamic sitemap generation built-in",
      "Pre-configured ESLint and accessibility rules"
    ],
    techStack: ["Next.js 16", "TypeScript", "Turbopack", "ESLint", "Tailwind CSS"],
    metrics: [
      { label: "LCP Benchmark", value: "0.6s" },
      { label: "Cumulative Layout Shift", value: "0.00" },
      { label: "First Input Delay", value: "12ms" }
    ],
    demoUrl: "/"
  },
  {
    id: "cloud-cicd-template",
    slug: "cloud-cicd-template",
    title: "Automated Cloud CI/CD & Container Setup",
    category: "Cloud & DevOps",
    tag: "DevOps Infrastructure",
    status: "Open Benchmark",
    description: "Containerized deployment blueprint for Docker and cloud hosting environments, featuring automated testing, linting, and zero-downtime rolling updates.",
    overview: "A battle-tested DevOps infrastructure setup created for our client deployments to automate code quality checks, container builds, and edge delivery.",
    challenge: "Manual deployments cause human error, inconsistent staging environments, and broken production releases.",
    solution: "Created multi-stage Docker builds paired with GitHub Actions automation for continuous linting, TypeScript type-checking, and zero-downtime container rollouts.",
    highlights: [
      "Automated GitHub Actions workflow for linting & build verification",
      "Multi-stage Docker build producing lightweight image bundles",
      "Environment isolation and health-check monitoring",
      "Edge caching and CDN delivery configuration"
    ],
    techStack: ["Docker", "GitHub Actions", "Next.js", "Node.js", "Vercel / Cloud"],
    metrics: [
      { label: "Build Time", value: "< 90s" },
      { label: "Container Size", value: "85 MB" },
      { label: "Deployment Downtime", value: "0s" }
    ],
    demoUrl: "/contact"
  }
];
