import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/shared/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";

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
    <Section className="bg-background pt-40">
      <Container>
        <div className="mx-auto max-w-4xl text-center">

          <Badge>{badge}</Badge>

          <h1 className="mt-8 text-5xl font-bold leading-tight text-foreground lg:text-7xl">
            {title}
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-muted-foreground">
            {description}
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            
              <Button size="lg">
                <Link href="/contact">
                {primaryButton}
                <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            

            <Link href="/portfolio">
              <Button variant="outline" size="lg">
                {secondaryButton}
              </Button>
            </Link>

          </div>

        </div>
      </Container>
    </Section>
  );
}