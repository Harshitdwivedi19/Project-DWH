import fs from "fs";
import path from "path";
import { BlogPost } from "@/components/pages/blog/BlogData";
import { prisma, hasDatabaseUrl } from "./db";

const BLOG_FILE = path.join(process.cwd(), "data", "blog.json");

function ensureDataDir() {
  const dir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

/**
 * Get all blog posts dynamically
 */
export function getBlogPosts(): BlogPost[] {
  try {
    ensureDataDir();
    if (!fs.existsSync(BLOG_FILE)) {
      return [];
    }
    const data = fs.readFileSync(BLOG_FILE, "utf8");
    return JSON.parse(data) as BlogPost[];
  } catch (error) {
    console.error("[Blog Store Error]: Failed to read blog posts:", error);
    return [];
  }
}

/**
 * Save / Add / Update blog post
 */
export function saveBlogPost(
  postData: Omit<BlogPost, "id"> & { id?: string }
): BlogPost {
  ensureDataDir();
  const posts = getBlogPosts();

  const id = postData.id || `blog-${Date.now()}`;
  const slug = postData.slug || postData.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  const newPost: BlogPost = {
    ...postData,
    id,
    slug,
  };

  const existingIndex = posts.findIndex((p) => p.id === id);
  if (existingIndex >= 0) {
    posts[existingIndex] = newPost;
  } else {
    posts.unshift(newPost);
  }

  try {
    fs.writeFileSync(BLOG_FILE, JSON.stringify(posts, null, 2), "utf8");
  } catch (error) {
    console.error("[Blog Store Error]: Failed to save blog post:", error);
  }

  // Also sync to Prisma PostgreSQL if configured
  if (hasDatabaseUrl) {
    const intro = newPost.content?.intro || "";
    const section1Heading = newPost.content?.sections?.[0]?.heading || "";
    const section1Body = newPost.content?.sections?.[0]?.body || "";
    const takeaways = Array.isArray(newPost.content?.takeaways) ? newPost.content.takeaways.join("; ") : "";

    prisma.blogPost.upsert({
      where: { id },
      update: {
        title: newPost.title,
        slug: newPost.slug,
        category: newPost.category,
        excerpt: newPost.excerpt,
        readTime: newPost.readTime,
        author: newPost.author,
        intro,
        section1Heading,
        section1Body,
        takeaways,
      },
      create: {
        id: newPost.id,
        title: newPost.title,
        slug: newPost.slug,
        category: newPost.category,
        excerpt: newPost.excerpt,
        readTime: newPost.readTime,
        author: newPost.author,
        intro,
        section1Heading,
        section1Body,
        takeaways,
      },
    }).catch((err) => console.error("Prisma Blog Upsert Error:", err));
  }

  return newPost;
}

/**
 * Delete blog post by ID
 */
export function deleteBlogPost(id: string): boolean {
  ensureDataDir();
  const posts = getBlogPosts();
  const filtered = posts.filter((p) => p.id !== id);

  if (filtered.length === posts.length) return false;

  try {
    fs.writeFileSync(BLOG_FILE, JSON.stringify(filtered, null, 2), "utf8");
  } catch (error) {
    console.error("[Blog Store Error]: Failed to delete blog post:", error);
  }

  if (hasDatabaseUrl) {
    prisma.blogPost.delete({ where: { id } }).catch((err) => console.error("Prisma Blog Delete Error:", err));
  }

  return true;
}
