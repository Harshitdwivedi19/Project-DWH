import fs from "fs";
import path from "path";
import { PortfolioProject } from "@/components/pages/portfolio/PortfolioData";
import { prisma, hasDatabaseUrl } from "./db";

const PORTFOLIO_FILE = path.join(process.cwd(), "data", "portfolio.json");

function ensureDataDir() {
  const dir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

/**
 * Get all portfolio projects dynamically
 */
export function getPortfolioProjects(): PortfolioProject[] {
  try {
    ensureDataDir();
    if (!fs.existsSync(PORTFOLIO_FILE)) {
      return [];
    }
    const data = fs.readFileSync(PORTFOLIO_FILE, "utf8");
    return JSON.parse(data) as PortfolioProject[];
  } catch (error) {
    console.error("[Portfolio Store Error]: Failed to read portfolio projects:", error);
    return [];
  }
}

/**
 * Save / Add / Update portfolio project
 */
export function savePortfolioProject(
  projectData: Omit<PortfolioProject, "id"> & { id?: string }
): PortfolioProject {
  ensureDataDir();
  const projects = getPortfolioProjects();

  const id = projectData.id || `proj-${Date.now()}`;
  const slug = projectData.slug || projectData.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

  const newProject: PortfolioProject = {
    ...projectData,
    id,
    slug,
  };

  const existingIndex = projects.findIndex((p) => p.id === id);
  if (existingIndex >= 0) {
    projects[existingIndex] = newProject;
  } else {
    projects.unshift(newProject);
  }

  try {
    fs.writeFileSync(PORTFOLIO_FILE, JSON.stringify(projects, null, 2), "utf8");
  } catch (error) {
    console.error("[Portfolio Store Error]: Failed to save portfolio project:", error);
  }

  // Also sync to Prisma PostgreSQL if configured
  if (hasDatabaseUrl) {
    const techStackStr = Array.isArray(newProject.techStack) ? newProject.techStack.join(", ") : String(newProject.techStack || "");
    const highlightsStr = Array.isArray(newProject.highlights) ? newProject.highlights.join("; ") : String(newProject.highlights || "");
    const metricsStr = Array.isArray(newProject.metrics) ? newProject.metrics.map((m) => `${m.label}:${m.value}`).join("; ") : String(newProject.metrics || "");

    prisma.portfolioProject.upsert({
      where: { id },
      update: {
        title: newProject.title,
        slug: newProject.slug,
        category: newProject.category,
        tag: newProject.tag,
        status: newProject.status,
        description: newProject.description,
        overview: newProject.overview,
        challenge: newProject.challenge,
        solution: newProject.solution,
        techStack: techStackStr,
        highlights: highlightsStr,
        metrics: metricsStr,
        demoUrl: newProject.demoUrl || "/",
      },
      create: {
        id: newProject.id,
        title: newProject.title,
        slug: newProject.slug,
        category: newProject.category,
        tag: newProject.tag,
        status: newProject.status,
        description: newProject.description,
        overview: newProject.overview,
        challenge: newProject.challenge,
        solution: newProject.solution,
        techStack: techStackStr,
        highlights: highlightsStr,
        metrics: metricsStr,
        demoUrl: newProject.demoUrl || "/",
      },
    }).catch((err) => console.error("Prisma Portfolio Upsert Error:", err));
  }

  return newProject;
}

/**
 * Delete portfolio project by ID
 */
export function deletePortfolioProject(id: string): boolean {
  ensureDataDir();
  const projects = getPortfolioProjects();
  const filtered = projects.filter((p) => p.id !== id);

  if (filtered.length === projects.length) return false;

  try {
    fs.writeFileSync(PORTFOLIO_FILE, JSON.stringify(filtered, null, 2), "utf8");
  } catch (error) {
    console.error("[Portfolio Store Error]: Failed to delete portfolio project:", error);
  }

  if (hasDatabaseUrl) {
    prisma.portfolioProject.delete({ where: { id } }).catch((err) => console.error("Prisma Portfolio Delete Error:", err));
  }

  return true;
}
