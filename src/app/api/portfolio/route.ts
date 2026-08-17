import { NextResponse } from "next/server";
import { verifyAdminRequest } from "@/lib/admin-auth";
import { getPortfolioProjects, savePortfolioProject, deletePortfolioProject } from "@/lib/portfolio-store";

// GET: Retrieve all portfolio projects
export async function GET() {
  const projects = getPortfolioProjects();
  return NextResponse.json({ success: true, projects });
}

// POST / PATCH: Add or update portfolio project (Protected by Admin Auth)
export async function POST(request: Request) {
  const isAuthenticated = await verifyAdminRequest(request);
  if (!isAuthenticated) {
    return NextResponse.json(
      { success: false, message: "Unauthorized. Admin session required." },
      { status: 401 }
    );
  }

  try {
    const projectData = await request.json();
    if (!projectData.title || !projectData.category || !projectData.description) {
      return NextResponse.json(
        { success: false, message: "Title, category, and description are required." },
        { status: 400 }
      );
    }

    const saved = savePortfolioProject(projectData);
    return NextResponse.json({ success: true, project: saved });
  } catch (error) {
    console.error("[Portfolio API Error]:", error);
    return NextResponse.json(
      { success: false, message: "Failed to save portfolio project." },
      { status: 500 }
    );
  }
}

// DELETE: Remove portfolio project (Protected by Admin Auth)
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
        { success: false, message: "Project ID is required." },
        { status: 400 }
      );
    }

    const success = deletePortfolioProject(id);
    return NextResponse.json({ success });
  } catch (error) {
    console.error("[Portfolio API Delete Error]:", error);
    return NextResponse.json(
      { success: false, message: "Failed to delete portfolio project." },
      { status: 500 }
    );
  }
}
