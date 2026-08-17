"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Clock, Calendar, User, X, CheckCircle, BookOpen } from "lucide-react";
import Link from "next/link";

import { blogCategories, trendingBlogPosts, BlogPost } from "./BlogData";
import { LiquidGlass } from "@/components/ui/liquid-glass";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function BlogGrid() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [posts, setPosts] = useState<BlogPost[]>(trendingBlogPosts);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  useEffect(() => {
    fetch("/api/blog")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.posts) && data.posts.length > 0) {
          setPosts(data.posts);
        }
      })
      .catch((err) => console.error("Error fetching live blog posts:", err));
  }, []);

  const featuredPost = posts.find((p) => p.featured) || posts[0];
  const regularPosts = posts.filter((p) => !p.featured);

  const filteredPosts = activeCategory === "All"
    ? (posts.length > 1 ? regularPosts : posts)
    : posts.filter((p) => p.category === activeCategory);

  return (
    <section className="py-24 bg-background border-t border-border/40">
      <div className="mx-auto max-w-7xl px-6">
        
        {/* Featured Post Spotlight */}
        {featuredPost && activeCategory === "All" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16"
          >
            <LiquidGlass className="p-8 sm:p-12">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary text-primary-foreground uppercase tracking-wider">
                  FEATURED ARTICLE
                </span>
                <span className="text-xs text-muted-foreground font-medium flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-primary" />
                  {featuredPost.date}
                </span>
                <span className="text-xs text-muted-foreground font-medium flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-primary" />
                  {featuredPost.readTime}
                </span>
              </div>

              <h2 className="mt-6 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl lg:leading-tight">
                {featuredPost.title}
              </h2>

              <p className="mt-4 text-lg text-muted-foreground max-w-3xl leading-relaxed">
                {featuredPost.excerpt}
              </p>

              <div className="mt-8 flex items-center justify-between flex-wrap gap-4 pt-6 border-t border-border/40">
                <span className="text-sm font-medium text-foreground flex items-center gap-2">
                  <User className="h-4 w-4 text-primary" />
                  By {featuredPost.author}
                </span>

                <button
                  onClick={() => setSelectedPost(featuredPost)}
                  className={cn(
                    buttonVariants({ variant: "default", size: "default" }),
                    "group/btn gap-2 cursor-pointer rounded-full"
                  )}
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </button>
              </div>
            </LiquidGlass>
          </motion.div>
        )}

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {blogCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 cursor-pointer",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-md scale-105"
                    : "border border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-foreground"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Blog Grid */}
        <motion.div
          layout
          className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence>
            {filteredPosts.map((post) => (
              <motion.div
                key={post.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <LiquidGlass className="h-full p-8 flex flex-col justify-between group hover:border-primary/40 transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary uppercase">
                        {post.category}
                      </span>
                      <span>{post.readTime}</span>
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-border/40 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground font-medium">
                      {post.date}
                    </span>

                    <button
                      onClick={() => setSelectedPost(post)}
                      className={cn(
                        buttonVariants({ variant: "ghost", size: "sm" }),
                        "group/btn gap-1 text-primary hover:bg-primary/10 cursor-pointer rounded-full"
                      )}
                    >
                      <span>Read Article</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </button>
                  </div>
                </LiquidGlass>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Article Modal Reader */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-3xl border border-border bg-background p-6 sm:p-10 shadow-2xl"
            >
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-6 right-6 p-2 rounded-full border border-border bg-card text-foreground hover:bg-muted transition-colors cursor-pointer"
                aria-label="Close article"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-3 text-xs font-semibold text-primary">
                <span className="px-3 py-1 rounded-full bg-primary/10 uppercase tracking-wider">
                  {selectedPost.category}
                </span>
                <span>• {selectedPost.readTime}</span>
                <span>• {selectedPost.date}</span>
              </div>

              <h2 className="mt-4 text-3xl font-extrabold text-foreground sm:text-4xl leading-tight">
                {selectedPost.title}
              </h2>

              <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground font-medium">
                <User className="h-4 w-4 text-primary" />
                <span>Written by {selectedPost.author}</span>
              </div>

              <div className="mt-8 border-t border-border/40 pt-6 space-y-6">
                <p className="text-lg leading-relaxed text-foreground font-medium italic bg-card p-4 rounded-2xl border border-border/50">
                  &quot;{selectedPost.content.intro}&quot;
                </p>

                {selectedPost.content.sections.map((section, idx) => (
                  <div key={idx} className="space-y-2">
                    <h3 className="text-xl font-bold text-foreground">
                      {section.heading}
                    </h3>
                    <p className="text-base leading-relaxed text-muted-foreground">
                      {section.body}
                    </p>
                  </div>
                ))}

                {/* Key Takeaways */}
                <div className="mt-8 p-6 rounded-2xl bg-primary/5 border border-primary/20 space-y-3">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    Key Architectural Takeaways
                  </h4>
                  <ul className="space-y-2">
                    {selectedPost.content.takeaways.map((takeaway, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm font-medium text-foreground">
                        <CheckCircle className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Modal Footer CTA */}
              <div className="mt-10 pt-6 border-t border-border/40 flex items-center justify-between flex-wrap gap-4">
                <p className="text-xs text-muted-foreground">
                  Interested in applying these engineering practices to your business?
                </p>
                <Link
                  href="/contact"
                  onClick={() => setSelectedPost(null)}
                  className={cn(
                    buttonVariants({ variant: "default", size: "sm" }),
                    "gap-1 rounded-full"
                  )}
                >
                  <span>Book Engineering Consultation</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
