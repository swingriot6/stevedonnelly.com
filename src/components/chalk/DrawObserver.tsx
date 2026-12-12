"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/** Marks each .draw annotation as drawn the first time it scrolls into view. */
export function DrawObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<SVGElement>(".draw:not(.is-drawn)"));
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-drawn"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-drawn");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    // marks already in the first viewport draw on load, without waiting for a scroll
    const vh = window.innerHeight;
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < vh) el.classList.add("is-drawn");
      else io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);
  return null;
}
