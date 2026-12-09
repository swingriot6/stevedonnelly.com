import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How I built this site",
  description: "How Stephen Donnelly designed, wrote and built stevedonnelly.com with Claude Code and Next.js.",
};

const facts = [
  { k: "Built with", v: "Claude Code, Next.js 16, Tailwind CSS v4" },
  { k: "Hosted on", v: "Vercel" },
  { k: "Process", v: "Copy written and reviewed first, then design and build, with every step logged" },
];

export default function HowIBuiltThis() {
  return (
    <article className="pt-32 pb-24 md:pt-44 md:pb-36">
      <div className="container-x">
        <Link href="/#built" className="eyebrow text-muted hover:text-ink">← Things I’ve built</Link>
        <h1 className="rise mt-10 max-w-4xl font-serif text-[clamp(3rem,8vw,7rem)] leading-[0.95] tracking-[-0.02em]">
          How I built this site with <em className="text-accent">Claude Code</em>
        </h1>
        <p className="rise mt-8 max-w-2xl text-lg leading-relaxed text-ink-2" style={{ animationDelay: "150ms" }}>
          I designed, wrote and built this site myself with Claude Code, treating it like any other product: a clear
          audience, a written brief, content rules, and a running log of every build decision. The full write-up is
          coming soon.
        </p>
        <dl className="rise mt-14 grid max-w-4xl border-t border-line md:grid-cols-3" style={{ animationDelay: "300ms" }}>
          {facts.map((f, i) => (
            <div key={f.k} className={`py-6 md:pr-6 ${i > 0 ? "border-t border-line md:border-t-0 md:border-l md:pl-6" : ""}`}>
              <dt className="eyebrow text-muted">{f.k}</dt>
              <dd className="mt-2 leading-relaxed">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
