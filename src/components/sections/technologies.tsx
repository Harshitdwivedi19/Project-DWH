// src/components/sections/technologies.tsx
import { Badge } from "@/components/shared/badge";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";

import TechnologyMatrix from "@/components/cards/technology-matrix";

import {
  Atom,
  Database,
  Server,
  Cloud,
  Bot,
  GitBranch,
  Boxes,
  Wind,
} from "lucide-react";

const technologyCategories = [
  {
    title: "Frontend",
    technologies: [
      { name: "React", icon: Atom },
      { name: "Next.js", icon: Boxes },
      { name: "TypeScript", icon: Database },
      { name: "Tailwind CSS", icon: Wind },
    ],
  },
  {
    title: "Backend",
    technologies: [
      { name: "Node.js", icon: Server },
      { name: "PostgreSQL", icon: Database },
      { name: "Prisma", icon: Database },
      { name: "Express", icon: Server },
    ],
  },
  {
    title: "Cloud & DevOps",
    technologies: [
      { name: "Docker", icon: Boxes },
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: GitBranch },
      { name: "Vercel", icon: Cloud },
    ],
  },
  {
    title: "AI & Automation",
    technologies: [
      { name: "OpenAI", icon: Bot },
      { name: "Python", icon: Bot },
      { name: "LangChain", icon: Bot },
      { name: "Automation", icon: Bot },
    ],
  },
];

export default function Technologies() {
  return (
    <Section>
      <Container>

        {/* Section heading */}
        <div className="text-center">
          <Badge>Technologies</Badge>

          <h2 className="mt-6 text-4xl font-bold">
            Technologies We Use
          </h2>

          <p className="mt-6 text-muted-foreground">
            We build software using modern technologies.
          </p>
        </div>

        {/* Categories */}
        <div className="mt-20 space-y-20">
          {technologyCategories.map((category) => (
            <TechnologyMatrix
              key={category.title}
              title={category.title}
              technologies={category.technologies}
            />
          ))}
        </div>

      </Container>
    </Section>
  );
}