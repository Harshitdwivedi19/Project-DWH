export interface TimelineEvent {
  year: string;
  tag: string;
  title: string;
  description: string;
}

export const timelineEvents: TimelineEvent[] = [
  {
    year: "2024",
    tag: "FOUNDATION",
    title: "DWH Tech Solutions Established",
    description: "Launched with a focus on custom web applications, cloud native architecture, and client-centric engineering.",
  },
  {
    year: "2025",
    tag: "GROWTH",
    title: "Enterprise Client Portfolio & AI Integration",
    description: "Expanded development services to include generative AI automation, microservices, and design systems for global clients.",
  },
  {
    year: "2026",
    tag: "CURRENT",
    title: "Next.js 16 & Liquid Glass Platform Era",
    description: "Standardized on Next.js 16 App Router, React 19, and our custom Liquid Glass design framework to build ultra-premium web experiences.",
  },
];
