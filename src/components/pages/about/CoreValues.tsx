"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { coreValues } from "./CoreValuesData";
import { LiquidGlass } from "@/components/ui/liquid-glass";

export default function CoreValues() {
  return (
    <section className="py-24 bg-background border-t border-border/40">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-muted-foreground">
            <Sparkles className="h-4 w-4 text-primary" />
            <span>OUR CORE PRINCIPLES</span>
          </div>

          <h2 className="mt-6 text-4xl font-bold text-foreground sm:text-5xl">
            The values that drive our engineering.
          </h2>

          <p className="mt-4 text-lg text-muted-foreground">
            Every line of code we write and every system we architect is guided by these underlying principles.
          </p>
        </div>

        {/* Values Grid */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {coreValues.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <LiquidGlass className="h-full p-8 flex flex-col justify-between group hover:border-primary/40 transition-colors duration-300">
                  <div>
                    <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <Icon className="h-6 w-6" />
                    </div>

                    <div className="mt-6">
                      <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                        {value.subtitle}
                      </span>
                      <h3 className="mt-1 text-2xl font-bold text-foreground">
                        {value.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </LiquidGlass>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
