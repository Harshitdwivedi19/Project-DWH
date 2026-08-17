import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function CTA() {
  return (
    <section className="bg-background py-32 border-t border-border/40">
      <div className="mx-auto max-w-4xl px-6 text-center">

        <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Ready when you are.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
          Whether you&apos;re exploring a new idea, planning your next product,
          or looking for a reliable development partner,
          we&apos;d love to hear from you.
        </p>

        <div className="mt-10 flex justify-center">
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "default", size: "xl" })
            )}
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover/button:translate-x-1" />
          </Link>
        </div>

      </div>
    </section>
  );
}