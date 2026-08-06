import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/shared/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import { Section } from "@/components/shared/section";

// // 👇 Add the services array here, outside the Hero function
// const services = [
//   "🌐 Web Development",
//   "🤖 AI Solutions",
//   "☁️ Cloud Services",
//   "🔒 Cyber Security",
// ];

export default function Hero() {
  return (
    <Section className="relative overflow-hidden bg-background">
      <Container>
        <div className="mx-auto max-w-4xl text-center">

          <Badge>Modern Technology Partner</Badge>

          <h1 className="mt-8 text-5xl font-bold leading-tight text-foreground lg:text-7xl">
            Building Digital
            <span className="block text-primary">Solutions</span>
            for Modern Businesses
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-muted-foreground">
            We help startups and businesses transform ideas into websites,
            software, AI solutions, cloud infrastructure, and digital products.
          </p>

          <div className="mt-10 flex justify-center gap-4 flex-wrap">
            <Button size="lg">
              <Link href="/contact">
                Book a Consultation
              </Link>
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>

            <Button variant="outline" size="lg">
              Explore Services
            </Button>
          </div>

          {/* 👇 Paste the service chips here */}
          {/* <div className="mt-16 flex flex-wrap items-center justify-center gap-4 border-y border-[#E1DCC9] py-8">
            {services.map((service) => (
              <div
                key={service}
                className="rounded-full border border-[#E1DCC9] bg-white px-6 py-3 text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-lg"
              >
                {service}
              </div>
            ))}
          </div> */}

        </div>
      </Container>
    </Section>
  );
}