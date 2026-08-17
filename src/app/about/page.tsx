import PageHero from "@/components/pages/PageHero";
import OurStory from "@/components/pages/about/OurStory";
import CoreValues from "@/components/pages/about/CoreValues";
import CompanyTimeline from "@/components/pages/about/CompanyTimeline";
import CTA from "@/components/sections/CTA";

export const metadata = {
  title: "About Us | DWH Tech Solutions",
  description: "Learn about DWH Tech Solutions' software engineering team, philosophy, core values, and technological evolution.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="About DWH Tech Solutions"
        title="Engineered for performance. Built for long-term scale."
        description="We are a modern technology and software engineering collective creating digital products, cloud platforms, and intelligent automation systems for forward-thinking enterprises."
        primaryButton="Get in Touch"
        secondaryButton="Explore Services"
      />

      <OurStory />
      <CoreValues />
      <CompanyTimeline />
      <CTA />
    </>
  );
}