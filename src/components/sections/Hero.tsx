import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/shared/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";
import { GlowText } from "@/components/shared/glow-text";
import { cn } from "@/lib/utils";

export default function Hero() {
  return (
    <Section className="relative overflow-hidden bg-background pt-36 pb-20">
      <Container>
        <div className="mx-auto max-w-4xl text-center">

          <Badge>Modern Technology Partner</Badge>

          <h1 className="mt-8 text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-7xl">
            <GlowText>Building Digital Solutions for Modern Businesses</GlowText>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-muted-foreground">
            We help startups and businesses transform ideas into websites,
            software, AI solutions, cloud infrastructure, and digital products.
          </p>

          <div className="mt-10 flex items-center justify-center gap-4 flex-wrap">
            <Link
              href="/contact"
              className={cn(buttonVariants({ variant: "default", size: "lg" }))}
            >
              <span>Book a Consultation</span>
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover/button:translate-x-1" />
            </Link>

            <Link
              href="/services"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              <span>Explore Services</span>
            </Link>
          </div>

        </div>
      </Container>
    </Section>
  );
}