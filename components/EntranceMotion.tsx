"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function EntranceMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) return;

    const elements = document.querySelectorAll<HTMLElement>(
      ".home > .section, .home > .home-lower, .home > .live-banner"
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;

          const el = target as HTMLElement;

          observer.unobserve(el);

          if (el.dataset.revealed === "true") return;

          el.dataset.revealed = "true";
          el.classList.remove("reveal-pending");
          el.classList.add("entered");
        });
      },
      { threshold: 0.07 }
    );

    elements.forEach((el) => {
      if (el.dataset.revealed === "true") return;

      if (
        el.getBoundingClientRect().top <
        window.innerHeight
      ) {
        el.dataset.revealed = "true";
        return;
      }

      el.classList.add("reveal-pending");
      observer.observe(el);
    });

    return () => {
      observer.disconnect();

      elements.forEach((el) =>
        el.classList.remove("reveal-pending")
      );
    };
  }, [pathname]);

  return null;
}