import Link from "next/link";
import { built } from "@/content/site";
import { SectionHeader } from "../Section";
import { PrintStationMock } from "../PrintStationMock";

export function Built() {
  const ips = built.ips;
  return (
    <section id="built" className="py-24 md:py-36">
      <div className="container-x">
        <SectionHeader index="03" label="Things I’ve built" title="Things I’ve built" intro={built.intro} />

        {/* Featured: Instant Photo Share */}
        <article className="reveal mt-16 overflow-hidden rounded-3xl bg-night text-white md:mt-24">
          <div className="grid md:grid-cols-12">
            <div className="flex flex-col p-8 md:col-span-7 md:p-14">
              <p className="eyebrow flex items-center gap-3 text-white/50">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Featured · In production since Oct 2026
              </p>
              <h3 className="mt-6 font-serif text-5xl leading-[0.98] tracking-tight md:text-7xl">{ips.name}</h3>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{ips.tagline}</p>

              <div className="mt-8 max-w-xl space-y-4 text-white/60">
                <p>{ips.problem}</p>
                <p className="border-l-2 border-accent pl-4 text-white/85">
                  <span className="text-white">The thesis:</span> {ips.thesis}
                </p>
              </div>

              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
                {ips.stats.map((s) => (
                  <div key={s.label}>
                    <dt className="font-serif text-3xl tracking-tight md:text-4xl">{s.value}</dt>
                    <dd className="mt-1 text-xs leading-snug text-white/50 md:text-sm">{s.label}</dd>
                  </div>
                ))}
              </dl>

              <ul className="mt-8 flex flex-wrap gap-2">
                {ips.stack.map((t) => (
                  <li key={t} className="rounded-full border border-white/15 px-3 py-1 font-mono text-xs text-white/60">
                    {t}
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  href="/work/instant-photo-share"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-ink transition-colors hover:bg-accent hover:text-white"
                >
                  Read the case study <span aria-hidden>→</span>
                </Link>
                {ips.demoVideo ? (
                  <a
                    href={ips.demoVideo}
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 hover:border-white"
                  >
                    Watch a demo
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/20 px-5 py-3 text-white/45">
                    Demo video coming soon
                  </span>
                )}
              </div>
            </div>
            <div className="relative min-h-[28rem] border-t border-white/10 bg-[radial-gradient(ellipse_at_60%_30%,#2c47c755,transparent_60%)] md:col-span-5 md:border-t-0 md:border-l">
              <PrintStationMock />
            </div>
          </div>
        </article>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {built.others.map((o) => (
            <article key={o.name} className="reveal flex flex-col rounded-2xl border border-line p-8 md:p-10">
              <p className="eyebrow text-muted">{o.kicker}</p>
              <h3 className="mt-4 font-serif text-4xl tracking-tight">{o.name}</h3>
              <p className="mt-4 flex-1 leading-relaxed text-ink-2">{o.body}</p>
              {"href" in o && o.href && (
                <Link href={o.href} className="mt-6 inline-flex items-center gap-2 text-accent hover:underline">
                  {o.cta} <span aria-hidden>→</span>
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
