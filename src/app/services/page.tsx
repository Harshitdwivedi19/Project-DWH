import PageHero from "@/components/pages/PageHero";
import ServicesGrid from "@/components/pages/ServicesGrid";
// import ProcessSlider from "@/components/pages/ProcessSlider";
import JourneySection from "@/components/pages/journey/JourneySection";
import WhatSetsUsApart from "@/components/pages/WhatSetUsApart";
export default function ServicesPage() {
  return (
    <>
      <PageHero
        badge="Our Services"
        title="Technology solutions built for modern businesses."
        description="From websites and custom software to AI-powered automation, we design, develop, and deliver digital solutions that help businesses grow with confidence."
        primaryButton="Book Free Consultation"
        secondaryButton="View Portfolio"
      />

      <ServicesGrid />
      <JourneySection />
      <WhatSetsUsApart />

      {/* Next sections */}
    </>
  );
}