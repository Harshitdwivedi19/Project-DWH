"use client";

import { useEffect, useState } from "react";
import { Sparkles, Gift, ShieldCheck, Zap, ArrowRight, Flame } from "lucide-react";
import Link from "next/link";

import { LiquidGlass } from "@/components/ui/liquid-glass";
import { buttonVariants } from "@/components/ui/button";
import { GlowText } from "@/components/shared/glow-text";
import { cn } from "@/lib/utils";
import { FoundingSpot } from "@/lib/inquiry-store";

const foundingPerks = [
  {
    icon: Gift,
    title: "35% Launch Discount",
    description: "Receive a direct 35% discount on custom web apps, AI automation, and cloud engineering packages.",
  },
  {
    icon: Zap,
    title: "Priority 1-on-1 Engineering",
    description: "Direct line of communication with our senior software architects throughout the build.",
  },
  {
    icon: ShieldCheck,
    title: "6 Months Free Maintenance",
    description: "Full post-launch monitoring, security updates, and infrastructure support included at no extra cost.",
  },
  {
    icon: Sparkles,
    title: "Zero Tech Debt Guarantee",
    description: "Built on Next.js 16, React 19, strict TypeScript, and 100/100 Core Web Vitals performance standards.",
  },
];

export default function FoundingOffer() {
  const [spots, setSpots] = useState<FoundingSpot[]>([
    { id: "spot-01", name: "Spot 01", status: "Available", perks: "", updatedAt: "" },
    { id: "spot-02", name: "Spot 02", status: "Available", perks: "", updatedAt: "" },
    { id: "spot-03", name: "Spot 03", status: "Available", perks: "", updatedAt: "" },
  ]);

  useEffect(() => {
    fetch("/api/admin/spots")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.spots) && data.spots.length > 0) {
          setSpots(data.spots);
        }
      })
      .catch((err) => console.error("Error fetching live spots:", err));
  }, []);

  const availableCount = spots.filter((s) => s.status === "Available").length;

  return (
    <section className="py-24 lg:py-32 bg-background border-t border-border/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* Urgent Announcement Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-primary/30 bg-primary/10 px-6 py-2.5 text-sm font-semibold text-primary">
            <Flame className="h-4.5 w-4.5 shrink-0 animate-pulse text-amber-500" />
            <span>FOUNDING CLIENT INITIATIVE — {availableCount} OF 3 SPOTS REMAINING</span>
          </div>

          <h2 className="mt-6 text-4xl font-extrabold text-foreground sm:text-5xl lg:text-6xl tracking-tight leading-tight">
            <GlowText>Founding Client Launch Offer</GlowText>
          </h2>

          <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted-foreground max-w-2xl mx-auto">
            We are accepting 3 founding client launch partners. Partner directly with our lead architects to engineer your digital platform with exclusive perks.
          </p>
        </div>

        {/* Spots Telemetry Cards */}
        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {spots.map((spot, idx) => (
            <LiquidGlass
              key={spot.id}
              className="p-8 rounded-3xl text-center flex flex-col justify-between group hover:border-primary/40 transition-all duration-300"
            >
              <div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary uppercase">
                  Spot {idx + 1} of 3
                </span>

                <h3 className="mt-6 text-3xl font-extrabold text-foreground tracking-tight">
                  {spot.name}
                </h3>

                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full border border-border/40">
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      spot.status === "Available" && "bg-emerald-400 animate-ping",
                      spot.status === "Reserved" && "bg-amber-400",
                      spot.status === "Claimed" && "bg-slate-500"
                    )}
                  />
                  <span
                    className={cn(
                      spot.status === "Available" && "text-emerald-500",
                      spot.status === "Reserved" && "text-amber-500",
                      spot.status === "Claimed" && "text-muted-foreground"
                    )}
                  >
                    {spot.status.toUpperCase()}
                  </span>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border/40">
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({
                      variant: spot.status === "Available" ? "default" : "outline",
                      size: "sm",
                    }),
                    "w-full rounded-full gap-1.5"
                  )}
                >
                  <span>{spot.status === "Available" ? "Claim Spot" : "Inquire Launch"}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </LiquidGlass>
          ))}
        </div>

        {/* Founding Perks Grid */}
        <div className="mt-20 grid gap-8 md:grid-cols-2">
          {foundingPerks.map((perk, idx) => {
            const Icon = perk.icon;
            return (
              <LiquidGlass
                key={idx}
                className="p-8 rounded-3xl flex items-start gap-5 hover:border-primary/40 transition-all duration-300"
              >
                <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-foreground">
                    {perk.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {perk.description}
                  </p>
                </div>
              </LiquidGlass>
            );
          })}
        </div>

      </div>
    </section>
  );
}
