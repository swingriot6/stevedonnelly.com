"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#work", label: "Product work" },
  { href: "/#built", label: "Built" },
  { href: "/#photography", label: "Photography" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // Pages with a dark header get light nav text until the bar becomes solid.
  const onDark = pathname.startsWith("/work/") && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-line/80 bg-paper/85 backdrop-blur-md"
          : "border-b border-transparent"
      } ${onDark ? "text-white" : "text-ink"}`}
    >
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Main">
        <Link href="/" className="group flex items-baseline gap-2" onClick={() => setOpen(false)}>
          <span className="font-serif text-2xl leading-none tracking-tight">Stephen Donnelly</span>
          <span className="hidden h-1.5 w-1.5 rounded-full bg-accent transition-transform group-hover:scale-150 sm:inline-block" />
        </Link>

        <ul className="hidden items-center gap-8 text-sm md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={`transition-colors hover:text-accent ${onDark ? "text-white/75" : "text-ink-2"}`}>
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/#contact"
              className={`rounded-full px-4 py-2 transition-colors hover:bg-accent hover:text-white ${onDark ? "bg-white text-ink" : "bg-ink text-paper"}`}
            >
              Contact
            </Link>
          </li>
        </ul>

        <button
          type="button"
          className="relative h-10 w-10 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span
            className={`absolute left-2 right-2 h-px bg-current transition-transform ${open ? "top-1/2 rotate-45" : "top-[40%]"}`}
          />
          <span
            className={`absolute left-2 right-2 h-px bg-current transition-transform ${open ? "top-1/2 -rotate-45" : "top-[60%]"}`}
          />
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="container-x flex flex-col gap-1 pb-6 md:hidden">
          {[...links, { href: "/#contact", label: "Contact" }].map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block border-b border-line py-3 font-serif text-3xl"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
