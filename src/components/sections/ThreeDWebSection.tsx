"use client";

import { useRef } from "react";
import { motion, useSpring } from "framer-motion";
import { Box, Sparkles, Layers, Compass, ArrowRight, Eye, Cpu } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/shared/badge";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { LiquidGlass } from "@/components/ui/liquid-glass";
import { buttonVariants } from "@/components/ui/button";
import { GlowText } from "@/components/shared/glow-text";
import { cn } from "@/lib/utils";

const threeDCapabilities = [
  {
    icon: Box,
    title: "Real-Time 3D Product Configurators",
    description: "Interactive WebGL 3D models allowing clients to inspect, customize, rotate, and interact with products in real time.",
    tag: "WebGL & Three.js",
  },
  {
    icon: Layers,
    title: "Spatial & Parallax Hero Experiences",
    description: "Multi-layered depth scenes, particle systems, and spatial canvas motions that create an unforgettable first impression.",
    tag: "Spatial Canvas",
  },
  {
    icon: Cpu,
    title: "Interactive 3D Data Visualizations",
    description: "Volumetric charts, 3D geospatial globes, and interactive nodal networks rendered at 60 FPS on any device.",
    tag: "GPU Accelerated",
  },
];

export default function ThreeDWebSection() {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Mouse position springs for interactive 3D tilt viewport
  const rotateX = useSpring(0, { stiffness: 200, damping: 25 });
  const rotateY = useSpring(0, { stiffness: 200, damping: 25 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    rotateX.set(y * -20);
    rotateY.set(x * 20);
  }

  function handleMouseLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <Section className="py-24 lg:py-32 bg-background border-t border-border/40 relative overflow-hidden">
      <Container>
        
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <Badge className="gap-2">
            <Box className="h-4 w-4 text-primary" />
            3D WEB EXPERIENCE & SPATIAL DESIGN
          </Badge>

          <h2 className="mt-8 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl leading-tight">
            <GlowText>Next-Generation 3D & Interactive Web Experiences</GlowText>
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Transform ordinary flat web pages into immersive 3D digital environments. We combine real-time WebGL, spatial depth canvas effects, and 60 FPS GPU acceleration to build websites that captivate your audience.
          </p>
        </div>

        {/* Interactive 3D Canvas Showcase Viewport */}
        <div className="mt-16 max-w-5xl mx-auto">
          <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX,
              rotateY,
              transformPerspective: 1200,
            }}
            className="relative rounded-3xl border border-primary/30 bg-card p-8 sm:p-12 shadow-2xl overflow-hidden group cursor-grab"
          >
            {/* Ambient Glowing Background Orbs */}
            <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
            <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />

            <div className="relative z-10 grid gap-10 lg:grid-cols-2 lg:items-center">
              
              {/* Text Side */}
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold text-primary uppercase tracking-wider">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Interactive 3D Viewport</span>
                </div>

                <h3 className="text-3xl font-extrabold text-foreground leading-snug">
                  Move your cursor to orbit the 3D spatial camera
                </h3>

                <p className="text-base text-muted-foreground leading-relaxed">
                  Our custom 3D web pipelines allow users to explore products, environments, and architectural concepts directly inside the browser with zero plugin downloads.
                </p>

                <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-foreground">
                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted border border-border/50">
                    <Eye className="h-4 w-4 text-primary" /> 60 FPS Smooth Render
                  </span>
                  <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted border border-border/50">
                    <Compass className="h-4 w-4 text-primary" /> WebGL & Canvas Acceleration
                  </span>
                </div>
              </div>

              {/* 3D Geometric Cube Model */}
              <div className="h-72 sm:h-80 w-full flex items-center justify-center relative">
                <motion.div
                  animate={{
                    rotateY: [0, 360],
                    rotateX: [0, 180, 0],
                  }}
                  transition={{
                    duration: 16,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                  }}
                  className="w-40 h-40 sm:w-48 sm:h-48 relative"
                >
                  {/* Front Face */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-primary/60 bg-primary/10 backdrop-blur-md flex items-center justify-center shadow-[0_0_30px_rgba(241,245,249,0.2)] translate-z-24 sm:translate-z-28">
                    <Box className="h-16 w-16 text-primary animate-pulse" />
                  </div>
                  {/* Back Face */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-primary/60 bg-primary/10 backdrop-blur-md flex items-center justify-center -translate-z-24 sm:-translate-z-28">
                    <Sparkles className="h-14 w-14 text-primary" />
                  </div>
                  {/* Right Face */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-primary/60 bg-primary/10 backdrop-blur-md flex items-center justify-center rotate-y-90 translate-z-24 sm:translate-z-28">
                    <Layers className="h-14 w-14 text-primary" />
                  </div>
                  {/* Left Face */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-primary/60 bg-primary/10 backdrop-blur-md flex items-center justify-center -rotate-y-90 translate-z-24 sm:translate-z-28">
                    <Cpu className="h-14 w-14 text-primary" />
                  </div>
                </motion.div>
              </div>

            </div>
          </motion.div>
        </div>

        {/* 3D Capabilities Grid */}
        <div className="mt-20 grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
          {threeDCapabilities.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.15 }}
              >
                <LiquidGlass className="h-full p-8 sm:p-10 flex flex-col justify-between group hover:border-primary/50 transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="h-14 w-14 shrink-0 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                        <Icon className="h-7 w-7" />
                      </div>
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary uppercase">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="mt-6 text-2xl font-bold text-foreground">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </LiquidGlass>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 text-center">
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "default", size: "lg" }),
              "gap-2 text-base font-semibold shadow-xl"
            )}
          >
            <span>Request a 3D Web Application</span>
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover/button:translate-x-1" />
          </Link>
        </div>

      </Container>
    </Section>
  );
}
