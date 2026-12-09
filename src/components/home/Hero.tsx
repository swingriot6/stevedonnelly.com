import Link from "next/link";
import { hero } from "@/content/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 md:pt-44 md:pb-24">
      {/* soft accent glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10rem] h-[36rem] w-[36rem] rounded-full bg-accent/10 blur-3xl"
      />
      <div className="container-x relative">
        <p className="eyebrow rise flex flex-wrap items-center gap-x-3 gap-y-1 text-muted">
          {hero.eyebrow.map((e, i) => (
            <span key={e} className="flex items-center gap-3">
              {i > 0 && <span className="h-1 w-1 rounded-full bg-muted/60" />}
              {e}
            </span>
          ))}
        </p>

        <h1 className="mt-8 font-serif text-[clamp(3.5rem,11vw,10rem)] leading-[0.92] tracking-[-0.02em]">
          {hero.headline.map((line, i) => (
            <span
              key={line}
              className="rise block"
              style={{ animationDelay: `${120 + i * 140}ms` }}
            >
              {i === 1 ? <em className="text-accent">{line}</em> : line}
            </span>
          ))}
        </h1>

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12">
          <p
            className="rise text-lg leading-relaxed text-ink-2 md:col-span-6 md:text-xl"
            style={{ animationDelay: "600ms" }}
          >
            {hero.subhead}
          </p>
          <div
            className="rise flex flex-wrap items-start gap-3 md:col-span-5 md:col-start-8 md:justify-end"
            style={{ animationDelay: "720ms" }}
          >
            <Link
              href="#video"
              className="group inline-flex items-center gap-3 rounded-full bg-ink py-3 pr-5 pl-3 text-paper transition-colors hover:bg-accent"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-paper text-ink">
                <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden>
                  <path d="M0 0l10 6-10 6z" fill="currentColor" />
                </svg>
              </span>
              Watch my story
            </Link>
            <Link
              href="#built"
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-3 transition-colors hover:border-ink"
            >
              See what I’ve built
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>

        <dl
          className="rise mt-20 grid border-t border-line md:mt-28 md:grid-cols-3"
          style={{ animationDelay: "860ms" }}
        >
          {hero.proof.map((p, i) => (
            <div
              key={p.label}
              className={`py-6 md:py-8 ${i > 0 ? "border-t border-line md:border-t-0 md:border-l md:pl-8" : ""} md:pr-8`}
            >
              <dt className="font-serif text-4xl tracking-tight md:text-5xl">{p.value}</dt>
              <dd className="mt-2 max-w-[18rem] text-sm leading-relaxed text-muted">{p.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
