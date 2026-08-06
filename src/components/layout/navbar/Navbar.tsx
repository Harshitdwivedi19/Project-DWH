"use client";

import { useScrollDirection } from "@/hooks/use-scroll-direction";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

import ThemeToggle from "@/components/ThemeToggle";
import { Menu} from "lucide-react";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { navigation } from "@/config/navigation";
import NavLink from "./NavLink";

import { Button } from "@/components/ui/button";

export default function Navbar() {
  const { isScrolled, isVisible } = useScrollDirection();
  return (
    <header
  className={`
    fixed
    inset-x-0
    top-0
    z-50
    transition-transform
    duration-300
    ${
      isVisible
        ? "translate-y-0"
        : "-translate-y-full"
    }
  `}
>
      <div
  className={`
    mx-auto
    flex
    max-w-7xl
    items-center
    justify-between
    px-6
    transition-all
    duration-300
    ${
      isScrolled
  ? "mt-4 rounded-full border border-border/20 bg-background/30 shadow-lg backdrop-blur-3xl py-3"
  : "py-5"
    }
  `}
>

        {/* Logo */}
        <Link href="/" className="flex flex-col">
          <span className="text-3xl font-bold tracking-tight text-foreground">
            DWH
          </span>

          <span className="-mt-1 text-xs uppercase tracking-[0.35em] text-muted-foreground">
            TECH SOLUTIONS
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
  className="
    hidden
    lg:flex
    items-center
    rounded-full
    border
    border-border/20
    bg-background/20
    p-2
    backdrop-blur-3xl
  "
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

  <Button
    className="
      group
      hidden
      lg:flex
      rounded-full
      px-6
      py-6
      bg-primary
text-primary-foreground
      transition-all
      duration-300
      hover:bg-[#1F150C]
      hover:bg-primary/90
    "
  >
    Free Consultation

    <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
  </Button>

  {/* Mobile Menu */}

  <Sheet>

    <SheetTrigger
  render={
    <Button
      variant="ghost"
      size="icon"
      className="lg:hidden rounded-full"
    />
  }
>
  <Menu className="h-6 w-6" />
</SheetTrigger>

    <SheetContent
  side="right"
  className="
w-full
border-none
bg-background/20
backdrop-blur-3xl
"
>
  <div className="flex h-full flex-col">

    {/* Center Navigation */}
    <div className="flex flex-1 items-center justify-center">
      <nav className="flex flex-col items-center gap-8">

        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="
              text-3xl
              font-medium
              tracking-tight
              transition-colors
              text-foreground
              hover:text-primary
            "
          >
            {item.label}
          </Link>
        ))}

      </nav>
    </div>

    {/* Bottom CTA */}
    <div className="flex justify-center pb-8">
  <Button
    className="
      h-12
      w-60
      rounded-full
      bg-primary
text-primary-foreground
      transition-all
      duration-300
      hover:bg-primary/90
    "
  >
    <Link href="/contact">
    Book a Consultation
  </Link>
  </Button>
</div>

  </div>
</SheetContent>

  </Sheet>

</div>
      </div>
    </header>
  );
}