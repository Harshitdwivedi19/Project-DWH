"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
}

export default function NavLink({
  href,
  children,
}: NavLinkProps) {
  const pathname = usePathname();
  const active = pathname === href;
  const is3DPage = pathname === "/3d";

  return (
    <Link
      href={href}
      className={cn(
        "rounded-full px-5 py-2 text-sm font-medium transition-all duration-300",
        is3DPage
          ? active
            ? "bg-cyan-400 text-slate-950 font-extrabold shadow-[0_0_20px_rgba(34,211,238,0.6)]"
            : "text-slate-200 hover:text-white hover:bg-white/10"
          : active
          ? "bg-primary text-primary-foreground shadow-sm dark:bg-slate-100 dark:text-slate-950 dark:shadow-[0_0_16px_rgba(241,245,249,0.4)] font-semibold"
          : "text-foreground/80 hover:bg-muted hover:text-foreground dark:text-slate-300 dark:hover:text-white"
      )}
    >
      {children}
    </Link>
  );
}