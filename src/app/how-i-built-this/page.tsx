import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How I built this site",
  description: "How Stephen Donnelly designed, wrote and built stevedonnelly.com with Claude Code and Next.js.",
};

const facts = [
  { k: "Built with", v: "Claude Code, Impeccable, Next.js 16 and Tailwind CSS v4" },
  { k: "Hosted on", v: "Vercel" },
  { k: "Process", v: "Product brief and copy first, then a design direction, then the build, with every step logged" },
];

export default function HowIBuiltThis() {
  return (
    <article className="pt-12 pb-24 md:pt-20 md:pb-32">
      <div className="wrap">
        <Link href="/#built" className="text-[0.95rem] text-muted hover:text-ink">
          <span aria-hidden>&larr;</span> Back to things I&rsquo;ve built
        </Link>
        <h1 className="mt-8 max-w-[18ch] text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.04] font-semibold tracking-[-0.035em]">
          How I built this site with Claude Code
        </h1>
        <p className="measure mt-8 text-xl leading-relaxed">
          I designed, wrote and built this site myself with Claude Code, treating it like any other product: a clear
          audience, a written brief, content rules, and a running log of every build decision. The full write-up is
          coming soon.
        </p>
        <dl className="measure mt-12 divide-y divide-line border-y border-line">
          {facts.map((f) => (
            <div key={f.k} className="grid gap-1 py-5 sm:grid-cols-3 sm:gap-6">
              <dt className="font-semibold text-ink">{f.k}</dt>
              <dd className="text-muted sm:col-span-2">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
