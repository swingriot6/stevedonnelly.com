import type { Metadata } from "next";
import Link from "next/link";
import { ips } from "@/content/ips";
import { built, site } from "@/content/site";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Instant Photo Share case study",
  description:
    "How Stephen Donnelly designed and built a live event photo delivery and printing platform from 0 to 1 with Claude Code.",
};

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-line py-12 md:grid-cols-12 md:gap-10 md:py-16">
      <h2 className="text-[clamp(1.5rem,2.4vw,1.9rem)] leading-tight font-semibold tracking-[-0.02em] md:sticky md:top-24 md:col-span-4 md:self-start">{title}</h2>
      <div className="min-w-0 md:col-span-8">{children}</div>
    </section>
  );
}

export default function IpsCaseStudy() {
  return (
    <article className="pt-12 pb-16 md:pt-16">
      <div className="wrap">
        <Link href="/#built" className="text-[0.95rem] text-muted hover:text-ink">
          <span aria-hidden>&larr;</span> Back to things I&rsquo;ve built
        </Link>
        <h1 className="mt-10 text-[clamp(2.75rem,7vw,5rem)] leading-[1.02] font-semibold tracking-[-0.035em]">{ips.title}</h1>
        <p className="measure mt-5 text-[clamp(1.2rem,2vw,1.5rem)] leading-snug text-muted">{ips.subtitle}</p>

        <dl className="mt-10 grid gap-6 border-y border-line py-6 sm:grid-cols-2 lg:grid-cols-4">
          {ips.glance.filter((g) => g.k !== "What it is" && g.k !== "Size").concat([{ k: "Status", v: "In production at live events since October 2026" }]).map((g) => (
            <div key={g.k}>
              <dt className="meta">{g.k}</dt>
              <dd className="mt-1.5 text-[0.95rem] text-ink-2">{g.v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10">
          {built.ips.demoVideo ? (
            <video controls preload="metadata" className="aspect-video w-full rounded-2xl bg-black">
              <source src={built.ips.demoVideo} />
            </video>
          ) : (
            <div className="grid aspect-video w-full place-items-center rounded-2xl border border-line bg-band">
              <div className="px-6 text-center">
                <span aria-hidden className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-ink text-white">
                  <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                </span>
                <p className="mt-4 text-muted">60-second demo coming soon</p>
              </div>
            </div>
          )}
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-line p-6">
            <p className="meta">Reliability</p>
            <p className="mt-2 text-lg text-ink"><span className="font-semibold text-accent">358 of 358</span> prints confirmed at the three events reviewed in full, with zero failures.</p>
          </div>
          <div className="rounded-xl border border-line p-6">
            <p className="meta">Speed</p>
            <p className="mt-2 text-lg text-ink">Median order to print cut from <span className="font-semibold text-accent">31 to 9 seconds</span>.</p>
          </div>
        </div>
        <p className="measure mt-5 text-muted">
          Camera to uploaded took a median of 13 to 15 seconds, and the server logged zero errors during the reviewed events.
        </p>

        <div className="mt-16">
          <Part title="At a glance">
            <dl className="divide-y divide-line border-y border-line">
              {ips.glance.filter((g) => g.k === "What it is" || g.k === "Size").map((g) => (
                <div key={g.k} className="grid gap-1 py-4 sm:grid-cols-4 sm:gap-6">
                  <dt className="font-semibold text-ink">{g.k}</dt>
                  <dd className="text-ink-2 sm:col-span-3">{g.v}</dd>
                </div>
              ))}
            </dl>
          </Part>

          <Part title="The problem">
            <div className="measure space-y-5">
              {ips.problem.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <p className="measure mt-8 rounded-lg bg-accent-soft px-5 py-4 text-xl leading-snug text-ink">
              <span className="font-semibold">The thesis:</span> {ips.thesis}
            </p>
          </Part>

          <Part title="Who it’s for">
            <ul className="grid gap-5 sm:grid-cols-2">
              {ips.users.map((u) => (
                <li key={u.who} className="rounded-xl border border-line p-5">
                  <p className="font-semibold text-ink">{u.who}</p>
                  <p className="mt-1 text-muted">{u.need}</p>
                </li>
              ))}
            </ul>
          </Part>

          <Part title="How it evolved">
            <ol className="relative space-y-10 border-l border-line-strong pl-7">
              {ips.timeline.map((t) => (
                <li key={t.title} className="relative">
                  <span aria-hidden className="absolute top-2 -left-[2.06rem] h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-white" />
                  <p className="meta">{t.when} 2026</p>
                  <h3 className="mt-1 text-xl font-semibold">{t.title}</h3>
                  <p className="measure mt-2 text-ink-2">{t.body}</p>
                </li>
              ))}
            </ol>
          </Part>

          <Part title="Key decisions and trade-offs">
            <ol className="space-y-8">
              {ips.decisions.map((d, i) => (
                <li key={d.title} className="grid gap-2 sm:grid-cols-[2.5rem_1fr]">
                  <span className="meta pt-1.5">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-lg font-semibold">{d.title}</h3>
                    <p className="measure mt-1.5 text-ink-2">{d.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Part>

          <Part title="Results from the field">
            <div className="overflow-x-auto rounded-xl border border-line">
              <table className="w-full min-w-[36rem] border-collapse text-left text-[0.96rem]">
                <thead className="bg-band">
                  <tr>
                    {["Event", "Guests", "Photos", "Prints confirmed", "Median order to print"].map((h) => (
                      <th key={h} scope="col" className="px-4 py-3 font-semibold text-ink">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="tabular-nums">
                  {ips.events.map((e) => (
                    <tr key={e.name} className="border-t border-line">
                      <th scope="row" className="px-4 py-3 font-medium text-ink">{e.name}</th>
                      <td className="px-4 py-3">{e.guests}</td>
                      <td className="px-4 py-3">{e.photos}</td>
                      <td className="px-4 py-3">{e.prints}</td>
                      <td className={`px-4 py-3 ${e.median === "9 s" ? "font-semibold text-accent" : ""}`}>{e.median}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="measure mt-8 list-disc space-y-3 pl-5 marker:text-line-strong">
              <li><strong className="text-ink">Camera to uploaded:</strong> median 13 to 15 seconds at every reviewed event, with one missing frame out of more than 1,900.</li>
              <li><strong className="text-ink">Zero server errors</strong> during all three reviewed events.</li>
              <li><strong className="text-ink">Thumbnails cut from about 1 MB to 75 KB</strong> with image transformations, keeping originals for prints.</li>
              <li><strong className="text-ink">Guests chose prints:</strong> at Event D, 61 of 76 guests printed.</li>
            </ul>

            <h3 className="mt-12 text-xl font-semibold">What the data changed</h3>
            <div className="mt-5 overflow-hidden rounded-xl border border-line">
              <div className="hidden grid-cols-2 bg-band md:grid">
                <p className="meta px-5 py-3">What I saw</p>
                <p className="meta px-5 py-3">What I built</p>
              </div>
              <ul className="divide-y divide-line">
                {ips.dataChanged.map((d) => (
                  <li key={d.saw} className="grid md:grid-cols-2">
                    <p className="px-5 pt-4 text-muted md:py-4">{d.saw}</p>
                    <p className="px-5 pt-2 pb-4 text-ink md:py-4">{d.built}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Part>

          <Part title="How I built it with Claude Code">
            <p className="measure">One person, no engineering team, a production system at paying events. These practices made that work:</p>
            <ul className="measure mt-6 space-y-4">
              {ips.howBuilt.map((h) => (
                <li key={h.t}><strong className="text-ink">{h.t}</strong> <span className="text-ink-2">{h.b}</span></li>
              ))}
            </ul>
          </Part>

          <Part title="What I learned">
            <ol className="measure space-y-5">
              {ips.learned.map((l, i) => (
                <li key={l.t} className="grid grid-cols-[2.5rem_1fr]">
                  <span className="meta pt-1">{String(i + 1).padStart(2, "0")}</span>
                  <p><strong className="text-ink">{l.t}</strong> <span className="text-ink-2">{l.b}</span></p>
                </li>
              ))}
            </ol>
          </Part>

          <Part title="What’s next">
            <ul className="measure space-y-4">
              {ips.next.map((n) => (
                <li key={n.t}><strong className="text-ink">{n.t}</strong> <span className="text-ink-2">{n.b}</span></li>
              ))}
            </ul>
          </Part>

          <Part title="What this shows about how I work">
            <ul className="measure space-y-4">
              {ips.shows.map((s) => (
                <li key={s.t}><strong className="text-ink">{s.t}</strong> <span className="text-ink-2">{s.b}</span></li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href={`mailto:${site.email}`}>Email me</Button>
              <Button href="/#work" variant="secondary">See my product work</Button>
            </div>
          </Part>
        </div>
      </div>
    </article>
  );
}
