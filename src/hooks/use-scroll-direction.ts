"use client";

import { useEffect, useState } from "react";

export function useScrollDirection() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const update = () => {
      const currentScrollY = window.scrollY;

      // Navbar style
      setIsScrolled(currentScrollY > 20);

      // Desktop: always visible
      if (window.innerWidth >= 1024) {
        setIsVisible(true);
        lastScrollY = currentScrollY;
        return;
      }

      // At the top, always visible
      if (currentScrollY <= 20) {
        setIsVisible(true);
        lastScrollY = currentScrollY;
        return;
      }

      // Scroll down -> hide
      if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      }

      // Scroll up -> show
      if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", update, { passive: true });

    return () => window.removeEventListener("scroll", update);
  }, []);

  return {
    isScrolled,
    isVisible,
  };
}