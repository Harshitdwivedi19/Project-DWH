import PageHero from "@/components/pages/PageHero";
import BlogGrid from "@/components/pages/blog/BlogGrid";
import CTA from "@/components/sections/CTA";

export const metadata = {
  title: "Engineering Blog & Insights | DWH Tech Solutions",
  description: "Read articles and technical insights on Next.js, AI automation, cloud architecture, and modern software development from DWH Tech Solutions.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        badge="Engineering Insights & Blog"
        title="Perspectives on technology, AI, and software architecture."
        description="Deep dives into Next.js performance, generative AI automation, microservice reliability, and modern software engineering practices."
        primaryButton="Get in Touch"
        secondaryButton="Explore Services"
      />

      <BlogGrid />
      <CTA />
    </>
  );
}