"use client";

import { journeyData } from "../journeyData";
import JourneyPod from "../JourneyPod";
import { motion } from "framer-motion";

interface JourneyTimelineProps {
  activeStep: number;
  setActiveStep: (step: number) => void;
}

export default function JourneyTimeline({
  activeStep,
  setActiveStep,
}: JourneyTimelineProps) {
  return (
    <div className="mx-auto max-w-6xl px-6">

      <div className="relative">

        {/* Road */}

        <div
  className="
    absolute
    left-0
    right-0
    top-2.5
    h-[3px]
    overflow-hidden
    rounded-full
    bg-border
  "
>

  {/* Completed Progress */}

  <motion.div
  className="h-full rounded-full bg-primary"
  animate={{
    width: `${(activeStep / (journeyData.length - 1)) * 100}%`,
  }}
  transition={{
    type: "spring",
    stiffness: 120,
    damping: 22,
  }}
/>

</div>
        {/* Stations */}

        <div className="relative flex justify-between">

          {journeyData.map((step, index) => (

            <motion.button
            whileHover={{
  y: -4,
}}

whileTap={{
  scale: 0.95,
}}
              key={step.id}
              onClick={() => setActiveStep(index)}
              className="group flex flex-col items-center"
            >

              <div
  className={`
    relative
    h-5
    w-5
    rounded-full
    border-2
    transition-all
    duration-500
    ease-out

    ${
      activeStep === index
        ? `
          scale-150
          border-primary
          bg-primary
          shadow-lg
          dark:shadow-[0_0_25px_rgba(225,220,201,0.18)]
        `
        : index < activeStep
        ? `
          border-primary
          bg-primary
        `
        : `
          border-border
          bg-background
        `
    }
  `}
>
  {activeStep === index && (
    <span
      className="
        absolute
        inset-0
        animate-ping
        rounded-full
        bg-primary/30
      "
    />
  )}
</div>

              <motion.span
  animate={{
    opacity: activeStep === index ? 1 : 0.65,
  }}
  transition={{
    duration: 0.3,
  }}
  className={`
                  mt-4
                  text-sm
                  transition-colors

                  ${
                    activeStep === index
                      ? "text-primary font-semibold"
                      : "text-muted-foreground"
                  }
                `}
              >
                {step.title}
              </motion.span>

            </motion.button>

          ))}

        </div>

        {/* Journey Pod */}

        <motion.div
  className="absolute -top-8"
  animate={{
    left: `calc(${(activeStep / (journeyData.length - 1)) * 100}% - 16px)`,
  }}
  transition={{
    type: "spring",
    stiffness: 160,
    damping: 20,
    mass: 0.7,
  }}
>
          <JourneyPod />
        </motion.div>

      </div>

    </div>
  );
}