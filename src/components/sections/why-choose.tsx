import {
  ShieldCheck,
  MessageSquare,
  Rocket,
  Cpu,
} from "lucide-react";

import { Badge } from "@/components/shared/badge";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";

const features = [
  {
    icon: Cpu,
    title: "Modern Tech Stack",
    description:
      "We use current technologies and development practices to build fast, maintainable, and future-ready applications.",
  },
  {
    icon: ShieldCheck,
    title: "Security by Design",
    description:
      "Security is built into every stage of development, from planning to deployment.",
  },
  {
    icon: Rocket,
    title: "Built to Scale",
    description:
      "Whether you're starting small or planning for growth, we create solutions that can evolve with your business.",
  },
  {
    icon: MessageSquare,
    title: "Transparent Communication",
    description:
      "We keep communication clear throughout the project so expectations and progress stay aligned.",
  },
];

export default function WhyChoose() {
  return (
    <Section>
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Badge>Why Choose DWH</Badge>

          <h2 className="mt-6 text-4xl font-bold">
            Technology Built with Purpose
          </h2>

          <p className="mt-6 text-lg text-muted-foreground">
            We focus on delivering reliable, secure, and scalable digital
            solutions while maintaining clear communication and attention to
            quality.
          </p>
        </div>

        <div className="mt-20 space-y-8">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="flex gap-6 rounded-3xl border border-border p-8 transition-all duration-300 hover:border-primary hover:shadow-lg"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10">
                  <Icon className="h-7 w-7 text-primary" />
                </div>

                <div>
                  <h3 className="text-2xl font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 leading-7 text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}