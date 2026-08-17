"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Users,
  Sparkles,
  Search,
  Filter,
  LogOut,
  Mail,
  Building,
  RefreshCw,
  X,
  Plus,
  Trash2,
  Briefcase,
  BookOpen,
  UserCheck,
  UserX,
  UserPlus,
  Shield,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Menu,
  ChevronRight,
  LayoutDashboard,
  FileText,
  Sliders,
  KeyRound,
  PanelLeftClose,
  PanelLeftOpen,
  ArrowRight,
  Zap,
  Activity,
  BarChart3,
  Lock,
} from "lucide-react";
import { LeadInquiry, FoundingSpot } from "@/lib/inquiry-store";
import { PortfolioProject } from "@/components/pages/portfolio/PortfolioData";
import { BlogPost } from "@/components/pages/blog/BlogData";
import { PublicEmployeeAccount } from "@/lib/employee-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { LiquidGlass } from "@/components/ui/liquid-glass";
import { cn } from "@/lib/utils";

interface AdminDashboardProps {
  initialInquiries: LeadInquiry[];
  initialSpots: FoundingSpot[];
}

export default function AdminDashboard({
  initialInquiries,
  initialSpots,
}: AdminDashboardProps) {
  const router = useRouter();

  // Sidebar Collapsible Control with LocalStorage Persistence
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  useEffect(() => {
    const saved = localStorage.getItem("admin_sidebar_collapsed");
    if (saved !== null) {
      setSidebarCollapsed(saved === "true");
    }
  }, []);

  const toggleSidebar = () => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem("admin_sidebar_collapsed", String(next));
      return next;
    });
  };

  const [activeTab, setActiveTab] = useState<
    "telemetry" | "inquiries" | "spots" | "employees" | "portfolio" | "blog"
  >("telemetry");

  const [inquiries, setInquiries] = useState<LeadInquiry[]>(initialInquiries);
  const [spots, setSpots] = useState<FoundingSpot[]>(initialSpots);
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [employees, setEmployees] = useState<PublicEmployeeAccount[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Filters & Search
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedInquiry, setSelectedInquiry] = useState<LeadInquiry | null>(null);

  // New Project Form State
  const [showProjectModal, setShowProjectModal] = useState(false);
  const [editingProject, setEditingProject] = useState<PortfolioProject | null>(null);
  const [projectForm, setProjectForm] = useState({
    title: "",
    category: "Design System",
    tag: "Internal Build",
    status: "Live Prototype",
    description: "",
    overview: "",
    challenge: "",
    solution: "",
    techStack: "Next.js 16, React 19, TypeScript",
    highlights: "100/100 Core Web Vitals, Responsive Design",
    metrics: "Overhead:<2ms; Score:100/100",
    demoUrl: "/",
  });

  // New Blog Form State
  const [showBlogModal, setShowBlogModal] = useState(false);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
  const [blogForm, setBlogForm] = useState({
    title: "",
    category: "Engineering",
    excerpt: "",
    readTime: "5 min read",
    author: "DWH Engineering Team",
    intro: "",
    section1Heading: "",
    section1Body: "",
    takeaways: "Default to Pure Server Components; Enforce Strict TypeScript",
  });

  const handleDeleteProject = async (id: string) => {
    if (!confirm("Are you sure you want to delete this portfolio project?")) return;
    try {
      const res = await fetch("/api/portfolio", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (data.success) {
        setProjects((prev) => prev.filter((p) => p.id !== id));
      }
    } catch (err) {
      console.error("Failed to delete portfolio project:", err);
    }
  };

  const handleDeleteBlog = async (id: string) => {
    if (!confirm("Are you sure you want to delete this blog post?")) return;
    try {
      const res = await fetch("/api/blog", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (data.success) {
        setPosts((prev) => prev.filter((p) => p.id !== id));
      }
    } catch (err) {
      console.error("Failed to delete blog post:", err);
    }
  };

  // Password Reset Modal State
  const [resetTargetEmployee, setResetTargetEmployee] = useState<PublicEmployeeAccount | null>(null);
  const [newResetPassword, setNewResetPassword] = useState("");
  const [resetFeedback, setResetFeedback] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  // Change Own Password Modal State
  const [showChangeOwnPassModal, setShowChangeOwnPassModal] = useState(false);
  const [ownEmail, setOwnEmail] = useState("");
  const [ownOldPassword, setOwnOldPassword] = useState("");
  const [ownNewPassword, setOwnNewPassword] = useState("");
  const [ownFeedback, setOwnFeedback] = useState<{ type: "success" | "error"; msg: string } | null>(null);

  // Data Fetching
  const refreshData = async () => {
    try {
      const [inqRes, spotRes, portRes, blogRes, empRes] = await Promise.all([
        fetch("/api/admin/inquiries"),
        fetch("/api/admin/spots"),
        fetch("/api/portfolio"),
        fetch("/api/blog"),
        fetch("/api/admin/employees"),
      ]);

      const [inqData, spotData, portData, blogData, empData] = await Promise.all([
        inqRes.json(),
        spotRes.json(),
        portRes.json(),
        blogRes.json(),
        empRes.json(),
      ]);

      if (inqData.success) setInquiries(inqData.inquiries);
      if (spotData.success) setSpots(spotData.spots);
      if (portData.success) setProjects(portData.projects);
      if (blogData.success) setPosts(blogData.posts);
      if (empData.success) setEmployees(empData.employees);
    } catch (err) {
      console.error("Error refreshing dashboard data:", err);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  };

  const handleUpdateSpotStatus = async (spotId: string, newStatus: string) => {
    try {
      const res = await fetch("/api/admin/spots", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ spotId, status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setSpots(data.spots);
      }
    } catch (err) {
      console.error("Failed to update launch spot:", err);
    }
  };

  const handleUpdateEmployeeStatus = async (id: string, status: string) => {
    try {
      const res = await fetch("/api/admin/employees", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const data = await res.json();
      if (data.success) {
        setEmployees(data.employees);
      }
    } catch (err) {
      console.error("Failed to update employee status:", err);
    }
  };

  const handleUpdateEmployeeRole = async (id: string, role: string) => {
    try {
      const res = await fetch("/api/admin/employees", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, role }),
      });
      const data = await res.json();
      if (data.success) {
        setEmployees(data.employees);
      }
    } catch (err) {
      console.error("Failed to update employee role:", err);
    }
  };

  const handleAdminResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetTargetEmployee || !newResetPassword) return;

    try {
      const res = await fetch("/api/admin/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          targetEmployeeId: resetTargetEmployee.id,
          newPassword: newResetPassword,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setResetFeedback({ type: "success", msg: data.message });
        setNewResetPassword("");
        setTimeout(() => {
          setResetTargetEmployee(null);
          setResetFeedback(null);
        }, 1500);
      } else {
        setResetFeedback({ type: "error", msg: data.message });
      }
    } catch (err) {
      setResetFeedback({ type: "error", msg: "Failed to reset password." });
    }
  };

  const handleChangeOwnPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/admin/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: ownEmail.trim(),
          oldPassword: ownOldPassword,
          newPassword: ownNewPassword,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setOwnFeedback({ type: "success", msg: data.message });
        setOwnOldPassword("");
        setOwnNewPassword("");
        setTimeout(() => {
          setShowChangeOwnPassModal(false);
          setOwnFeedback(null);
        }, 1500);
      } else {
        setOwnFeedback({ type: "error", msg: data.message });
      }
    } catch (err) {
      setOwnFeedback({ type: "error", msg: "Failed to update password." });
    }
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const formattedPayload = {
        ...projectForm,
        ...(editingProject ? { id: editingProject.id } : {}),
        techStack: typeof projectForm.techStack === "string" ? projectForm.techStack.split(",").map((s) => s.trim()) : projectForm.techStack,
        highlights: typeof projectForm.highlights === "string" ? projectForm.highlights.split(";").map((s) => s.trim()) : projectForm.highlights,
        metrics: typeof projectForm.metrics === "string"
          ? projectForm.metrics.split(";").map((m) => {
              const parts = m.split(":");
              return { label: parts[0]?.trim() || "Metric", value: parts[1]?.trim() || "100%" };
            })
          : projectForm.metrics,
      };

      const res = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formattedPayload),
      });
      const data = await res.json();
      if (data.success) {
        setShowProjectModal(false);
        setEditingProject(null);
        refreshData();
      }
    } catch (err) {
      console.error("Failed to save project:", err);
    }
  };

  const handleCreateBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const formattedPost: Partial<BlogPost> = {
        ...(editingPost ? { id: editingPost.id } : {}),
        title: blogForm.title,
        slug: blogForm.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
        category: blogForm.category as any,
        excerpt: blogForm.excerpt,
        date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        readTime: blogForm.readTime,
        author: blogForm.author,
        content: {
          intro: blogForm.intro,
          sections: [
            {
              heading: blogForm.section1Heading || "Technical Implementation Overview",
              body: blogForm.section1Body || blogForm.excerpt,
            },
          ],
          takeaways: typeof blogForm.takeaways === "string" ? blogForm.takeaways.split(";").map((t) => t.trim()) : blogForm.takeaways,
        },
      };

      const res = await fetch("/api/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formattedPost),
      });
      const data = await res.json();
      if (data.success) {
        setShowBlogModal(false);
        setEditingPost(null);
        refreshData();
      }
    } catch (err) {
      console.error("Failed to save blog post:", err);
    }
  };

  const pendingEmployeesCount = employees.filter((e) => e.status === "Pending").length;
  const availableSpotsCount = spots.filter((s) => s.status === "Available").length;

  // Filtered Leads
  const filteredInquiries = inquiries.filter((inq) => {
    const matchesSearch =
      inq.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inq.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inq.company?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || inq.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Grouped Navigation Items (Linear / Stripe Architecture)
  const navSections = [
    {
      title: "MAIN",
      items: [
        { id: "telemetry", label: "Executive Telemetry", icon: LayoutDashboard, badge: null },
        { id: "inquiries", label: "Lead Inquiries", icon: Mail, badge: inquiries.length },
        { id: "spots", label: "Founding Launch Spots", icon: Sparkles, badge: `${availableSpotsCount}/3` },
      ],
    },
    {
      title: "TEAM",
      items: [
        { id: "employees", label: "Access Control & Approvals", icon: Shield, badge: pendingEmployeesCount || null },
      ],
    },
    {
      title: "SYSTEM",
      items: [
        { id: "portfolio", label: "Portfolio CMS", icon: Briefcase, badge: projects.length },
        { id: "blog", label: "Blog CMS", icon: FileText, badge: posts.length },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#F8FAFC] flex flex-col font-sans selection:bg-[#00B4D8] selection:text-[#0B0B0B]">
      
      {/* MOBILE TOP NAVIGATION BAR */}
      <div className="md:hidden flex items-center justify-between p-4 bg-[#141414] border-b border-white/[0.06] sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-[#00B4D8]/15 border border-[#00B4D8]/30 flex items-center justify-center text-[#00B4D8]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <span className="font-extrabold text-sm text-[#F8FAFC] tracking-tight block">DWH TECH</span>
            <span className="text-[10px] text-[#94A3B8] font-mono block">EXECUTIVE PORTAL</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-xl bg-[#1A1A1A] border border-white/[0.08] text-[#F8FAFC]"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <div className="flex flex-1 relative">
        
        {/* SIDEBAR NAVIGATION (250px EXPANDED / 72px COLLAPSED) */}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-40 bg-[#141414] border-r border-white/[0.06] flex flex-col justify-between transition-all duration-200 md:translate-x-0",
            sidebarCollapsed ? "w-[72px]" : "w-[250px]",
            mobileMenuOpen ? "translate-x-0 w-[250px]" : "-translate-x-full md:translate-x-0"
          )}
        >
          <div className={cn("space-y-6", sidebarCollapsed ? "p-3" : "p-5")}>
            
            {/* Sidebar Header Brand */}
            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 shrink-0 rounded-xl bg-[#00B4D8]/15 border border-[#00B4D8]/30 flex items-center justify-center text-[#00B4D8] shadow-sm">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                {!sidebarCollapsed && (
                  <div>
                    <h2 className="font-extrabold text-sm text-[#F8FAFC] tracking-tight">DWH TECH</h2>
                    <p className="text-[10px] text-[#94A3B8] font-mono tracking-wider">EXECUTIVE PORTAL</p>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={toggleSidebar}
                className="hidden md:flex p-1.5 rounded-lg bg-[#1A1A1A] border border-white/[0.08] text-[#94A3B8] hover:text-[#F8FAFC] transition-colors cursor-pointer"
                title={sidebarCollapsed ? "Expand Sidebar (250px)" : "Collapse Sidebar (72px)"}
              >
                {sidebarCollapsed ? <PanelLeftOpen className="w-4 h-4 text-[#00B4D8]" /> : <PanelLeftClose className="w-4 h-4 text-[#00B4D8]" />}
              </button>
            </div>

            {/* System Status Pill */}
            {!sidebarCollapsed ? (
              <div className="p-3 rounded-xl bg-[#1A1A1A] border border-white/[0.06] text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-[#94A3B8] font-medium">Telemetry Sync</span>
                  <span className="flex items-center gap-1.5 text-[#16C47F] font-semibold text-[11px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#16C47F] animate-pulse" />
                    Active
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex justify-center p-2 rounded-xl bg-[#1A1A1A] border border-white/[0.06]" title="Telemetry Sync Active">
                <span className="h-2 w-2 rounded-full bg-[#16C47F] animate-pulse" />
              </div>
            )}

            {/* Grouped Navigation Links */}
            <nav className="space-y-6">
              {navSections.map((section) => (
                <div key={section.title} className="space-y-1.5">
                  {!sidebarCollapsed && (
                    <div className="px-3 text-[11px] font-extrabold text-slate-500 tracking-wider uppercase mb-1">
                      {section.title}
                    </div>
                  )}

                  {section.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveTab(item.id as typeof activeTab);
                          setMobileMenuOpen(false);
                        }}
                        title={sidebarCollapsed ? item.label : undefined}
                        className={cn(
                          "w-full flex items-center rounded-xl text-xs font-semibold transition-all duration-150 cursor-pointer",
                          sidebarCollapsed ? "justify-center p-3" : "justify-between px-3.5 py-2.5",
                          isActive
                            ? "bg-[#00B4D8]/10 text-[#F8FAFC] border-l-2 border-[#00B4D8] font-bold"
                            : "text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#1A1A1A]"
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className={cn("w-4 h-4 shrink-0", isActive ? "text-[#00B4D8]" : "text-[#94A3B8]")} />
                          {!sidebarCollapsed && <span>{item.label}</span>}
                        </div>

                        {!sidebarCollapsed && item.badge !== null && (
                          <span
                            className={cn(
                              "px-2.5 py-0.5 text-xs font-bold rounded-full border",
                              item.id === "employees" && pendingEmployeesCount > 0
                                ? "bg-[#FFB703]/20 border-[#FFB703]/40 text-[#FFB703] animate-pulse"
                                : "bg-[#00B4D8]/15 border-[#00B4D8]/30 text-[#00B4D8]"
                            )}
                          >
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </nav>
          </div>

          {/* Fixed Footer Account Section */}
          <div className={cn("border-t border-white/[0.06] space-y-3 bg-[#141414]", sidebarCollapsed ? "p-2" : "p-4")}>
            <div className={cn("flex items-center gap-3 rounded-xl bg-[#1A1A1A] border border-white/[0.06]", sidebarCollapsed ? "p-2 justify-center" : "p-2.5")}>
              <div className="h-9 w-9 shrink-0 rounded-lg bg-[#00B4D8]/15 border border-[#00B4D8]/30 flex items-center justify-center font-extrabold text-xs text-[#00B4D8]">
                HD
              </div>
              {!sidebarCollapsed && (
                <div className="overflow-hidden">
                  <span className="text-xs sm:text-sm font-bold text-[#F8FAFC] block truncate">Harshit Dwivedi</span>
                  <span className="text-[11px] text-[#00B4D8] font-semibold block truncate">Master Executive Admin</span>
                </div>
              )}
            </div>

            <div className={cn("flex gap-2", sidebarCollapsed && "flex-col")}>
              <Button
                onClick={refreshData}
                variant="outline"
                size="sm"
                title={sidebarCollapsed ? "Sync Telemetry Data" : undefined}
                className={cn("text-xs h-9 rounded-xl border-white/[0.08] bg-[#1A1A1A] text-[#F8FAFC] hover:bg-white/[0.06]", sidebarCollapsed ? "p-0 justify-center" : "flex-1")}
              >
                <RefreshCw className={cn("w-3.5 h-3.5", !sidebarCollapsed && "mr-1.5")} />
                {!sidebarCollapsed && <span>Sync</span>}
              </Button>

              <Button
                onClick={handleLogout}
                variant="destructive"
                size="sm"
                title={sidebarCollapsed ? "Logout Executive Session" : undefined}
                className={cn("text-xs h-9 rounded-xl font-semibold bg-[#EF4444]/20 border border-[#EF4444]/30 text-[#EF4444] hover:bg-[#EF4444]/30", sidebarCollapsed ? "p-0 justify-center" : "flex-1")}
              >
                <LogOut className={cn("w-3.5 h-3.5", !sidebarCollapsed && "mr-1.5")} />
                {!sidebarCollapsed && <span>Logout</span>}
              </Button>
            </div>

            <Button
              onClick={() => {
                setShowChangeOwnPassModal(true);
                setOwnFeedback(null);
              }}
              variant="outline"
              size="sm"
              title={sidebarCollapsed ? "Change Account Password" : undefined}
              className={cn("w-full text-xs h-9 rounded-xl border-white/[0.08] bg-[#1A1A1A] text-[#F8FAFC] hover:bg-white/[0.06] flex items-center justify-center gap-1.5", sidebarCollapsed && "p-0")}
            >
              <KeyRound className="w-3.5 h-3.5 text-[#00B4D8] shrink-0" />
              {!sidebarCollapsed && <span>Change Account Password</span>}
            </Button>
          </div>
        </aside>

        {/* MAIN DASHBOARD CONTENT AREA */}
        <main
          className={cn(
            "flex-1 min-h-screen p-6 sm:p-8 lg:p-10 space-y-8 transition-all duration-200 mx-auto max-w-[1600px]",
            sidebarCollapsed ? "md:pl-[96px]" : "md:pl-[274px]"
          )}
        >
          
          {/* TOP WARNING ALERT BANNER (PERMIT REQUESTS AWAITING REVIEW) */}
          {pendingEmployeesCount > 0 && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-2xl bg-[#FFB703]/10 border border-[#FFB703]/25 text-[#FFB703] flex items-center justify-between shadow-lg"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-[#FFB703]/20 border border-[#FFB703]/40 text-[#FFB703]">
                  <AlertTriangle className="w-5 h-5 shrink-0 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold tracking-tight">
                    {pendingEmployeesCount} Pending Authorization Request{pendingEmployeesCount > 1 ? "s" : ""}
                  </h4>
                  <p className="text-xs text-[#94A3B8]">
                    Employee account registration requires Executive Permit approval before portal access is granted.
                  </p>
                </div>
              </div>

              <Button
                onClick={() => setActiveTab("employees")}
                className="h-10 px-5 rounded-xl bg-[#FFB703] text-[#0B0B0B] font-bold hover:bg-[#FFB703]/90 text-xs shadow-md"
              >
                <span>Review Requests</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </motion.div>
          )}

          {/* PAGE HEADER HIERARCHY */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.06] pb-6">
            <div>
              {/* 13px Breadcrumb */}
              <div className="flex items-center gap-2 text-xs font-mono text-[#94A3B8] mb-3">
                <span>Executive Portal</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#00B4D8]" />
                <span className="text-[#00B4D8] capitalize">{activeTab} Console</span>
              </div>

              {/* 40px Page Title */}
              <h1 className="text-3xl sm:text-[40px] font-extrabold text-[#F8FAFC] tracking-tight leading-tight mb-2">
                Executive Operations Console
              </h1>

              {/* 15px Subtitle */}
              <p className="text-[15px] text-[#94A3B8]">
                Real-time telemetry, client lead stream, founding launch program allocation, and employee authorization control.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={toggleSidebar}
                className="hidden md:flex items-center gap-2 h-11 px-4 rounded-xl bg-[#1A1A1A] border border-white/[0.08] text-[#F8FAFC] text-xs font-semibold hover:bg-white/[0.06] transition-all cursor-pointer"
                title={sidebarCollapsed ? "Expand Sidebar (250px)" : "Collapse Sidebar (72px)"}
              >
                {sidebarCollapsed ? (
                  <>
                    <PanelLeftOpen className="w-4 h-4 text-[#00B4D8]" />
                    <span>Expand Sidebar</span>
                  </>
                ) : (
                  <>
                    <PanelLeftClose className="w-4 h-4 text-[#00B4D8]" />
                    <span>Collapse Sidebar</span>
                  </>
                )}
              </button>

              <Button
                onClick={refreshData}
                variant="outline"
                className="h-11 px-5 rounded-xl bg-[#1A1A1A] border border-white/[0.08] text-[#F8FAFC] font-semibold hover:bg-white/[0.06] text-xs"
              >
                <RefreshCw className="w-4 h-4 mr-2 text-[#00B4D8]" />
                <span>Sync Data</span>
              </Button>
            </div>
          </div>

          {/* TAB 1: EXECUTIVE TELEMETRY DASHBOARD */}
          {activeTab === "telemetry" && (
            <div className="space-y-8">
              
              {/* DOMINANT KEY METRICS GRID (40px NUMBERS & DIFFERENTIATED VISUAL WEIGHTS) */}
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                
                {/* Metric 1: Launch Spots */}
                <div className="p-6 rounded-2xl bg-[#141414] border border-white/[0.06] hover:border-[#00B4D8]/40 hover:-translate-y-1 transition-all duration-200 shadow-xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Sparkles className="w-16 h-16 text-[#00B4D8]" />
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">Program Spots</span>
                    <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-[#16C47F]/15 border border-[#16C47F]/30 text-[#16C47F]">
                      Available
                    </span>
                  </div>
                  <div className="text-4xl font-extrabold text-[#F8FAFC] tracking-tight mb-2">
                    {availableSpotsCount} / 3
                  </div>
                  <p className="text-xs text-[#94A3B8]">
                    Founding Partner Program Slots Open
                  </p>
                </div>

                {/* Metric 2: Pending Permits */}
                <div className="p-6 rounded-2xl bg-[#141414] border border-white/[0.06] hover:border-[#FFB703]/40 hover:-translate-y-1 transition-all duration-200 shadow-xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Shield className="w-16 h-16 text-[#FFB703]" />
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">Pending Approvals</span>
                    {pendingEmployeesCount > 0 ? (
                      <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-[#FFB703]/20 border border-[#FFB703]/40 text-[#FFB703] animate-pulse">
                        Action Required
                      </span>
                    ) : (
                      <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-[#16C47F]/15 border border-[#16C47F]/30 text-[#16C47F]">
                        Clear
                      </span>
                    )}
                  </div>
                  <div className="text-4xl font-extrabold text-[#FFB703] tracking-tight mb-2">
                    {pendingEmployeesCount}
                  </div>
                  <p className="text-xs text-[#94A3B8]">
                    Employee Access Permits Awaiting Authorization
                  </p>
                </div>

                {/* Metric 3: Lead Inquiries */}
                <div className="p-6 rounded-2xl bg-[#141414] border border-white/[0.06] hover:border-[#00B4D8]/40 hover:-translate-y-1 transition-all duration-200 shadow-xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Mail className="w-16 h-16 text-[#00B4D8]" />
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">Client Inquiries</span>
                    <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-[#00B4D8]/15 border border-[#00B4D8]/30 text-[#00B4D8]">
                      Live Stream
                    </span>
                  </div>
                  <div className="text-4xl font-extrabold text-[#00B4D8] tracking-tight mb-2">
                    {inquiries.length}
                  </div>
                  <p className="text-xs text-[#94A3B8]">
                    Client Requirements Submitted
                  </p>
                </div>

                {/* Metric 4: Dynamic Content Managed */}
                <div className="p-6 rounded-2xl bg-[#141414] border border-white/[0.06] hover:border-white/[0.12] hover:-translate-y-1 transition-all duration-200 shadow-xl relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <FileText className="w-16 h-16 text-[#F8FAFC]" />
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-medium uppercase tracking-wider text-[#94A3B8]">Managed Content</span>
                    <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-white/[0.08] border border-white/[0.12] text-[#F8FAFC]">
                      Published
                    </span>
                  </div>
                  <div className="text-4xl font-extrabold text-[#F8FAFC] tracking-tight mb-2">
                    {projects.length + posts.length}
                  </div>
                  <p className="text-xs text-[#94A3B8]">
                    Portfolio Projects & Technical Articles
                  </p>
                </div>

              </div>

              {/* QUICK EXECUTIVE ACTIONS GRID */}
              <div className="p-6 rounded-2xl bg-[#141414] border border-white/[0.06]">
                <h3 className="text-base font-bold text-[#F8FAFC] mb-4 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#00B4D8]" />
                  <span>Executive Quick Actions</span>
                </h3>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  <Button
                    onClick={() => setActiveTab("employees")}
                    className="h-11 rounded-xl bg-[#00B4D8] text-[#0B0B0B] font-bold hover:bg-[#00B4D8]/90 text-xs shadow-md justify-start"
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    <span>Review Access Permits</span>
                  </Button>

                  <Button
                    onClick={() => setActiveTab("spots")}
                    variant="outline"
                    className="h-11 rounded-xl bg-[#1A1A1A] border border-white/[0.08] text-[#F8FAFC] font-semibold hover:bg-white/[0.06] text-xs justify-start"
                  >
                    <Sparkles className="w-4 h-4 mr-2 text-[#00B4D8]" />
                    <span>Manage Launch Spots</span>
                  </Button>

                  <Button
                    onClick={() => setShowProjectModal(true)}
                    variant="outline"
                    className="h-11 rounded-xl bg-[#1A1A1A] border border-white/[0.08] text-[#F8FAFC] font-semibold hover:bg-white/[0.06] text-xs justify-start"
                  >
                    <Plus className="w-4 h-4 mr-2 text-[#00B4D8]" />
                    <span>Create Case Study</span>
                  </Button>

                  <Button
                    onClick={() => setShowBlogModal(true)}
                    variant="outline"
                    className="h-11 rounded-xl bg-[#1A1A1A] border border-white/[0.08] text-[#F8FAFC] font-semibold hover:bg-white/[0.06] text-xs justify-start"
                  >
                    <BookOpen className="w-4 h-4 mr-2 text-[#00B4D8]" />
                    <span>Publish Blog Post</span>
                  </Button>

                  <Button
                    onClick={refreshData}
                    variant="outline"
                    className="h-11 rounded-xl bg-[#1A1A1A] border border-white/[0.08] text-[#F8FAFC] font-semibold hover:bg-white/[0.06] text-xs justify-start"
                  >
                    <RefreshCw className="w-4 h-4 mr-2 text-[#16C47F]" />
                    <span>Sync System Data</span>
                  </Button>
                </div>
              </div>

              {/* RECENT ACTIVITY STREAM & LIGHTWEIGHT ANALYTICS */}
              <div className="grid gap-8 lg:grid-cols-[1.8fr_1fr]">
                
                {/* Recent Lead Inquiries Stream */}
                <div className="p-6 rounded-2xl bg-[#141414] border border-white/[0.06] space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-[#F8FAFC]">Recent Client Inquiries</h3>
                      <p className="text-xs text-[#94A3B8]">Inbound project inquiries submitted via contact portal</p>
                    </div>

                    <Button
                      onClick={() => setActiveTab("inquiries")}
                      variant="outline"
                      size="sm"
                      className="h-9 px-4 rounded-xl bg-[#1A1A1A] border border-white/[0.08] text-[#F8FAFC] text-xs"
                    >
                      View All ({inquiries.length})
                    </Button>
                  </div>

                  {inquiries.length === 0 ? (
                    <p className="text-xs text-[#94A3B8] py-8 text-center">No client inquiries recorded yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {inquiries.slice(0, 4).map((inq) => (
                        <div
                          key={inq.id}
                          onClick={() => setSelectedInquiry(inq)}
                          className="p-4 rounded-xl bg-[#1A1A1A] border border-white/[0.06] hover:border-[#00B4D8]/30 transition-all flex items-center justify-between cursor-pointer group"
                        >
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-xl bg-[#00B4D8]/15 border border-[#00B4D8]/30 flex items-center justify-center text-[#00B4D8] font-bold text-sm">
                              {inq.name.charAt(0)}
                            </div>
                            <div>
                              <h4 className="text-sm font-bold text-[#F8FAFC] group-hover:text-[#00B4D8] transition-colors">
                                {inq.name}
                              </h4>
                              <p className="text-xs text-[#94A3B8] font-mono">{inq.email}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-[#00B4D8]/15 text-[#00B4D8] border border-[#00B4D8]/30">
                              {inq.service}
                            </span>
                            <ChevronRight className="w-4 h-4 text-[#94A3B8] group-hover:translate-x-0.5 transition-transform" />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Lightweight Analytics Breakdown */}
                <div className="p-6 rounded-2xl bg-[#141414] border border-white/[0.06] space-y-6">
                  <h3 className="text-lg font-bold text-[#F8FAFC] flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-[#00B4D8]" />
                    <span>System Analytics</span>
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs font-semibold text-[#94A3B8] mb-1.5">
                        <span>Launch Spots Capacity</span>
                        <span className="text-[#16C47F]">100% Available</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[#1A1A1A] overflow-hidden">
                        <div className="h-full bg-[#16C47F] rounded-full w-full" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-semibold text-[#94A3B8] mb-1.5">
                        <span>Security Authorization Velocity</span>
                        <span className="text-[#00B4D8]">100% Verified</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[#1A1A1A] overflow-hidden">
                        <div className="h-full bg-[#00B4D8] rounded-full w-full" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-semibold text-[#94A3B8] mb-1.5">
                        <span>System Response Latency</span>
                        <span className="text-[#F8FAFC] font-mono">&lt; 2ms</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[#1A1A1A] overflow-hidden">
                        <div className="h-full bg-[#F8FAFC] rounded-full w-full" />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/[0.06] text-xs text-[#94A3B8] flex items-center justify-between">
                    <span>Cryptographic Hash Engine:</span>
                    <span className="font-mono text-[#F8FAFC]">PBKDF2 / SHA-512</span>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB 2: ACCESS CONTROL & EMPLOYEES */}
          {activeTab === "employees" && (
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-[#141414] border border-white/[0.06] space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-extrabold text-[#F8FAFC]">Access Control & Approvals</h3>
                    <p className="text-xs text-[#94A3B8]">Review pending employee registrations, permit access, manage roles, and issue password resets.</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs text-[#94A3B8] font-mono">Total Roster: {employees.length}</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-white/[0.06] text-[#94A3B8] uppercase tracking-wider text-[11px]">
                        <th className="py-3 px-4">Employee</th>
                        <th className="py-3 px-4">Department</th>
                        <th className="py-3 px-4">Role</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4">Registered</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06]">
                      {employees.map((emp) => (
                        <tr key={emp.id} className="hover:bg-[#1A1A1A]/60 transition-colors">
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-3">
                              <div className="h-9 w-9 rounded-xl bg-[#00B4D8]/15 border border-[#00B4D8]/30 flex items-center justify-center text-[#00B4D8] font-bold text-xs">
                                {emp.name.charAt(0)}
                              </div>
                              <div>
                                <span className="font-bold text-[#F8FAFC] block">{emp.name}</span>
                                <span className="text-[11px] text-[#94A3B8] font-mono block">{emp.email}</span>
                              </div>
                            </div>
                          </td>

                          <td className="py-4 px-4 font-medium text-[#F8FAFC]">
                            {emp.department}
                          </td>

                          <td className="py-4 px-4">
                            <select
                              value={emp.role}
                              onChange={(e) => handleUpdateEmployeeRole(emp.id, e.target.value)}
                              className="bg-[#1A1A1A] border border-white/[0.08] text-[#F8FAFC] text-xs rounded-lg px-2.5 py-1 font-semibold"
                            >
                              <option value="Employee">Employee</option>
                              <option value="Admin">Admin</option>
                            </select>
                          </td>

                          <td className="py-4 px-4">
                            <span
                              className={cn(
                                "px-2.5 py-1 text-xs font-bold rounded-full border inline-flex items-center gap-1.5",
                                emp.status === "Approved" && "bg-[#16C47F]/15 border-[#16C47F]/30 text-[#16C47F]",
                                emp.status === "Pending" && "bg-[#FFB703]/20 border-[#FFB703]/40 text-[#FFB703] animate-pulse",
                                emp.status === "Suspended" && "bg-[#EF4444]/20 border-[#EF4444]/40 text-[#EF4444]"
                              )}
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-current" />
                              {emp.status}
                            </span>
                          </td>

                          <td className="py-4 px-4 text-[#94A3B8] font-mono text-[11px]">
                            {new Date(emp.createdAt).toLocaleDateString()}
                          </td>

                          <td className="py-4 px-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              {emp.status === "Pending" && (
                                <Button
                                  onClick={() => handleUpdateEmployeeStatus(emp.id, "Approved")}
                                  size="sm"
                                  className="h-8 px-3 rounded-lg bg-[#16C47F] text-[#0B0B0B] font-bold text-xs"
                                >
                                  Permit Access
                                </Button>
                              )}

                              {emp.status === "Approved" && (
                                <Button
                                  onClick={() => handleUpdateEmployeeStatus(emp.id, "Suspended")}
                                  variant="outline"
                                  size="sm"
                                  className="h-8 px-3 rounded-lg border-[#EF4444]/40 text-[#EF4444] bg-[#EF4444]/10 hover:bg-[#EF4444]/20 text-xs"
                                >
                                  Suspend
                                </Button>
                              )}

                              <Button
                                onClick={() => {
                                  setResetTargetEmployee(emp);
                                  setResetFeedback(null);
                                }}
                                variant="outline"
                                size="sm"
                                className="h-8 px-3 rounded-lg border-white/[0.08] bg-[#1A1A1A] text-[#F8FAFC] text-xs"
                              >
                                Reset Key
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: LEAD INQUIRIES */}
          {activeTab === "inquiries" && (
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-[#141414] border border-white/[0.06] space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <h3 className="text-xl font-extrabold text-[#F8FAFC]">Client Lead Inquiries</h3>
                  <div className="flex items-center gap-3">
                    <Input
                      type="text"
                      placeholder="Search inquiries..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="h-10 w-64 rounded-xl bg-[#1A1A1A] border-white/[0.08] text-xs text-[#F8FAFC]"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-white/[0.06] text-[#94A3B8] uppercase tracking-wider text-[11px]">
                        <th className="py-3 px-4">Client Name</th>
                        <th className="py-3 px-4">Service Required</th>
                        <th className="py-3 px-4">Company</th>
                        <th className="py-3 px-4">Submitted</th>
                        <th className="py-3 px-4 text-right">Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06]">
                      {filteredInquiries.map((inq) => (
                        <tr key={inq.id} className="hover:bg-[#1A1A1A]/60 transition-colors">
                          <td className="py-4 px-4 font-bold text-[#F8FAFC]">
                            {inq.name}
                            <span className="block text-[11px] font-mono text-[#94A3B8] font-normal">{inq.email}</span>
                          </td>
                          <td className="py-4 px-4">
                            <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-[#00B4D8]/15 text-[#00B4D8] border border-[#00B4D8]/30">
                              {inq.service}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-[#F8FAFC]">
                            {inq.company || "Individual"}
                          </td>
                          <td className="py-4 px-4 text-[#94A3B8] font-mono text-[11px]">
                            {new Date(inq.createdAt).toLocaleDateString()}
                          </td>
                          <td className="py-4 px-4 text-right">
                            <Button
                              onClick={() => setSelectedInquiry(inq)}
                              variant="outline"
                              size="sm"
                              className="h-8 px-3 rounded-lg border-white/[0.08] bg-[#1A1A1A] text-[#F8FAFC] text-xs"
                            >
                              View Requirement
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: FOUNDING LAUNCH SPOTS */}
          {activeTab === "spots" && (
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-[#141414] border border-white/[0.06] space-y-6">
                <div>
                  <h3 className="text-xl font-extrabold text-[#F8FAFC]">Founding Launch Program Allocation</h3>
                  <p className="text-xs text-[#94A3B8]">Manage spot reservations and founding client 35% discount availability.</p>
                </div>

                <div className="grid gap-6 sm:grid-cols-3">
                  {spots.map((spot, idx) => (
                    <div key={spot.id} className="p-6 rounded-2xl bg-[#1A1A1A] border border-white/[0.08] space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#94A3B8]">Spot {idx + 1} of 3</span>
                        <select
                          value={spot.status}
                          onChange={(e) => handleUpdateSpotStatus(spot.id, e.target.value)}
                          className="bg-[#141414] border border-white/[0.08] text-[#F8FAFC] text-xs rounded-lg px-2.5 py-1 font-bold"
                        >
                          <option value="Available">Available</option>
                          <option value="Reserved">Reserved</option>
                          <option value="Claimed">Claimed</option>
                        </select>
                      </div>

                      <h4 className="text-2xl font-extrabold text-[#F8FAFC]">{spot.name}</h4>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: PORTFOLIO CMS */}
          {activeTab === "portfolio" && (
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-[#141414] border border-white/[0.06] space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-extrabold text-[#F8FAFC]">Portfolio CMS</h3>
                    <p className="text-xs text-[#94A3B8]">Manage enterprise case studies, WebGL prototypes, and client showcases.</p>
                  </div>
                  <Button
                    onClick={() => {
                      setEditingProject(null);
                      setProjectForm({
                        title: "",
                        category: "Design System",
                        tag: "Internal Build",
                        status: "Live Prototype",
                        description: "",
                        overview: "",
                        challenge: "",
                        solution: "",
                        techStack: "Next.js 16, React 19, TypeScript",
                        highlights: "100/100 Core Web Vitals, Responsive Design",
                        metrics: "Overhead:<2ms; Score:100/100",
                        demoUrl: "/",
                      });
                      setShowProjectModal(true);
                    }}
                    className="h-10 px-4 rounded-xl bg-[#00B4D8] text-[#0B0B0B] font-bold text-xs"
                  >
                    <Plus className="w-4 h-4 mr-1.5" />
                    <span>Create Case Study</span>
                  </Button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {projects.map((p) => (
                    <div key={p.id} className="p-5 rounded-xl bg-[#1A1A1A] border border-white/[0.08] space-y-3 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-bold text-[#00B4D8] uppercase tracking-wider">{p.category}</span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/[0.08] text-[#F8FAFC] font-semibold">{p.status}</span>
                        </div>
                        <h4 className="text-base font-bold text-[#F8FAFC]">{p.title}</h4>
                        <p className="text-xs text-[#94A3B8] line-clamp-2 mt-1">{p.description}</p>
                      </div>

                      <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono text-[#94A3B8]">/{p.slug}</span>
                        <div className="flex items-center gap-2">
                          <Button
                            onClick={() => {
                              setEditingProject(p);
                              setProjectForm({
                                title: p.title,
                                category: p.category,
                                tag: p.tag,
                                status: p.status,
                                description: p.description,
                                overview: p.overview,
                                challenge: p.challenge,
                                solution: p.solution,
                                techStack: Array.isArray(p.techStack) ? p.techStack.join(", ") : (p.techStack || ""),
                                highlights: Array.isArray(p.highlights) ? p.highlights.join("; ") : (p.highlights || ""),
                                metrics: Array.isArray(p.metrics) ? p.metrics.map((m) => `${m.label}:${m.value}`).join("; ") : (p.metrics || ""),
                                demoUrl: p.demoUrl || "/",
                              });
                              setShowProjectModal(true);
                            }}
                            variant="outline"
                            size="sm"
                            className="h-8 px-3 rounded-lg border-white/[0.08] bg-[#141414] text-[#F8FAFC] text-xs"
                          >
                            Edit
                          </Button>

                          <Button
                            onClick={() => handleDeleteProject(p.id)}
                            variant="outline"
                            size="sm"
                            className="h-8 px-3 rounded-lg border-[#EF4444]/40 text-[#EF4444] bg-[#EF4444]/10 hover:bg-[#EF4444]/20 text-xs"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: BLOG CMS */}
          {activeTab === "blog" && (
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-[#141414] border border-white/[0.06] space-y-6">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-extrabold text-[#F8FAFC]">Technical Blog CMS</h3>
                    <p className="text-xs text-[#94A3B8]">Publish engineering insights, performance benchmarks, and tech articles.</p>
                  </div>
                  <Button
                    onClick={() => {
                      setEditingPost(null);
                      setBlogForm({
                        title: "",
                        category: "Engineering",
                        excerpt: "",
                        readTime: "5 min read",
                        author: "DWH Engineering Team",
                        intro: "",
                        section1Heading: "",
                        section1Body: "",
                        takeaways: "Default to Pure Server Components; Enforce Strict TypeScript",
                      });
                      setShowBlogModal(true);
                    }}
                    className="h-10 px-4 rounded-xl bg-[#00B4D8] text-[#0B0B0B] font-bold text-xs"
                  >
                    <Plus className="w-4 h-4 mr-1.5" />
                    <span>Publish Article</span>
                  </Button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {posts.map((post) => (
                    <div key={post.id} className="p-5 rounded-xl bg-[#1A1A1A] border border-white/[0.08] space-y-3 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[10px] font-bold text-[#00B4D8] uppercase tracking-wider">{post.category}</span>
                          <span className="text-[10px] text-[#94A3B8] font-mono">{post.readTime}</span>
                        </div>
                        <h4 className="text-base font-bold text-[#F8FAFC]">{post.title}</h4>
                        <p className="text-xs text-[#94A3B8] line-clamp-2 mt-1">{post.excerpt}</p>
                      </div>

                      <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                        <span className="text-[11px] text-[#94A3B8] truncate">{post.author}</span>
                        <div className="flex items-center gap-2">
                          <Button
                            onClick={() => {
                              setEditingPost(post);
                              setBlogForm({
                                title: post.title,
                                category: post.category,
                                excerpt: post.excerpt,
                                readTime: post.readTime,
                                author: post.author,
                                intro: post.content?.intro || "",
                                section1Heading: post.content?.sections?.[0]?.heading || "",
                                section1Body: post.content?.sections?.[0]?.body || "",
                                takeaways: Array.isArray(post.content?.takeaways) ? post.content.takeaways.join("; ") : "",
                              });
                              setShowBlogModal(true);
                            }}
                            variant="outline"
                            size="sm"
                            className="h-8 px-3 rounded-lg border-white/[0.08] bg-[#141414] text-[#F8FAFC] text-xs"
                          >
                            Edit
                          </Button>

                          <Button
                            onClick={() => handleDeleteBlog(post.id)}
                            variant="outline"
                            size="sm"
                            className="h-8 px-3 rounded-lg border-[#EF4444]/40 text-[#EF4444] bg-[#EF4444]/10 hover:bg-[#EF4444]/20 text-xs"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

        </main>
      </div>

      {/* DETAIL MODAL: INQUIRY DETAILS */}
      <AnimatePresence>
        {selectedInquiry && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="w-full max-w-lg p-6 rounded-2xl bg-[#141414] border border-white/[0.08] space-y-4 text-xs">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-bold text-[#F8FAFC]">Client Requirement Details</h3>
                <button onClick={() => setSelectedInquiry(null)} className="text-[#94A3B8] hover:text-white"><X className="w-5 h-5" /></button>
              </div>

              <div className="space-y-3 text-[#F8FAFC]">
                <div><span className="text-[#94A3B8]">Client Name:</span> <strong className="block text-sm">{selectedInquiry.name}</strong></div>
                <div><span className="text-[#94A3B8]">Email:</span> <strong className="block font-mono">{selectedInquiry.email}</strong></div>
                <div><span className="text-[#94A3B8]">Service Required:</span> <strong className="block text-[#00B4D8]">{selectedInquiry.service}</strong></div>
                <div><span className="text-[#94A3B8]">Project Brief:</span> <p className="p-3 rounded-xl bg-[#1A1A1A] border border-white/[0.06] leading-relaxed mt-1">{selectedInquiry.details}</p></div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: RESET EMPLOYEE PASSWORD BY ADMIN */}
      <AnimatePresence>
        {resetTargetEmployee && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="w-full max-w-md p-6 rounded-2xl bg-[#141414] border border-white/[0.08] space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-base font-bold text-[#F8FAFC]">Reset Password for {resetTargetEmployee.name}</h3>
                <button onClick={() => setResetTargetEmployee(null)} className="text-[#94A3B8] hover:text-white"><X className="w-5 h-5" /></button>
              </div>

              {resetFeedback && (
                <div className={cn("p-3 rounded-xl text-xs", resetFeedback.type === "success" ? "bg-[#16C47F]/20 text-[#16C47F]" : "bg-[#EF4444]/20 text-[#EF4444]")}>
                  {resetFeedback.msg}
                </div>
              )}

              <form onSubmit={handleAdminResetPassword} className="space-y-4 text-xs">
                <div>
                  <label className="block font-semibold text-[#94A3B8] mb-1">Enter New Password</label>
                  <Input type="password" value={newResetPassword} onChange={(e) => setNewResetPassword(e.target.value)} placeholder="Min 6 characters" required className="h-10 bg-[#1A1A1A] border-white/[0.08] text-[#F8FAFC]" />
                </div>

                <Button type="submit" className="w-full h-10 rounded-xl bg-[#00B4D8] text-[#0B0B0B] font-bold text-xs">Execute Password Reset</Button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: CHANGE OWN PASSWORD */}
      <AnimatePresence>
        {showChangeOwnPassModal && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="w-full max-w-md p-6 rounded-2xl bg-[#141414] border border-white/[0.08] space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-base font-bold text-[#F8FAFC]">Change Account Password</h3>
                <button onClick={() => setShowChangeOwnPassModal(false)} className="text-[#94A3B8] hover:text-white"><X className="w-5 h-5" /></button>
              </div>

              {ownFeedback && (
                <div className={cn("p-3 rounded-xl text-xs", ownFeedback.type === "success" ? "bg-[#16C47F]/20 text-[#16C47F]" : "bg-[#EF4444]/20 text-[#EF4444]")}>
                  {ownFeedback.msg}
                </div>
              )}

              <form onSubmit={handleChangeOwnPassword} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-[#94A3B8] mb-1">Enterprise Email (Optional for Master Password)</label>
                  <Input type="email" value={ownEmail} onChange={(e) => setOwnEmail(e.target.value)} placeholder="dharshit1909@gmail.com" className="h-10 bg-[#1A1A1A] border-white/[0.08] text-[#F8FAFC]" />
                </div>
                <div>
                  <label className="block font-semibold text-[#94A3B8] mb-1">Current Password</label>
                  <Input type="password" value={ownOldPassword} onChange={(e) => setOwnOldPassword(e.target.value)} placeholder="Enter old password" required className="h-10 bg-[#1A1A1A] border-white/[0.08] text-[#F8FAFC]" />
                </div>
                <div>
                  <label className="block font-semibold text-[#94A3B8] mb-1">New Password</label>
                  <Input type="password" value={ownNewPassword} onChange={(e) => setOwnNewPassword(e.target.value)} placeholder="Enter new password" required className="h-10 bg-[#1A1A1A] border-white/[0.08] text-[#F8FAFC]" />
                </div>

                <Button type="submit" className="w-full h-10 rounded-xl bg-[#00B4D8] text-[#0B0B0B] font-bold text-xs mt-2">Update Account Password</Button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
