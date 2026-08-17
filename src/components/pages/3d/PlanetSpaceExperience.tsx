"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Compass, ArrowRight, ArrowDown, Rocket, Eye } from "lucide-react";
import Link from "next/link";

import { LiquidGlass } from "@/components/ui/liquid-glass";
import { buttonVariants } from "@/components/ui/button";
import { GlowText } from "@/components/shared/glow-text";
import { cn } from "@/lib/utils";

// Generate 40 deterministic 3D star positions
const stars = Array.from({ length: 40 }).map((_, i) => ({
  id: i,
  x: Math.sin(i * 99) * 45 + 50,
  y: Math.cos(i * 33) * 45 + 50,
  size: (i % 3) + 2,
  depth: (i % 5) + 1,
}));

export default function PlanetSpaceExperience() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track page scroll progress inside 400vh container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Smooth physics spring interpolation
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  // 3D Planet Transforms based on scroll progress
  const planetScale = useTransform(smoothProgress, [0, 0.3, 0.65, 1], [0.85, 1.8, 3.4, 6.2]);
  const planetRotate = useTransform(smoothProgress, [0, 1], [0, 540]);
  const planetOpacity = useTransform(smoothProgress, [0, 0.85, 1], [1, 0.9, 0.25]);

  // Starfield parallax Z-depth zoom
  const starfieldZ = useTransform(smoothProgress, [0, 1], [0, 800]);

  // Readout Distance Telemetry
  const distanceKm = useTransform(smoothProgress, [0, 1], [15000, 0]);

  // Milestone Opacity & Y Transforms for Spatial HUD Cards
  const card0Opacity = useTransform(smoothProgress, [0, 0.18, 0.25], [1, 1, 0]);
  const card0Y = useTransform(smoothProgress, [0, 0.25], [0, -60]);

  const card1Opacity = useTransform(smoothProgress, [0.22, 0.32, 0.45, 0.52], [0, 1, 1, 0]);
  const card1Y = useTransform(smoothProgress, [0.22, 0.32, 0.52], [60, 0, -60]);

  const card2Opacity = useTransform(smoothProgress, [0.5, 0.6, 0.72, 0.78], [0, 1, 1, 0]);
  const card2Y = useTransform(smoothProgress, [0.5, 0.6, 0.78], [60, 0, -60]);

  const card3Opacity = useTransform(smoothProgress, [0.78, 0.88, 1], [0, 1, 1]);
  const card3Y = useTransform(smoothProgress, [0.78, 0.88], [60, 0]);

  return (
    <div ref={containerRef} className="relative h-[400vh] bg-[#030303] text-foreground">
      
      {/* Fixed Sticky 3D Space Viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* Starfield Parallax Particles */}
        <motion.div
          style={{
            translateZ: starfieldZ,
          }}
          className="absolute inset-0 pointer-events-none z-0"
        >
          {stars.map((star) => (
            <div
              key={star.id}
              style={{
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: 0.3 + (star.depth * 0.15),
              }}
              className="absolute rounded-full bg-white shadow-[0_0_8px_#FFFFFF]"
            />
          ))}
        </motion.div>

        {/* Ambient Glowing Nebulae */}
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-amber-500/10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 h-96 w-96 rounded-full bg-sky-500/10 blur-[120px] pointer-events-none" />

        {/* 3D Planet Mesh Model */}
        <motion.div
          style={{
            scale: planetScale,
            rotate: planetRotate,
            opacity: planetOpacity,
          }}
          className="relative z-10 w-64 h-64 sm:w-80 sm:h-80 rounded-full flex items-center justify-center shadow-[0_0_120px_rgba(241,245,249,0.35)]"
        >
          {/* Planet Surface Sphere */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-slate-950 via-slate-900 to-slate-200 border border-white/20 shadow-inner overflow-hidden">
            {/* Atmospheric Cloud Swirls */}
            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-200/30 via-slate-800/40 to-transparent animate-pulse" />
            <div className="absolute -inset-10 opacity-30 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-sky-400/20 via-transparent to-transparent" />
          </div>

          {/* Outer Orbital Rings */}
          <div className="absolute -inset-10 rounded-full border border-white/30 rotate-45 animate-[spin_24s_linear_infinite]" />
          <div className="absolute -inset-16 rounded-full border border-dashed border-amber-300/30 -rotate-45 animate-[spin_36s_linear_infinite_reverse]" />

          {/* Satellite Core Icon */}
          <div className="relative z-20 h-16 w-16 rounded-2xl bg-white/10 backdrop-blur-md border border-white/40 flex items-center justify-center shadow-[0_0_30px_#FFFFFF]">
            <Rocket className="h-8 w-8 text-white animate-bounce" />
          </div>
        </motion.div>

        {/* HUD Telemetry Overlay (Top & Bottom Indicators) */}
        <div className="absolute top-28 left-6 right-6 max-w-7xl mx-auto flex items-center justify-between pointer-events-none z-30">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/60 backdrop-blur-md px-4 py-2 text-xs font-semibold text-white">
            <Compass className="h-4 w-4 text-amber-400 animate-spin" />
            <span>ORBIT NAVIGATOR</span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/60 backdrop-blur-md px-4 py-2 text-xs font-mono font-semibold text-white">
            <Eye className="h-4 w-4 text-sky-400" />
            <span>ALTITUDE: {Math.round(distanceKm.get())} KM</span>
          </div>
        </div>

        {/* Scroll Travel Indicator (Bottom Floating Prompt) */}
        <motion.div
          style={{ opacity: card0Opacity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none z-30 text-white/80"
        >
          <span className="text-xs font-semibold tracking-wider uppercase">Scroll Down to Move Toward Planet</span>
          <ArrowDown className="h-5 w-5 animate-bounce text-amber-400" />
        </motion.div>

        {/* Spatial 3D HUD Glass Cards Container */}
        <div className="absolute inset-0 z-20 flex items-center justify-center p-6 pointer-events-none">
          
          {/* Card 0: Deep Space Entrance */}
          <motion.div
            style={{ opacity: card0Opacity, y: card0Y }}
            className="pointer-events-auto max-w-xl text-center"
          >
            <LiquidGlass className="p-8 sm:p-12 border-white/30 backdrop-blur-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30">
                DEEP SPACE ORBIT
              </span>
              <h1 className="mt-6 text-3xl font-extrabold sm:text-5xl leading-tight">
                <GlowText>Journey to Planet DWH</GlowText>
              </h1>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                Scroll down to zoom toward the 3D Planet and unlock next-generation spatial web experiences. Scroll up anytime to reverse course.
              </p>
            </LiquidGlass>
          </motion.div>

          {/* Card 1: Upper Atmosphere - Real-Time WebGL */}
          <motion.div
            style={{ opacity: card1Opacity, y: card1Y }}
            className="pointer-events-auto max-w-xl text-center"
          >
            <LiquidGlass className="p-8 sm:p-12 border-white/30 backdrop-blur-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-sky-400 px-3 py-1 rounded-full bg-sky-400/10 border border-sky-400/30">
                UPPER ATMOSPHERE — STAGE 1
              </span>
              <h2 className="mt-6 text-3xl font-extrabold sm:text-4xl leading-tight">
                <GlowText>60 FPS GPU 3D WebGL Engine</GlowText>
              </h2>
              <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                Render custom 3D models, shaders, particle systems, and lighting pipelines directly inside the browser with zero load penalty.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                <span className="text-xs font-medium px-3 py-1 rounded-md bg-white/10 text-white">Three.js & WebGL</span>
                <span className="text-xs font-medium px-3 py-1 rounded-md bg-white/10 text-white">Zero Plugin Download</span>
                <span className="text-xs font-medium px-3 py-1 rounded-md bg-white/10 text-white">Custom Shaders</span>
              </div>
            </LiquidGlass>
          </motion.div>

          {/* Card 2: Low Atmosphere - 3D Configurators */}
          <motion.div
            style={{ opacity: card2Opacity, y: card2Y }}
            className="pointer-events-auto max-w-xl text-center"
          >
            <LiquidGlass className="p-8 sm:p-12 border-white/30 backdrop-blur-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30">
                LOW ATMOSPHERE — STAGE 2
              </span>
              <h2 className="mt-6 text-3xl font-extrabold sm:text-4xl leading-tight">
                <GlowText>3D Product Configurators</GlowText>
              </h2>
              <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                Empower your clients to inspect, rotate, swap materials, and interact with products in full 3D spatial environments prior to purchase.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                <span className="text-xs font-medium px-3 py-1 rounded-md bg-white/10 text-white">Material Swapping</span>
                <span className="text-xs font-medium px-3 py-1 rounded-md bg-white/10 text-white">AR & VR Ready</span>
                <span className="text-xs font-medium px-3 py-1 rounded-md bg-white/10 text-white">High Conversion UX</span>
              </div>
            </LiquidGlass>
          </motion.div>

          {/* Card 3: Planet Surface Touchdown & Launch CTA */}
          <motion.div
            style={{ opacity: card3Opacity, y: card3Y }}
            className="pointer-events-auto max-w-xl text-center"
          >
            <LiquidGlass className="p-8 sm:p-12 border-emerald-400/40 backdrop-blur-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 px-3 py-1 rounded-full bg-emerald-400/10 border border-emerald-400/30">
                PLANET TOUCHDOWN — READY FOR LAUNCH
              </span>
              <h2 className="mt-6 text-3xl font-extrabold sm:text-4xl leading-tight">
                <GlowText>Ready to Build Your 3D Web Application?</GlowText>
              </h2>
              <p className="mt-4 text-sm text-slate-300 leading-relaxed">
                Transform your digital product into an immersive 3D spatial experience. Claim one of our 3 founding launch spots today.
              </p>
              <div className="mt-8 flex justify-center">
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ variant: "default", size: "xl" }),
                    "gap-2 text-base font-semibold shadow-2xl bg-white text-black hover:bg-slate-200"
                  )}
                >
                  <span>Launch 3D Web Project</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </LiquidGlass>
          </motion.div>

        </div>

      </div>
    </div>
  );
}
