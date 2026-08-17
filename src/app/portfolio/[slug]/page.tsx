import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getPortfolioProjects } from "@/lib/portfolio-store";
import { LiquidGlass } from "@/components/ui/liquid-glass";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowLeft, CheckCircle2, Sparkles, ArrowUpRight, ShieldCheck, Code2, Gauge } from "lucide-react";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const projects = getPortfolioProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const projects = getPortfolioProjects();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found | DWH Tech Solutions",
    };
  }

  return {
    title: `${project.title} — Case Study | DWH Tech Solutions`,
    description: project.description,
    openGraph: {
      title: `${project.title} — DWH Tech Solutions Case Study`,
      description: project.description,
      type: "article",
    },
  };
}

export default async function PortfolioCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const projects = getPortfolioProjects();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-6">
        
        {/* Back Navigation */}
        <Link
          href="/portfolio"
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "gap-2 text-muted-foreground hover:text-foreground mb-10 rounded-full"
          )}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </Link>

        {/* Header Badges */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <span className="text-xs font-semibold px-3.5 py-1 rounded-full bg-primary/10 text-primary uppercase tracking-wide">
            {project.category}
          </span>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground bg-accent/60 px-3.5 py-1 rounded-full border border-border/40">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>{project.status}</span>
          </div>
        </div>

        {/* Title & Description */}
        <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
          {project.title}
        </h1>

        <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
          {project.overview}
        </p>

        {/* Key Metrics Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {project.metrics.map((metric, idx) => (
            <LiquidGlass key={idx} className="p-6 rounded-2xl text-center">
              <div className="text-3xl font-extrabold text-primary">
                {metric.value}
              </div>
              <div className="mt-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                {metric.label}
              </div>
            </LiquidGlass>
          ))}
        </div>

        {/* Challenge & Solution Section */}
        <div className="mt-14 grid md:grid-cols-2 gap-8">
          <LiquidGlass className="p-8 rounded-3xl">
            <div className="flex items-center gap-3 text-destructive mb-4">
              <Code2 className="w-5 h-5" />
              <h3 className="text-xl font-bold text-foreground">Engineering Challenge</h3>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {project.challenge}
            </p>
          </LiquidGlass>

          <LiquidGlass className="p-8 rounded-3xl">
            <div className="flex items-center gap-3 text-emerald-500 mb-4">
              <Gauge className="w-5 h-5" />
              <h3 className="text-xl font-bold text-foreground">Our Technical Solution</h3>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {project.solution}
            </p>
          </LiquidGlass>
        </div>

        {/* Technical Architecture Highlights */}
        <div className="mt-14 space-y-6">
          <h3 className="text-2xl font-bold text-foreground flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-primary" />
            <span>Architecture & Implementation Highlights</span>
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            {project.highlights.map((highlight, idx) => (
              <LiquidGlass key={idx} className="p-5 rounded-2xl flex items-start gap-3.5">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm font-medium text-foreground">{highlight}</span>
              </LiquidGlass>
            ))}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="mt-14 p-8 rounded-3xl border border-border bg-card">
          <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            Technologies & Frameworks Used
          </h4>
          <div className="flex flex-wrap gap-2.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3.5 py-1.5 rounded-lg bg-primary/10 text-primary text-xs font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Call to Action */}
        <div className="mt-16 p-10 rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 via-background to-primary/5 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
            Build Your Platform with DWH Engineering
          </h3>
          <p className="mt-3 text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Claim one of our 3 Founding Client Launch spots and receive a 35% project discount with 100/100 performance guarantee.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className={cn(buttonVariants({ variant: "default", size: "lg" }), "rounded-full px-8")}
            >
              Start Your Project Inquiry
            </Link>
            {project.demoUrl && (
              <Link
                href={project.demoUrl}
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full px-8 gap-2")}
              >
                <span>Live Interactive Demo</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>

      </div>
    </main>
  );
}
