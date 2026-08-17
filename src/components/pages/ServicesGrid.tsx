import {
  Globe,
  Code2,
  Bot,
  Cloud,
  Smartphone,
  Wrench,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Modern, fast and responsive websites built for performance and growth.",
  },
  {
    icon: Code2,
    title: "Custom Software",
    description:
      "Tailor-made software solutions designed around your business workflows.",
  },
  {
    icon: Bot,
    title: "AI Solutions",
    description:
      "AI-powered automation, chatbots and intelligent business systems.",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description:
      "Reliable cloud infrastructure, deployment pipelines and scalable hosting.",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description:
      "Cross-platform mobile applications with seamless user experiences.",
  },
  {
    icon: Wrench,
    title: "Maintenance & Support",
    description:
      "Continuous updates, monitoring and technical support after launch.",
  },
];

export default function ServicesGrid() {
  return (
    <Section>
      <Container>

        <div className="mx-auto max-w-3xl text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
            WHAT WE OFFER
          </p>

          <h2 className="mt-4 text-4xl font-bold text-foreground lg:text-5xl">
            Solutions built for every stage of your business.
          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Whether you&apos;re launching a startup, modernizing an existing system,
            or scaling your operations, we provide end-to-end digital solutions
            tailored to your business.
          </p>

        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {services.map((service) => {

            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="
                  rounded-3xl
                  border
                  border-border
                  bg-card
                  p-8
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:shadow-xl
                "
              >

                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">

                  <Icon className="h-7 w-7 text-primary" />

                </div>

                <h3 className="text-2xl font-semibold text-foreground">
                  {service.title}
                </h3>

                <p className="mt-4 leading-7 text-muted-foreground">
                  {service.description}
                </p>

              </div>
            );
          })}

        </div>

      </Container>
    </Section>
  );
}