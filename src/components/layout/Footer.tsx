"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck, Lock } from "lucide-react";
import { navigation } from "@/config/navigation";
import { cn } from "@/lib/utils";

export default function Footer() {
  const pathname = usePathname();
  const is3DPage = pathname === "/3d";

  // Suppress public site footer on all admin portal routes
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer
      className={cn(
        "py-16 transition-colors duration-300",
        is3DPage
          ? "border-t border-cyan-500/30 bg-[#050505] text-slate-100"
          : "border-t border-border/40 bg-background text-foreground"
      )}
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex flex-col">
              <span className={cn(
                "text-3xl font-extrabold tracking-tight",
                is3DPage ? "text-white" : "text-foreground"
              )}>
                DWH
              </span>
              <span className={cn(
                "-mt-1 text-xs uppercase tracking-[0.35em] font-semibold",
                is3DPage ? "text-cyan-400" : "text-muted-foreground"
              )}>
                TECH SOLUTIONS
              </span>
            </Link>

            <p className={cn(
              "text-sm leading-relaxed max-w-sm",
              is3DPage ? "text-slate-300" : "text-muted-foreground"
            )}>
              Engineering modern digital experiences, cloud platforms, and intelligent automation systems for forward-thinking enterprises.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className={cn(
              "text-sm font-semibold uppercase tracking-wider",
              is3DPage ? "text-white" : "text-foreground"
            )}>
              Navigation
            </h4>
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "text-sm transition-colors",
                      is3DPage
                        ? "text-slate-300 hover:text-cyan-300"
                        : "text-muted-foreground hover:text-primary"
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Admin Action Col */}
          <div className="space-y-4">
            <h4 className={cn(
              "text-sm font-semibold uppercase tracking-wider",
              is3DPage ? "text-white" : "text-foreground"
            )}>
              Core Capabilities
            </h4>
            <ul className={cn(
              "space-y-1.5 text-sm",
              is3DPage ? "text-slate-300" : "text-muted-foreground"
            )}>
              <li>Web Development</li>
              <li>Mobile Applications</li>
              <li>AI Solutions</li>
              <li>Cloud Services & DevOps</li>
              <li>UI/UX Design</li>
              <li>IT Consulting</li>
            </ul>

            {/* Admin Login Button */}
            <div className="pt-2">
              <Link
                href="/admin/login"
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 border shadow-sm",
                  is3DPage
                    ? "border-cyan-500/40 bg-cyan-950/60 text-cyan-300 hover:bg-cyan-900/80 hover:border-cyan-400"
                    : "border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 hover:border-primary"
                )}
              >
                <ShieldCheck className="h-4 w-4" />
                <span>Admin Portal Login</span>
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className={cn(
          "mt-16 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs",
          is3DPage
            ? "border-cyan-500/20 text-slate-400"
            : "border-border/40 text-muted-foreground"
        )}>
          <p>© {new Date().getFullYear()} DWH Tech Solutions. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link
              href="/contact"
              className={cn(
                "transition-colors",
                is3DPage ? "hover:text-cyan-300" : "hover:text-foreground"
              )}
            >
              Privacy Policy
            </Link>
            <Link
              href="/contact"
              className={cn(
                "transition-colors",
                is3DPage ? "hover:text-cyan-300" : "hover:text-foreground"
              )}
            >
              Terms of Service
            </Link>
            <Link
              href="/contact"
              className={cn(
                "transition-colors",
                is3DPage ? "hover:text-cyan-300" : "hover:text-foreground"
              )}
            >
              Contact Support
            </Link>
            <Link
              href="/admin/login"
              className={cn(
                "inline-flex items-center gap-1 transition-colors font-semibold text-primary hover:underline",
                is3DPage && "text-cyan-400"
              )}
            >
              <Lock className="h-3 w-3" />
              <span>Admin Login</span>
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}