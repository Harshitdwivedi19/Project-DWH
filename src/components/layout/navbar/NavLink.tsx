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

  return (
    <Link
      href={href}
      className={cn(
        `
        rounded-full
        px-5
        py-2
        text-sm
        font-medium
        transition-all
        duration-300
        `,
        active
          ? "bg-[#E1DCC9] text-[#1F150C] shadow-sm"
          : "text-[#412D15] hover:bg-[#F7F5F1]"
      )}
    >
      {children}
    </Link>
  );
}