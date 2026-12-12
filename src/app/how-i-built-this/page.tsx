import type { Metadata } from "next";
import Link from "next/link";
import { Underlined } from "@/components/chalk/marks";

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
    <article className="pt-12 pb-28 md:pt-20 md:pb-36">
      <div className="board">
        <Link href="/#built" className="font-hand text-lg text-chalk-dim underline hover:text-answer">
          Back to things I&rsquo;ve built
        </Link>
        <h1 className="chalk mt-8 max-w-[16ch] text-[clamp(2.75rem,7vw,5rem)] leading-[1.04] font-semibold">
          How I built this site with <Underlined>Claude Code</Underlined>
        </h1>
        <p className="measure mt-10 text-xl">
          I designed, wrote and built this site myself with Claude Code, treating it like any other product: a clear
          audience, a written brief, content rules, and a running log of every build decision. The full write-up is
          coming soon.
        </p>
        <dl className="measure mt-14 space-y-6">
          {facts.map((f) => (
            <div key={f.k}>
              <dt className="font-hand text-xl font-semibold text-answer">{f.k}</dt>
              <dd className="mt-1 text-chalk-dim">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
