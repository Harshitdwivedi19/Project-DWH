"use client";

import { cn } from "@/lib/utils";
import { motion, useSpring, useMotionValue } from "framer-motion";
import { ReactNode } from "react";

interface LiquidGlassProps {
  children: ReactNode;
  className?: string;
}

export function LiquidGlass({
  children,
  className,
}: LiquidGlassProps) {
  const rotateX = useSpring(0, {
    stiffness: 180,
    damping: 20,
  });

  const rotateY = useSpring(0, {
    stiffness: 180,
    damping: 20,
  });

  function handleMove(
    e: React.MouseEvent<HTMLDivElement>
  ) {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    rotateX.set((0.5 - y) * 6);
    rotateY.set((x - 0.5) * 6);
  }

  function handleLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      transition={{
        type: "spring",
        stiffness: 250,
        damping: 20,
      }}
      className={cn(
        "liquid-glass",
        className
      )}
    >
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
}