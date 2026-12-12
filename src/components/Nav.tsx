"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#built", label: "Built" },
  { href: "/#about", label: "About" },
  { href: "/#photography", label: "Photography" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <nav className="wrap flex h-16 items-center justify-between" aria-label="Main">
        <Link href="/" onClick={() => setOpen(false)} className="text-[1.05rem] font-semibold tracking-tight text-ink">
          Stephen Donnelly
        </Link>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="rounded-md px-3 py-2 text-[0.95rem] text-muted transition-colors hover:text-ink">
                {l.label}
              </Link>
            </li>
          ))}
          <li className="ml-2">
            <Link
              href="/#contact"
              className="inline-flex min-h-10 items-center rounded-full bg-ink px-4 text-[0.95rem] font-medium text-white transition-colors hover:bg-accent"
            >
              Contact
            </Link>
          </li>
        </ul>
        <button
          type="button"
          className="relative grid h-11 w-11 place-items-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span className={`absolute h-0.5 w-5 bg-ink transition-transform ${open ? "rotate-45" : "-translate-y-1"}`} />
          <span className={`absolute h-0.5 w-5 bg-ink transition-transform ${open ? "-rotate-45" : "translate-y-1"}`} />
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="wrap flex flex-col pb-4 md:hidden">
          {[...links, { href: "/#contact", label: "Contact" }].map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={() => setOpen(false)} className="block border-b border-line py-3 text-lg text-ink">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
