import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminServerSession } from "@/lib/admin-auth";
import { getInquiries, getFoundingSpots } from "@/lib/inquiry-store";
import AdminDashboard from "@/components/pages/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Portal | DWH Tech Solutions",
  description: "Executive lead management console and founding launch spot operations.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const isAuthenticated = await getAdminServerSession();

  if (!isAuthenticated) {
    redirect("/admin/login");
  }

  const initialInquiries = getInquiries();
  const initialSpots = getFoundingSpots();

  return (
    <AdminDashboard
      initialInquiries={initialInquiries}
      initialSpots={initialSpots}
    />
  );
}
