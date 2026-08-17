import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Executive Portal | DWH Tech Solutions",
  description: "Executive lead management console and employee authentication control portal.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dark bg-[#0B0B0B] text-[#F8FAFC] min-h-screen font-sans selection:bg-[#00B4D8] selection:text-[#0B0B0B] antialiased">
      {children}
    </div>
  );
}
