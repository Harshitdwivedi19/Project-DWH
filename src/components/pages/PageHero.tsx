import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/shared/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { GlowText } from "@/components/shared/glow-text";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  badge: string;
  title: string;
  description: string;
  primaryButton: string;
  secondaryButton: string;
}

export default function PageHero({
  badge,
  title,
  description,
  primaryButton,
  secondaryButton,
}: PageHeroProps) {
  return (
    <Section className="bg-background pt-40 pb-16">
      <Container>
        <div className="mx-auto max-w-4xl text-center">

          <Badge>{badge}</Badge>

          <h1 className="mt-8 text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-7xl">
            <GlowText>{title}</GlowText>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-muted-foreground">
            {description}
          </p>

          <div className="mt-10 flex flex-wrap justify-center items-center gap-4">
            <Link
              href="/contact"
              className={cn(buttonVariants({ variant: "default", size: "lg" }))}
            >
              <span>{primaryButton}</span>
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover/button:translate-x-1" />
            </Link>

            <Link
              href="/portfolio"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              <span>{secondaryButton}</span>
            </Link>
          </div>

        </div>
      </Container>
    </Section>
  );
}