import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/shared/container";

export default function Hero() {
  return (
    <section className="dwh-editorial-hero relative overflow-hidden border-b border-border">
      <Container>
        <div className="grid items-center gap-14 py-24 pt-40 lg:grid-cols-[1.2fr_0.8fr] lg:py-40">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-muted-foreground">DWH Tech Solutions / Independent technology studio</p>
            <h1 className="mt-7 max-w-3xl text-[clamp(3rem,6vw,6rem)] leading-[1.04] tracking-[-0.045em] text-foreground">
              Technology, <em className="font-normal">thoughtfully</em> built.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">We design and develop websites, business software and digital products with care for the details that make them work.</p>
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <Link href="/contact" className="dwh-primary-link">Discuss your project <ArrowRight size={18} aria-hidden="true" /></Link>
              <Link href="/services" className="border-b border-current pb-1 text-sm font-medium">Explore our services</Link>
            </div>
          </div>
          <div aria-hidden="true" className="dwh-hero-art relative flex min-h-72 items-center justify-center overflow-hidden lg:min-h-[420px]">
            <svg viewBox="0 0 400 400" className="w-full max-w-[380px]" fill="none">
              <circle cx="200" cy="200" r="145" stroke="currentColor" strokeOpacity=".25"/>
              <circle cx="200" cy="200" r="108" stroke="currentColor" strokeOpacity=".4"/>
              <ellipse cx="200" cy="200" rx="145" ry="54" transform="rotate(-42 200 200)" stroke="currentColor" strokeOpacity=".65"/>
              <ellipse cx="200" cy="200" rx="145" ry="54" transform="rotate(42 200 200)" stroke="currentColor" strokeOpacity=".45"/>
              <path d="M200 55V345M55 200H345" stroke="currentColor" strokeOpacity=".18"/>
              <circle cx="200" cy="200" r="5" fill="currentColor"/>
            </svg>
            <span className="absolute bottom-6 left-6 text-[10px] uppercase tracking-[.22em]">Design / Engineering / Systems</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
