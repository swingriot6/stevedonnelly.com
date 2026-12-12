import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-col gap-4 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>{site.name}. Pittsburgh, PA.</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          <li><a className="hover:text-ink" href={`mailto:${site.email}`}>{site.email}</a></li>
          <li><a className="hover:text-ink" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
          <li><Link className="hover:text-ink" href="/how-i-built-this">Built with Claude Code</Link></li>
        </ul>
      </div>
    </footer>
  );
}
