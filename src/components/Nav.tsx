"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#work", label: "Product work" },
  { href: "/#built", label: "Built" },
  { href: "/#photography", label: "Photography" },
];

/** The top rail of the board's wooden frame. */
export function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-wood text-chalk shadow-[inset_0_-1px_0_var(--color-wood-light),0_6px_14px_-6px_rgb(0_0_0/0.6)] [background-image:repeating-linear-gradient(92deg,rgb(0_0_0/0.07)_0_2px,transparent_2px_9px,rgb(255_255_255/0.03)_9px_11px,transparent_11px_23px)]">
      <nav className="board flex h-16 items-center justify-between" aria-label="Main">
        <Link href="/" onClick={() => setOpen(false)} className="font-hand text-xl font-semibold tracking-tight">
          Stephen Donnelly
        </Link>
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="rounded-sm px-3 py-2 text-[0.95rem] text-chalk/90 underline-offset-[6px] transition-colors hover:text-answer hover:underline"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li className="ml-3">
            <Link
              href="/#contact"
              className="inline-flex min-h-10 items-center bg-chalk px-4 font-hand font-semibold text-slate transition-colors hover:bg-answer"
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
          <span className={`absolute h-0.5 w-6 bg-chalk transition-transform ${open ? "rotate-45" : "-translate-y-1.5"}`} />
          <span className={`absolute h-0.5 w-6 bg-chalk transition-transform ${open ? "-rotate-45" : "translate-y-1.5"}`} />
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="board flex flex-col bg-slate-2 pb-4 md:hidden">
          {[...links, { href: "/#contact", label: "Contact" }].map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block border-b border-chalk/15 py-3 font-hand text-2xl"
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
