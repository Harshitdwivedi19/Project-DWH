import { NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/admin-auth";
import { getBlogPosts, saveBlogPost, deleteBlogPost } from "@/lib/blog-store";

// GET: Retrieve all blog posts
export async function GET() {
  const posts = getBlogPosts();
  return NextResponse.json({ success: true, posts });
}

// POST / PATCH: Add or update blog post (Protected by Admin Auth)
export async function POST(request: Request) {
  const isAuthenticated = await verifyAdminRequest(request);
  if (!isAuthenticated) {
    return NextResponse.json(
      { success: false, message: "Unauthorized. Admin session required." },
      { status: 401 }
    );
  }

  try {
    const postData = await request.json();
    if (!postData.title || !postData.category || !postData.excerpt) {
      return NextResponse.json(
        { success: false, message: "Title, category, and excerpt are required." },
        { status: 400 }
      );
    }

    const saved = saveBlogPost(postData);
    return NextResponse.json({ success: true, post: saved });
  } catch (error) {
    console.error("[Blog API Error]:", error);
    return NextResponse.json(
      { success: false, message: "Failed to save blog post." },
      { status: 500 }
    );
  }
}

// DELETE: Remove blog post (Protected by Admin Auth)
export async function DELETE(request: Request) {
  const isAuthenticated = await verifyAdminRequest(request);
  if (!isAuthenticated) {
    return NextResponse.json(
      { success: false, message: "Unauthorized. Admin session required." },
      { status: 401 }
    );
  }

  try {
    const { id } = await request.json();
    if (!id) {
      return NextResponse.json(
        { success: false, message: "Post ID is required." },
        { status: 400 }
      );
    }

    const success = deleteBlogPost(id);
    return NextResponse.json({ success });
  } catch (error) {
    console.error("[Blog API Delete Error]:", error);
    return NextResponse.json(
      { success: false, message: "Failed to delete blog post." },
      { status: 500 }
    );
  }
}
