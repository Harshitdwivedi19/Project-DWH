import { Code, ShieldCheck, Gauge, Eye, Cpu, Handshake } from "lucide-react";

export interface ValueItem {
  icon: typeof Code;
  title: string;
  subtitle: string;
  description: string;
}

export const coreValues: ValueItem[] = [
  {
    icon: Code,
    title: "Engineering Rigor",
    subtitle: "Zero Shortcuts",
    description: "We write clean, strictly typed, testable code designed for maintainability and seamless developer handoffs.",
  },
  {
    icon: ShieldCheck,
    title: "Security & Trust",
    subtitle: "Enterprise Grade",
    description: "Data integrity and application security are baked into every layer of our backend and frontend infrastructure.",
  },
  {
    icon: Gauge,
    title: "Performance First",
    subtitle: "Sub-Second Speeds",
    description: "From image optimization to bundle splitting and server-side rendering, we build applications that load instantly.",
  },
  {
    icon: Eye,
    title: "Radical Transparency",
    subtitle: "Clear Communication",
    description: "No technical jargon or hidden roadblocks. You receive direct access to progress tracking and active builds.",
  },
  {
    icon: Cpu,
    title: "Future-Proof Innovation",
    subtitle: "Modern Stack",
    description: "We leverage Next.js, AI integrations, and cloud automation to keep your business ahead of technical shifts.",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnership",
    subtitle: "Beyond Launch",
    description: "We don't vanish after deployment. We support, iterate, and help your platform scale as your user base grows.",
  },
];
