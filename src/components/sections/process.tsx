import { Badge } from "@/components/shared/badge";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";

import ProcessCard from "@/components/cards/process-card";

import {
  Search,
  PencilRuler,
  Code2,
  Rocket,
} from "lucide-react";

const process = [
  {
    number: "01",
    icon: Search,
    title: "Discover",
    description:
      "We begin by understanding your goals, requirements, and challenges to define a clear project roadmap.",
  },
  {
    number: "02",
    icon: PencilRuler,
    title: "Design",
    description:
      "We design intuitive user experiences and plan a scalable technical architecture before development begins.",
  },
  {
    number: "03",
    icon: Code2,
    title: "Develop",
    description:
      "Using modern technologies and best practices, we build secure, performant, and maintainable solutions.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Deliver",
    description:
      "After testing and deployment, we ensure a smooth launch and provide ongoing support when needed.",
  },
];

export default function Process() {
  return (
<Section>
  <Container>

    {/* Heading */}

    <div className="mx-auto max-w-3xl text-center">

      <Badge>Our Process</Badge>

      <h2 className="mt-6 text-4xl font-bold">
        From Idea to Launch
      </h2>

      <p className="mt-6 text-lg text-muted-foreground">
        Every successful project follows a clear process.
        We collaborate closely at every stage to ensure
        transparency, quality, and long-term success.
      </p>

    </div>

    {/* Cards */}

   <div className="relative mt-20">
  {/* Timeline line */}
  <div className="absolute left-0 right-0 top-1/2 hidden -translate-y-1/2 lg:block">
    <div className="mx-auto h-px max-w-6xl bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
  </div>

  {/* Cards */}
  <div className="relative z-10 grid gap-8 lg:grid-cols-4">
    {process.map((step, index) => (
  <div
    key={step.number}
    className={index % 2 === 0 ? "" : "lg:mt-12"}
  >
    <ProcessCard {...step} />
  </div>
))}
  </div>
</div>

  </Container>
</Section>
);
}