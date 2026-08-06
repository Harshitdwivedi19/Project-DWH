"use client";

import { useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";

import JourneyTimeline from "./components/JourneyTimeline";
import JourneyCard from "./components/JourneyCard";
import { journeyData } from "./journeyData";

export default function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null);

  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start center", "end center"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const step = Math.min(
      journeyData.length - 1,
      Math.floor(latest * journeyData.length)
    );

    setActiveStep(step);
  });

  return (
    <section
      ref={sectionRef}
      className="relative h-[300vh] bg-background"
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center">

        {/* Header */}

        <div className="mx-auto max-w-4xl text-center">

          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">
            FROM VISION TO REALITY
          </p>

          <h2 className="mt-6 text-6xl font-bold text-foreground">
            Every project is a journey.
          </h2>

          <p className="mt-6 text-lg text-muted-foreground">
            Watch your product move through every stage of our development
            process.
          </p>

        </div>

        {/* Timeline */}

        <div className="mt-20">

          <JourneyTimeline
            activeStep={activeStep}
            setActiveStep={setActiveStep}
          />

        </div>

        {/* Card */}

        <div className="mt-16">

          <JourneyCard
            data={journeyData[activeStep]}
          />

        </div>

      </div>
    </section>
  );
}