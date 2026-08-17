"use client";

import { usePathname } from "next/navigation";
import { useScrollDirection } from "@/hooks/use-scroll-direction";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

import ThemeToggle from "@/components/ThemeToggle";
import { Menu, ArrowRight } from "lucide-react";

import Link from "next/link";
import { navigation } from "@/config/navigation";
import NavLink from "./NavLink";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const { isScrolled, isVisible } = useScrollDirection();
  const pathname = usePathname();
  const is3DPage = pathname === "/3d";

  // Suppress public navigation bar on all admin portal routes
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-transform duration-300",
        isVisible ? "translate-y-0" : "-translate-y-full"
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-300",
          isScrolled
            ? is3DPage
              ? "mt-4 rounded-full border border-cyan-500/40 bg-slate-950/90 shadow-[0_0_30px_rgba(6,182,212,0.3)] backdrop-blur-3xl py-3 text-white"
              : "mt-4 rounded-full border border-border/20 bg-background/40 shadow-lg backdrop-blur-3xl py-3"
            : "py-5"
        )}
      >
        {/* Logo */}
        <Link href="/" className="flex flex-col">
          <span className={cn(
            "text-3xl font-bold tracking-tight",
            is3DPage ? "text-white" : "text-foreground"
          )}>
            DWH
          </span>

          <span className={cn(
            "-mt-1 text-xs uppercase tracking-[0.35em]",
            is3DPage ? "text-cyan-400 font-semibold" : "text-muted-foreground"
          )}>
            TECH SOLUTIONS
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          className={cn(
            "hidden lg:flex items-center rounded-full border p-2 backdrop-blur-3xl",
            is3DPage
              ? "border-cyan-500/30 bg-slate-950/80 shadow-[0_0_20px_rgba(6,182,212,0.2)]"
              : "border-border/20 bg-background/20"
          )}
        >
          {navigation.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          {/* Desktop CTA */}
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "default", size: "default" }),
              "hidden lg:inline-flex",
              is3DPage && "bg-cyan-400 text-slate-950 font-bold hover:bg-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.5)]"
            )}
          >
            <span>Free Consultation</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/button:translate-x-1" />
          </Link>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger
              render={
                <button
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "icon" }),
                    "lg:hidden"
                  )}
                  aria-label="Open mobile navigation menu"
                >
                  <Menu className={cn("h-6 w-6", is3DPage ? "text-white" : "text-foreground")} />
                </button>
              }
            />

            <SheetContent
              side="right"
              className={cn(
                "w-full border-none backdrop-blur-3xl",
                is3DPage ? "bg-slate-950/95 text-white" : "bg-background/90"
              )}
            >
              <div className="flex h-full flex-col">

                {/* Center Navigation */}
                <div className="flex flex-1 items-center justify-center">
                  <nav className="flex flex-col items-center gap-8">
                    {navigation.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          "text-3xl font-medium tracking-tight transition-colors",
                          is3DPage ? "text-white hover:text-cyan-400" : "text-foreground hover:text-primary"
                        )}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </nav>
                </div>

                {/* Bottom CTA */}
                <div className="flex justify-center pb-8">
                  <Link
                    href="/contact"
                    className={cn(
                      buttonVariants({ variant: "default", size: "lg" }),
                      "w-64 justify-center",
                      is3DPage && "bg-cyan-400 text-slate-950 font-bold hover:bg-cyan-300"
                    )}
                  >
                    <span>Book a Consultation</span>
                  </Link>
                </div>

              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}