import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getBlogPosts } from "@/lib/blog-store";
import { LiquidGlass } from "@/components/ui/liquid-glass";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowLeft, Clock, Calendar, User, BookOpen, CheckCircle, ArrowRight, Share2 } from "lucide-react";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const posts = getBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const posts = getBlogPosts();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Article Not Found | DWH Tech Solutions",
    };
  }

  return {
    title: `${post.title} | DWH Tech Solutions Engineering Blog`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const posts = getBlogPosts();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = posts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <main className="min-h-screen bg-background py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-6">
        
        {/* Back Navigation */}
        <Link
          href="/blog"
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "gap-2 text-muted-foreground hover:text-foreground mb-10 rounded-full"
          )}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Insights & Articles</span>
        </Link>

        {/* Metadata Badges */}
        <div className="flex flex-wrap items-center gap-3 mb-6 text-xs font-semibold">
          <span className="px-3.5 py-1 rounded-full bg-primary/10 text-primary uppercase tracking-wide">
            {post.category}
          </span>
          <span className="text-muted-foreground flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-primary" />
            {post.date}
          </span>
          <span className="text-muted-foreground flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-primary" />
            {post.readTime}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-tight">
          {post.title}
        </h1>

        {/* Author Bio Line */}
        <div className="mt-6 flex items-center justify-between pb-8 border-b border-border/40 text-sm">
          <div className="flex items-center gap-2.5 text-foreground font-medium">
            <User className="w-4 h-4 text-primary" />
            <span>Written by <strong className="font-semibold">{post.author}</strong></span>
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Share2 className="w-4 h-4" />
            <span>Technical Deep-Dive</span>
          </div>
        </div>

        {/* Intro Highlight Box */}
        <div className="mt-10 p-6 rounded-2xl bg-card border border-border/50 shadow-sm">
          <p className="text-lg leading-relaxed text-foreground font-medium italic">
            &quot;{post.content.intro}&quot;
          </p>
        </div>

        {/* Main Article Content Sections */}
        <div className="mt-12 space-y-10">
          {post.content.sections.map((section, idx) => (
            <div key={idx} className="space-y-4">
              <h2 className="text-2xl font-bold text-foreground tracking-tight">
                {section.heading}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground font-normal">
                {section.body}
              </p>
            </div>
          ))}
        </div>

        {/* Key Takeaways Card */}
        <LiquidGlass className="mt-14 p-8 rounded-3xl space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2.5">
            <BookOpen className="w-5 h-5" />
            Key Engineering Takeaways
          </h3>
          <ul className="space-y-3 pt-2">
            {post.content.takeaways.map((takeaway, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm font-medium text-foreground">
                <CheckCircle className="w-5 h-5 shrink-0 text-primary mt-0.5" />
                <span>{takeaway}</span>
              </li>
            ))}
          </ul>
        </LiquidGlass>

        {/* Related Posts Section */}
        {relatedPosts.length > 0 && (
          <div className="mt-20 pt-12 border-t border-border/40">
            <h3 className="text-xl font-bold text-foreground mb-8">
              More Engineering Articles
            </h3>
            <div className="grid gap-6 sm:grid-cols-2">
              {relatedPosts.map((relPost) => (
                <Link key={relPost.id} href={`/blog/${relPost.slug}`}>
                  <LiquidGlass className="p-6 rounded-2xl h-full flex flex-col justify-between group hover:border-primary/40 transition-all duration-300">
                    <div>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary uppercase">
                        {relPost.category}
                      </span>
                      <h4 className="mt-4 text-base font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {relPost.title}
                      </h4>
                      <p className="mt-2 text-xs text-muted-foreground line-clamp-2">
                        {relPost.excerpt}
                      </p>
                    </div>
                    <div className="mt-4 pt-4 border-t border-border/40 flex items-center justify-between text-xs text-primary font-medium">
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </LiquidGlass>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Call to Action Banner */}
        <div className="mt-16 p-10 rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/10 via-background to-primary/5 text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
            Have a Complex Software Project to Build?
          </h3>
          <p className="mt-3 text-sm text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Collaborate directly with our founding engineering team to design, build, and deploy high-performance web applications.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/contact"
              className={cn(buttonVariants({ variant: "default", size: "lg" }), "rounded-full px-8 gap-2")}
            >
              <span>Consult Our Founding Engineers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </main>
  );
}
