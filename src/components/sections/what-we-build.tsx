"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { Badge } from "@/components/shared/badge";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";

import {
  Globe,
  Bot,
  LayoutDashboard,
  ShoppingCart,
  Users,
  Settings,
} from "lucide-react";

const solutions = [
  {
    icon: Globe,
    title: "Business Websites",
    description:
      "Professional websites that establish your brand, showcase your services, and convert visitors into customers.",
    tags: ["Next.js", "SEO", "Responsive"],
  },
  {
    icon: LayoutDashboard,
    title: "Business Dashboards",
    description:
      "Centralized dashboards that provide real-time insights into operations, analytics, and business performance.",
    tags: ["React", "Charts", "Analytics"],
  },
  {
    icon: Users,
    title: "Customer Portals",
    description:
      "Secure portals where customers can manage accounts, track orders, and access support services.",
    tags: ["Authentication", "Database"],
  },
  {
    icon: Bot,
    title: "AI Assistants",
    description:
      "AI-powered assistants that automate customer support and streamline internal workflows.",
    tags: ["OpenAI", "Automation"],
  },
  {
    icon: ShoppingCart,
    title: "E-commerce Platforms",
    description:
      "Modern online stores with secure payments, inventory management, and seamless shopping experiences.",
    tags: ["Stripe", "CMS"],
  },
  {
    icon: Settings,
    title: "Internal Management Systems",
    description:
      "Custom software that helps businesses manage teams, workflows, projects, and daily operations.",
    tags: ["CRM", "Workflow"],
  },
];

export default function WhatWeBuild() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % solutions.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const current = solutions[active];
  const Icon = current.icon;

  return (
    <Section>
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Badge>Solutions</Badge>

          <h2 className="mt-6 text-4xl font-bold">
            What We Build
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
            We design and develop custom digital solutions that help businesses
            streamline operations, engage customers, and grow with confidence.
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.45 }}
              className="mt-14"
            >
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                <Icon className="h-10 w-10 text-primary" />
              </div>

              <h3 className="mt-8 text-3xl font-bold">
                {current.title}
              </h3>

              <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
                {current.description}
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-3">
                {current.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-12 flex justify-center gap-3">
            {solutions.map((_, index) => (
              <button
                key={index}
                onClick={() => setActive(index)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  active === index
                    ? "w-10 bg-primary"
                    : "w-3 bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}