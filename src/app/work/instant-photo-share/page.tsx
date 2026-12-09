import type { Metadata } from "next";
import Link from "next/link";
import { ips } from "@/content/ips";
import { built } from "@/content/site";

export const metadata: Metadata = {
  title: "Instant Photo Share case study",
  description:
    "How Stephen Donnelly designed and built a live event photo delivery and printing platform from 0 to 1 with Claude Code.",
};

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="reveal grid gap-6 border-t border-line py-14 md:grid-cols-12 md:gap-10 md:py-20">
      <h2 className="eyebrow text-muted md:col-span-3 md:pt-2">{label}</h2>
      <div className="md:col-span-9">{children}</div>
    </section>
  );
}

export default function IpsCaseStudy() {
  return (
    <article>
      {/* Header */}
      <header className="bg-night pt-32 pb-16 text-white md:pt-44 md:pb-24">
        <div className="container-x">
          <Link href="/#built" className="eyebrow text-white/50 hover:text-white">
            ← Things I’ve built
          </Link>
          <p className="eyebrow rise mt-10 text-white/50">Case study · Side project</p>
          <h1 className="rise mt-5 font-serif text-[clamp(3.5rem,10vw,8.5rem)] leading-[0.92] tracking-[-0.02em]">
            {ips.title}
          </h1>
          <p className="rise mt-6 max-w-2xl font-serif text-2xl text-white/70 italic md:text-3xl" style={{ animationDelay: "150ms" }}>
            {ips.subtitle}
          </p>

          <div className="rise mt-14 overflow-hidden rounded-2xl ring-1 ring-white/10" style={{ animationDelay: "300ms" }}>
            {built.ips.demoVideo ? (
              <video controls preload="metadata" className="aspect-video w-full bg-black">
                <source src={built.ips.demoVideo} />
              </video>
            ) : (
              <div className="grid aspect-video w-full place-items-center bg-[radial-gradient(ellipse_at_70%_20%,#2c47c766,transparent_55%),linear-gradient(135deg,#1c1b21,#0b0a0d)]">
                <div className="flex flex-col items-center gap-5 text-center">
                  <span className="grid h-20 w-20 place-items-center rounded-full border border-white/25 bg-white/5">
                    <svg width="18" height="22" viewBox="0 0 10 12" aria-hidden className="translate-x-0.5">
                      <path d="M0 0l10 6-10 6z" fill="currentColor" />
                    </svg>
                  </span>
                  <p className="text-white/60">60-second demo coming soon</p>
                </div>
              </div>
            )}
          </div>

          <dl className="mt-14 grid grid-cols-2 gap-y-8 border-t border-white/10 pt-10 md:grid-cols-4">
            {ips.headline.map((h) => (
              <div key={h.label} className="pr-6">
                <dt className="font-serif text-4xl tracking-tight md:text-5xl">{h.value}</dt>
                <dd className="mt-2 text-sm leading-snug text-white/55">{h.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <div className="container-x">
        <Block label="At a glance">
          <dl className="divide-y divide-line">
            {ips.glance.map((g) => (
              <div key={g.k} className="grid gap-2 py-4 sm:grid-cols-4">
                <dt className="font-medium">{g.k}</dt>
                <dd className="leading-relaxed text-ink-2 sm:col-span-3">{g.v}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block label="The problem">
          <div className="space-y-5 text-lg leading-[1.75] text-ink-2">
            {ips.problem.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <blockquote className="mt-10 rounded-2xl bg-accent-soft p-8 md:p-10">
            <p className="eyebrow text-accent">The thesis</p>
            <p className="mt-4 font-serif text-3xl leading-tight md:text-4xl">{ips.thesis}</p>
          </blockquote>
        </Block>

        <Block label="Who it’s for">
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {ips.users.map((u) => (
              <div key={u.who} className="bg-paper p-6 md:p-8">
                <p className="font-serif text-2xl">{u.who}</p>
                <p className="mt-2 leading-relaxed text-muted">{u.need}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block label="How it evolved">
          <ol className="relative space-y-10 border-l border-line pl-8">
            {ips.timeline.map((t) => (
              <li key={t.title} className="relative">
                <span className="absolute top-2 -left-[2.3rem] h-3 w-3 rounded-full border-2 border-paper bg-accent" />
                <p className="eyebrow text-accent">{t.when} 2026</p>
                <h3 className="mt-2 font-serif text-3xl tracking-tight">{t.title}</h3>
                <p className="mt-3 leading-[1.75] text-ink-2">{t.body}</p>
              </li>
            ))}
          </ol>
        </Block>

        <Block label="Key decisions and trade-offs">
          <ol className="grid gap-5 md:grid-cols-2">
            {ips.decisions.map((d, i) => (
              <li key={d.title} className="rounded-2xl border border-line p-6 md:p-8">
                <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-serif text-2xl leading-tight">{d.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-2">{d.body}</p>
              </li>
            ))}
          </ol>
        </Block>

        <Block label="Results from the field">
          <div className="overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead className="bg-paper-2 text-muted">
                <tr>
                  {["Event", "Guests", "Photos", "Prints confirmed", "Median order to print"].map((h) => (
                    <th key={h} scope="col" className="eyebrow px-5 py-4 font-normal">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {ips.events.map((e) => (
                  <tr key={e.name}>
                    <th scope="row" className="px-5 py-4 font-medium">{e.name}</th>
                    <td className="px-5 py-4 text-ink-2">{e.guests}</td>
                    <td className="px-5 py-4 text-ink-2">{e.photos}</td>
                    <td className="px-5 py-4 font-medium">{e.prints}</td>
                    <td className={`px-5 py-4 ${e.median === "9 s" ? "font-medium text-accent" : "text-ink-2"}`}>{e.median}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-8 grid gap-3 text-ink-2 sm:grid-cols-2">
            <li><strong className="text-ink">Camera to uploaded:</strong> median 13 to 15 seconds at every reviewed event, with one missing frame out of more than 1,900.</li>
            <li><strong className="text-ink">Zero server errors</strong> during all three reviewed events.</li>
            <li><strong className="text-ink">Thumbnails cut from about 1 MB to 75 KB</strong> with image transformations, keeping originals for prints.</li>
            <li><strong className="text-ink">Guests chose prints:</strong> at Event D, 61 of 76 guests printed.</li>
          </ul>

          <h3 className="mt-14 font-serif text-3xl">What the data changed</h3>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {ips.dataChanged.map((d) => (
              <li key={d.saw} className="grid gap-2 py-4 md:grid-cols-2 md:gap-8">
                <p className="text-muted">{d.saw}</p>
                <p className="flex gap-3"><span aria-hidden className="text-accent">→</span>{d.built}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block label="How I built it with Claude Code">
          <p className="text-lg leading-relaxed text-ink-2">
            One person, no engineering team, a production system at paying events. These practices made that work:
          </p>
          <ul className="mt-6 space-y-4">
            {ips.howBuilt.map((h) => (
              <li key={h.t} className="leading-relaxed text-ink-2"><strong className="text-ink">{h.t}</strong> {h.b}</li>
            ))}
          </ul>
        </Block>

        <Block label="What I learned">
          <ol className="space-y-6">
            {ips.learned.map((l, i) => (
              <li key={l.t} className="flex gap-5">
                <span className="font-serif text-4xl leading-none text-accent">{i + 1}</span>
                <p className="leading-relaxed text-ink-2"><strong className="block font-serif text-2xl font-normal text-ink">{l.t}</strong>{l.b}</p>
              </li>
            ))}
          </ol>
        </Block>

        <Block label="What’s next">
          <ul className="space-y-4 text-lg leading-relaxed text-ink-2">
            {ips.next.map((n) => (
              <li key={n.t}><strong className="text-ink">{n.t}</strong> {n.b}</li>
            ))}
          </ul>
        </Block>
      </div>

      <section className="bg-night py-20 text-white md:py-28">
        <div className="container-x">
          <p className="eyebrow text-white/50">What this shows about how I work</p>
          <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-5">
            {ips.shows.map((s) => (
              <li key={s.t} className="bg-night p-6">
                <p className="font-serif text-2xl leading-tight">{s.t}</p>
                <p className="mt-3 text-sm leading-relaxed text-white/60">{s.b}</p>
              </li>
            ))}
          </ul>
          <div className="mt-14 flex flex-wrap gap-3">
            <Link href="/#contact" className="rounded-full bg-white px-5 py-3 text-ink hover:bg-accent hover:text-white">
              Get in touch
            </Link>
            <Link href="/#work" className="rounded-full border border-white/25 px-5 py-3 hover:border-white">
              See my product work
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
