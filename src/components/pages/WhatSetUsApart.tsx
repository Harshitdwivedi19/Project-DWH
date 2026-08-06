"use client";

import { Sparkles } from "lucide-react";
import FeatureCard from "./FeatureCard";
import { features } from "./WhatSetUsApartData";

export default function WhatSetsUsApart() {
  return (
    <section className="py-32">

      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2">

            <Sparkles className="h-4 w-4 text-primary" />

            <span className="text-sm font-medium text-muted-foreground">
              WHAT SETS US APART
            </span>

          </div>

          <h2 className="mt-8 text-5xl font-bold text-foreground lg:text-6xl">
            More than a development team.
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-muted-foreground">
            We focus on building reliable, scalable and future-ready digital
            solutions while keeping communication simple and transparent
            throughout the entire journey.
          </p>

        </div>

        {/* Cards */}

        <div className="mt-24 grid gap-8 md:grid-cols-2">

  {features.map((feature) => (

    <FeatureCard
      key={feature.number}
      number={feature.number}
      title={feature.title}
      description={feature.description}
      icon={feature.icon}
    />

  ))}

</div>

      </div>

    </section>
  );
}