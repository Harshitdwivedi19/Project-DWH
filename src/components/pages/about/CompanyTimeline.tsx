"use client";

import { motion } from "framer-motion";
import { History } from "lucide-react";
import { timelineEvents } from "./CompanyTimelineData";
import { LiquidGlass } from "@/components/ui/liquid-glass";

export default function CompanyTimeline() {
  return (
    <section className="py-24 bg-background border-t border-border/40">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground">
            <History className="h-4 w-4 text-primary" />
            <span>MILESTONES & EVOLUTION</span>
          </div>

          <h2 className="mt-6 text-4xl font-bold text-foreground sm:text-5xl">
            Our Journey So Far
          </h2>

          <p className="mt-4 text-lg text-muted-foreground">
            A look back at how we have evolved our technology stack and client delivery standards.
          </p>
        </div>

        {/* Timeline Grid */}
        <div className="mt-16 relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border/60 -translate-y-1/2 z-0" />

          <div className="grid gap-8 lg:grid-cols-3 relative z-10">
            {timelineEvents.map((item, idx) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.15 }}
              >
                <LiquidGlass className="p-8 h-full flex flex-col justify-between hover:border-primary/50 transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-black text-primary tracking-tight">
                        {item.year}
                      </span>
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary uppercase">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-foreground">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </LiquidGlass>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
