import PageHero from "@/components/pages/PageHero";
import FoundingOffer from "@/components/pages/portfolio/FoundingOffer";
import CTA from "@/components/sections/CTA";

export const metadata = {
  title: "Special Launch Offer | DWH Tech Solutions",
  description: "Exclusive founding client initiative offering a 35% discount, priority engineering, and 6 months free support for our first 3 clients.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        badge="Founding Client Initiative"
        title="Be one of our first 3 client partners."
        description="We are offering an exclusive launch partnership for our first 3 clients. Receive a 35% discount, direct line access to our senior architects, and 6 months free maintenance."
        primaryButton="Claim Founding Spot"
        secondaryButton="Explore Services"
      />

      <FoundingOffer />
      <CTA />
    </>
  );
}