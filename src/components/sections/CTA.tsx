import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function CTA() {
  return (
    <section className="bg-background py-32">
      <div className="mx-auto max-w-4xl px-6 text-center">

        <h2 className="text-5xl font-bold tracking-tight text-foreground">
          Ready when you are.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
          Whether you're exploring a new idea, planning your next product,
          or looking for a reliable development partner,
          we'd love to hear from you.
        </p>

        <div className="mt-10 flex justify-center">

            <Link href="/contact">
  <Button
    className="
  group
  h-14
  rounded-full
  px-8
  bg-primary
  text-primary-foreground
  transition-all
  duration-300
  hover:bg-primary/90
  hover:-translate-y-0.5
"
  >
    Let's Talk
    <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
  </Button>
</Link>
          
        </div>

      </div>
    </section>
  );
}