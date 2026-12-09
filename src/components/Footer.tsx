import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-x flex flex-col gap-6 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>
          <span className="text-ink">Stephen Donnelly</span> · Product Manager · Pittsburgh, PA
        </p>
        <p>
          Designed and built by me, with{" "}
          <Link href="/how-i-built-this" className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent">
            Claude Code
          </Link>
          . © 2026
        </p>
        <ul className="flex gap-5">
          <li>
            <a href={`mailto:${site.email}`} className="hover:text-accent">Email</a>
          </li>
          <li>
            <a href={site.linkedin} className="hover:text-accent" target="_blank" rel="noreferrer">LinkedIn</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
