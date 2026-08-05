import Hero from "@/components/sections/Hero";
import WhatWeBuild from "@/components/sections/what-we-build";
// import Technologies from "@/components/sections/technologies";
import Services from "@/components/sections/service";
import WhyChoose from "@/components/sections/why-choose";
import Process from "@/components/sections/process";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <WhatWeBuild/>
      <Services />
      {/* <Technologies /> */}
      <Process />
      <CTA />
      <WhyChoose/>
      
    </>
  );
}