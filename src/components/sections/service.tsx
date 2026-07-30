import {
  Globe,
  Bot,
  Cloud,
  ShieldCheck,
  Smartphone,
  BriefcaseBusiness,
  ArrowRight,
} from "lucide-react";

import { Badge } from "@/components/shared/badge";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Modern, responsive websites and web applications built with performance and scalability in mind.",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description:
      "Cross-platform mobile applications that deliver a seamless user experience.",
  },
  {
    icon: Bot,
    title: "AI Solutions",
    description:
      "AI-powered automation, assistants, and custom integrations to improve business efficiency.",
  },
  {
    icon: Cloud,
    title: "Cloud Services",
    description:
      "Reliable deployments, cloud infrastructure, and DevOps solutions for growing businesses.",
  },
  {
    icon: ShieldCheck,
    title: "Cyber Security",
    description:
      "Security-first development and best practices to protect your applications and data.",
  },
  {
    icon: BriefcaseBusiness,
    title: "IT Consulting",
    description:
      "Technology consulting to help businesses choose the right tools and architecture.",
  },
];

export default function Services() {
  return (
    <Section>
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Badge>Our Services</Badge>

          <h2 className="mt-6 text-4xl font-bold">
            Digital Solutions Built Around Your Business
          </h2>

          <p className="mt-6 text-lg text-muted-foreground">
            From websites and AI solutions to cloud infrastructure and
            cybersecurity, we help businesses leverage modern technology with
            confidence.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group rounded-3xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-2 hover:border-primary hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                  <Icon className="h-7 w-7 text-primary" />
                </div>

                <h3 className="mt-6 text-2xl font-semibold">
                  {service.title}
                </h3>

                <p className="mt-4 leading-7 text-muted-foreground">
                  {service.description}
                </p>

                <Button
                  variant="ghost"
                  className="mt-6 p-0 text-primary hover:bg-transparent"
                >
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}