"use client";

import { motion } from "framer-motion";
import { CheckCircle2, ShieldCheck, Zap, Code2, Users2, Gauge } from "lucide-react";
import { LiquidGlass } from "@/components/ui/liquid-glass";

const stats = [
  { label: "Founding Partner Discount", value: "35%", icon: Users2 },
  { label: "Uptime SLA Benchmark", value: "99.9%", icon: ShieldCheck },
  { label: "Lighthouse Target", value: "100/100", icon: Gauge },
  { label: "Code Rigor & Strict Typing", value: "100%", icon: Code2 },
];

const highlights = [
  "Custom software tailored to exact business objectives",
  "Modern frontend frameworks built with Next.js 16 & React 19",
  "Scalable cloud architecture & automated deployment pipelines",
  "Data security, performance optimization, and clean code standards",
];

export default function OurStory() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground">
              <Zap className="h-4 w-4 text-primary" />
              <span>OUR STORY & PHILOSOPHY</span>
            </div>

            <h2 className="mt-6 text-4xl font-bold text-foreground sm:text-5xl lg:leading-tight">
              We don&apos;t just write code. We craft digital products that scale.
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              DWH Tech Solutions was founded with a singular purpose: to bridge the gap between complex software engineering and elegant, user-focused digital experiences.
            </p>

            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              We eliminate technical debt before it starts by adhering to strict TypeScript types, component-driven design, robust architecture, and modern cloud deployment standards. Whether partnering with fast-growing startups or enterprise teams, our focus remains on long-term value and engineering integrity.
            </p>

            <div className="mt-8 space-y-3">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
                  <span className="text-sm font-medium text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <LiquidGlass
                  key={idx}
                  className="p-8 flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300"
                >
                  <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                    <Icon className="h-6 w-6" />
                  </div>

                  <div className="mt-8">
                    <p className="text-4xl font-extrabold text-foreground tracking-tight sm:text-5xl">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-sm font-medium text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                </LiquidGlass>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
