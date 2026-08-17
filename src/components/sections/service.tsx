import {
  Globe,
  Bot,
  Cloud,
  Palette,
  Smartphone,
  BriefcaseBusiness,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/shared/badge";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";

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
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Intuitive user interfaces and engaging digital experiences crafted for conversion and retention.",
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
    <Section className="py-24 bg-background border-t border-border/40">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Badge>Our Services</Badge>

          <h2 className="mt-6 text-4xl font-bold text-foreground sm:text-5xl">
            Digital Solutions Built Around Your Business
          </h2>

          <p className="mt-6 text-lg text-muted-foreground">
            From websites and AI solutions to cloud infrastructure and
            custom design, we help businesses leverage modern technology with
            confidence.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group rounded-3xl border border-border bg-card p-8 transition-all duration-300 hover:-translate-y-2 hover:border-primary hover:shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>

                  <h3 className="mt-6 text-2xl font-semibold text-foreground">
                    {service.title}
                  </h3>

                  <p className="mt-4 leading-7 text-muted-foreground">
                    {service.description}
                  </p>
                </div>

                <Link
                  href="/services"
                  className="mt-8 inline-flex items-center text-sm font-semibold text-primary hover:underline gap-1.5 group/link"
                >
                  <span>Learn More</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                </Link>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}