export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: "Engineering" | "AI & Automation" | "Architecture" | "Design";
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  featured?: boolean;
  content: {
    intro: string;
    sections: {
      heading: string;
      body: string;
    }[];
    takeaways: string[];
  };
}

export const blogCategories = [
  "All",
  "Engineering",
  "AI & Automation",
  "Architecture",
  "Design",
] as const;

export const trendingBlogPosts: BlogPost[] = [
  {
    id: "nextjs-16-performance",
    slug: "nextjs-16-performance",
    title: "The Next.js 16 App Router Playbook: Achieving Sub-100ms Core Web Vitals in Production",
    category: "Engineering",
    excerpt: "An engineering deep-dive into Turbopack compilation, Server Component boundaries, streaming SSR, and font/image optimization for enterprise platforms.",
    date: "August 2026",
    readTime: "7 min read",
    author: "DWH Engineering Team",
    featured: true,
    content: {
      intro: "Web performance is no longer just a technical metric; it is a core revenue driver. In Next.js 16, Turbopack and App Router paradigms allow us to deliver rich digital products while retaining sub-100ms Interaction to Next Paint (INP) and Largest Contentful Paint (LCP) benchmarks.",
      sections: [
        {
          heading: "1. Server Components vs Client Component Boundaries",
          body: "The single biggest performance trap in modern React is pushing state too high up the component tree. Keep page route roots as Pure Server Components. Only isolate dynamic interactivity (such as interactive dropdowns, mobile drawers, or form state) in leaf Client Components ('use client').",
        },
        {
          heading: "2. Leveraging Turbopack & Incremental Cache",
          body: "Next.js 16 Turbopack provides near-instantaneous HMR during development and optimized static bundling in production. Combining dynamic imports with server-side caching guarantees fast time-to-first-byte (TTFB).",
        },
        {
          heading: "3. Layout Stability & Zero CLS",
          body: "Cumulative Layout Shift (CLS) degrades user trust. By enforcing explicit dimensions on images, reserving skeleton layout bounds during dynamic fetches, and font preloading with next/font, applications remain 100% stable during load.",
        },
      ],
      takeaways: [
        "Default to Server Components; push 'use client' down to leaf nodes.",
        "Use Turbopack and dynamic imports for heavy components.",
        "Pre-allocate layout dimensions to guarantee zero Cumulative Layout Shift.",
      ],
    },
  },
  {
    id: "rag-ai-production",
    slug: "rag-ai-production",
    title: "Architecting Enterprise RAG Systems: Vector Databases, Chunking & Guardrails",
    category: "AI & Automation",
    excerpt: "How to design secure Retrieval-Augmented Generation (RAG) pipelines for document querying, knowledge bases, and customer automation without hallucination risk.",
    date: "August 2026",
    readTime: "9 min read",
    author: "DWH AI Practice Lead",
    content: {
      intro: "Generative AI applications are transforming business workflows, but unconstrained Large Language Models (LLMs) pose security and accuracy challenges. Retrieval-Augmented Generation (RAG) solves this by grounding LLM responses in real company data.",
      sections: [
        {
          heading: "1. Optimal Document Chunking & Vector Search",
          body: "Raw text chunking breaks semantic context. Using semantic chunking with overlapping windows (250-500 tokens) combined with hybrid vector search (BM25 keyword + cosine similarity vector embeddings) yields superior retrieval accuracy.",
        },
        {
          heading: "2. Preventing AI Hallucinations with Citation Systems",
          body: "Enforce strict system prompts that require the LLM to cite exact document IDs and page references. If retrieved context confidence falls below a threshold, instruct the model to state that information is unavailable.",
        },
        {
          heading: "3. Streaming Responses & Low Latency",
          body: "User experience drops significantly if visitors wait seconds for a static API response. Implement HTTP token streaming so responses render token-by-token instantly.",
        },
      ],
      takeaways: [
        "Combine keyword search (BM25) with vector embeddings for hybrid retrieval.",
        "Mandate source document citations in system prompts to prevent hallucination.",
        "Stream LLM response tokens directly to the client interface for instant feedback.",
      ],
    },
  },
  {
    id: "tailwind-v4-architecture",
    slug: "tailwind-v4-architecture",
    title: "Why Modern Web Applications Are Moving to Tailwind CSS v4 & Native Engine",
    category: "Design",
    excerpt: "A deep look at Tailwind CSS v4's lightning-fast compilation, native CSS variables, container queries, and building scalable design token systems.",
    date: "July 2026",
    readTime: "5 min read",
    author: "DWH Frontend Practice",
    content: {
      intro: "CSS tooling has evolved dramatically. Tailwind CSS v4 brings a rewritten Rust-based engine that compiles styles up to 10x faster while leaning directly into native CSS variables and modern browser standards.",
      sections: [
        {
          heading: "1. Native CSS Variable Architecture",
          body: "Instead of complex JS config files, Tailwind v4 imports theme tokens directly via CSS directives. This makes dark/light theme switching cleaner, faster, and native to the browser stylesheet.",
        },
        {
          heading: "2. Container Queries for Modular Components",
          body: "Viewport media queries (@media) often break component reusability. Container queries (@container) allow components like cards or widgets to adapt dynamically based on their parent container width.",
        },
        {
          heading: "3. Reduced CSS Bundle Footprint",
          body: "Unused utility purging occurs at lightning speed, producing ultralight minified CSS bundles (<15KB) that load instantly on mobile networks.",
        },
      ],
      takeaways: [
        "Leverage CSS custom properties for effortless dark/light mode switching.",
        "Use container queries to make components truly independent of page layout.",
        "Keep total CSS bundle footprint under 20KB for mobile speed.",
      ],
    },
  },
  {
    id: "clean-code-typescript",
    slug: "clean-code-typescript",
    title: "Why Strict TypeScript Types & Component Modularization Prevent Technical Debt",
    category: "Architecture",
    excerpt: "How strict typing, modular directory architecture, and Zod runtime schema validation prevent costly software refactors as projects scale.",
    date: "July 2026",
    readTime: "6 min read",
    author: "DWH Architecture Lead",
    content: {
      intro: "Speed of development is worthless if codebase complexity explodes into bugs six months later. Enforcing strict TypeScript standards from day one guarantees software longevity.",
      sections: [
        {
          heading: "1. The Danger of Implicit 'any' & Blind Asserts",
          body: "Implicit 'any' type overrides defeat the purpose of static analysis. Strict null checks and explicit interface definitions catch data contract errors at compile time before hitting production.",
        },
        {
          heading: "2. Zod Runtime Schema Validation for APIs",
          body: "TypeScript types disappear at runtime. Validating API inputs and form submissions with Zod schemas guarantees data integrity and prevents unhandled runtime exceptions.",
        },
        {
          heading: "3. Single Responsibility Component Isolation",
          body: "Breaking down pages into atomic, focused components (Layout, UI primitives, Page blocks, Data models) makes testing, refactoring, and team collaboration effortless.",
        },
      ],
      takeaways: [
        "Enable strict mode in tsconfig.json and ban explicit or implicit 'any' types.",
        "Validate external payloads at runtime using Zod or equivalent schema checkers.",
        "Keep components small, single-purpose, and decoupled from global side effects.",
      ],
    },
  },
];
