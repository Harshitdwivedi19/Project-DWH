"use client";

import { cn } from "@/lib/utils";

interface GlowTextProps {
  children: string;
  className?: string;
}

export function GlowText({ children, className }: GlowTextProps) {
  if (typeof children !== "string") {
    return <span className={className}>{children}</span>;
  }

  const words = children.split(" ");

  return (
    <span className={cn("inline-block", className)}>
      {words.map((word, wIdx) => (
        <span key={wIdx} className="inline-block whitespace-nowrap">
          {word.split("").map((char, cIdx) => (
            <span
              key={cIdx}
              className="glow-char cursor-default inline-block"
            >
              {char}
            </span>
          ))}
          {wIdx < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}
