import PageHero from "@/components/pages/PageHero";
import ServicesGrid from "@/components/pages/ServicesGrid";
import JourneySection from "@/components/pages/journey/JourneySection";
import WhatSetsUsApart from "@/components/pages/WhatSetUsApart";
import CTA from "@/components/sections/CTA";

export const metadata = {
  title: "Our Technology Services | DWH Tech Solutions",
  description: "Explore DWH Tech Solutions' services including custom software development, AI automation, cloud infrastructure, and modern web applications.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        badge="Our Technology Services"
        title="Technology solutions built for modern businesses."
        description="From websites and custom software to AI-powered automation, we design, develop, and deliver digital solutions that help businesses scale."
        primaryButton="Book a Consultation"
        secondaryButton="View Portfolio"
      />

      <ServicesGrid />
      <JourneySection />
      <WhatSetsUsApart />
      <CTA />
    </>
  );
}