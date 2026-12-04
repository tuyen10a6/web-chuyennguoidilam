"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SHOW: Keyframe[] = [
  { opacity: 0, transform: "translateY(16px)" },
  { opacity: 1, transform: "none" },
];

/**
 * Fades `.reveal` elements in when they scroll into view, on every route change.
 *
 * Uses the Web Animations API instead of toggling a class: this effect can run
 * before React has hydrated the page, and changing `className` on server HTML
 * makes hydration fail. An animation leaves every attribute untouched.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    // Without motion preference the CSS never hides `.reveal`, so nothing to do.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const reveals = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const show = (el: Element, duration: number) =>
      el.animate(SHOW, { duration, easing: "ease", fill: "forwards" });

    if (!("IntersectionObserver" in window)) {
      reveals.forEach((el) => show(el, 0));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show(entry.target, 600);
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );
    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
