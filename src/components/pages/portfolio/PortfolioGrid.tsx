"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Sparkles, CheckCircle2, Shield, BookOpen } from "lucide-react";
import Link from "next/link";

import { portfolioCategories, authenticProjects, PortfolioProject } from "./PortfolioData";
import { LiquidGlass } from "@/components/ui/liquid-glass";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [projects, setProjects] = useState<PortfolioProject[]>(authenticProjects);

  useEffect(() => {
    fetch("/api/portfolio")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.projects) && data.projects.length > 0) {
          setProjects(data.projects);
        }
      })
      .catch((err) => console.error("Error fetching live projects:", err));
  }, []);

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section className="py-24 bg-background border-t border-border/40">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Transparency Banner */}
        <div className="mb-16 rounded-3xl border border-primary/20 bg-primary/5 p-8 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary mb-3">
            <Shield className="h-4 w-4" />
            <span>AUTHENTICITY & TRANSPARENCY COMMITMENT</span>
          </div>
          <h3 className="text-2xl font-bold text-foreground">
            Our Journey Starts with Integrity
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            We are an ambitious software engineering collective launching our practice. Instead of displaying inflated client logos or fabricated metrics, we showcase real internal builds, open-architecture benchmarks, and live technical prototypes engineered by our team.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {portfolioCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-md scale-105"
                    : "border border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="mt-16 grid gap-8 md:grid-cols-2"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <LiquidGlass className="h-full p-8 flex flex-col justify-between group hover:border-primary/40 transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary uppercase">
                        {project.tag}
                      </span>

                      <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground bg-accent/60 px-3 py-1 rounded-full border border-border/40">
                        <Sparkles className="h-3 w-3 text-primary" />
                        <span>{project.status}</span>
                      </div>
                    </div>

                    <h3 className="mt-6 text-2xl font-bold text-foreground">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {project.description}
                    </p>

                    {/* Highlights */}
                    <div className="mt-6 space-y-2">
                      {project.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-foreground/90">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack Badges */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-muted text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-border/40 flex items-center justify-between gap-3 flex-wrap">
                    <span className="text-xs text-muted-foreground font-medium">
                      Built by DWH Engineering
                    </span>

                    <div className="flex items-center gap-2">
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className={cn(
                          buttonVariants({ variant: "outline", size: "sm" }),
                          "gap-1.5 rounded-full"
                        )}
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>Case Study</span>
                      </Link>

                      <Link
                        href={project.demoUrl || "/contact"}
                        className={cn(
                          buttonVariants({ variant: "default", size: "sm" }),
                          "group/btn gap-1.5 rounded-full"
                        )}
                      >
                        <span>Explore Prototype</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                </LiquidGlass>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
