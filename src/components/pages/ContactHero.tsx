import { MessageCircle } from "lucide-react";

import { Badge } from "@/components/shared/badge";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";

export default function ContactHero() {
  return (
    <Section className="bg-background">

      <Container>

        <div className="mx-auto max-w-4xl text-center">

          <Badge className="gap-2">

            <MessageCircle className="h-4 w-4" />

            GET IN TOUCH

          </Badge>

          <h1 className="mt-8 text-5xl font-bold leading-tight text-foreground lg:text-7xl">
            Let&apos;s Build Something
            <span className="block text-primary">
              Great Together.
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-muted-foreground">
            Whether you&apos;re planning a website, custom software,
            AI-powered solutions, cloud infrastructure, or intelligent
            chatbot automation, we&apos;d love to hear about your project.
          </p>

        </div>

      </Container>

    </Section>
  );
}