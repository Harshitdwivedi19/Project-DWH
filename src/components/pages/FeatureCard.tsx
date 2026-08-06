"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface FeatureCardProps {
  number: string;
  title: string;
  description: string;
  icon: React.ElementType;
}

export default function FeatureCard({
  number,
  title,
  description,
  icon: Icon,
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
      }}
      whileHover={{
        y: -8,
      }}
      className="
        group
        relative
        overflow-hidden
        rounded-[32px]
        border
        border-border
        bg-white
        dark:bg-[#0D0D0D]
        p-10
        transition-all
        duration-500
        hover:border-primary/40
        hover:shadow-2xl
      "
    >
      {/* Background Number */}

      <span
        className="
          absolute
          right-6
          top-4
          text-[96px]
          font-bold
          leading-none
          text-primary/5
          select-none
        "
      >
        {number}
      </span>

      {/* Icon */}

      <motion.div
        whileHover={{
          rotate: -8,
          scale: 1.05,
        }}
        transition={{
          duration: 0.3,
        }}
        className="
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-2xl
          bg-primary/10
        "
      >
        <Icon className="h-8 w-8 text-primary" />
      </motion.div>

      {/* Title */}

      <h3
        className="
          mt-10
          text-2xl
          font-semibold
          text-foreground
        "
      >
        {title}
      </h3>

      {/* Description */}

      <p
        className="
          mt-5
          leading-8
          text-muted-foreground
        "
      >
        {description}
      </p>

      {/* Bottom */}

      <div
        className="
          mt-10
          flex
          items-center
          justify-between
          border-t
          border-border
          pt-6
        "
      >
        <span
          className="
            text-sm
            font-medium
            text-muted-foreground
          "
        >
          Learn More
        </span>

        <ArrowUpRight
          className="
            h-6
            w-6
            text-primary
            transition-transform
            duration-300
            group-hover:translate-x-1
            group-hover:-translate-y-1
          "
        />
      </div>
    </motion.div>
  );
}