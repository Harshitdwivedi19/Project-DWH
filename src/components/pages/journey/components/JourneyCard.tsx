"use client";

import { Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface JourneyCardProps {
  data: {
    step: string;
    title: string;
    icon: React.ElementType;
    description: string;
    points: string[];
  };
}

export default function JourneyCard({
  data,
}: JourneyCardProps) {

  const Icon = data.icon;

  return (
    <div className="mx-auto max-w-3xl px-6">

    <AnimatePresence mode="wait">

      <motion.div
        key={data.step}
        initial={{
          opacity: 0,
          y: 40,
          scale: 0.98,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        exit={{
          opacity: 0,
          y: -40,
          scale: 0.98,
        }}
        transition={{
          duration: 0.45,
          ease: "easeOut",
        }}
      >

      <div
        className="
          rounded-[32px]
          border
          border-border
          bg-card
          p-10
          shadow-xl
          transition-all
          duration-500
        "
      >

        <div className="flex items-start justify-between">

          <div>

            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-primary">
              {data.step}
            </span>

            <h3 className="mt-4 text-4xl font-bold text-foreground">
              {data.title}
            </h3>

          </div>

          <motion.div
  initial={{
    rotate: -20,
    opacity: 0,
  }}
  animate={{
    rotate: 0,
    opacity: 1,
  }}
  transition={{
    delay: 0.15,
    duration: 0.4,
  }}
>
  <Icon className="h-12 w-12 text-primary" />
</motion.div>

        </div>

        <p className="mt-8 text-lg leading-8 text-muted-foreground">
          {data.description}
        </p>

        <div className="mt-10 space-y-4">

          {data.points.map((point, index) => (

            <motion.div
  key={point}
  initial={{
    opacity: 0,
    x: -20,
  }}
  animate={{
    opacity: 1,
    x: 0,
  }}
  transition={{
    delay: 0.25 + index * 0.08,
  }}
  className="flex items-center gap-3"
>

              <Check className="h-5 w-5 text-primary" />

              <span className="text-foreground">
                {point}
              </span>

            </motion.div>

          ))}

        </div>

      </div>

          </motion.div>

    </AnimatePresence>

  </div>
  );
}