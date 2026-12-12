import type { Metadata } from "next";
import Link from "next/link";
import { ips } from "@/content/ips";
import { built, site } from "@/content/site";
import { ChalkButton } from "@/components/chalk/Button";
import { Arrow, Circled, Struck } from "@/components/chalk/marks";

export const metadata: Metadata = {
  title: "Instant Photo Share case study",
  description:
    "How Stephen Donnelly designed and built a live event photo delivery and printing platform from 0 to 1 with Claude Code.",
};

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-dashed border-chalk/25 py-14 md:grid-cols-12 md:gap-6 md:py-20">
      <h2 className="chalk text-[clamp(1.9rem,3.2vw,2.6rem)] leading-[1.1] font-semibold md:sticky md:top-28 md:col-span-4 md:self-start">{title}</h2>
      <div className="min-w-0 md:col-span-8">{children}</div>
    </section>
  );
}

export default function IpsCaseStudy() {
  return (
    <article className="pt-12 pb-10 md:pt-20">
      <div className="board">
        <Link href="/#built" className="font-hand text-lg text-chalk-dim underline hover:text-answer">
          Back to things I&rsquo;ve built
        </Link>
        <h1 className="chalk mt-8 text-[clamp(3rem,9vw,6rem)] leading-[1] font-semibold">{ips.title}</h1>
        <p className="chalk mt-4 text-[clamp(1.5rem,3vw,2.25rem)] leading-snug font-medium text-answer">{ips.subtitle}</p>

        {/* projector screen for the demo */}
        <div className="relative mt-14">
          <div aria-hidden className="relative z-10 mx-[-12px] h-5 rounded-full bg-gradient-to-b from-[#c9c8c2] via-[#8e8d87] to-[#5b5a55]" />
          <div className="bg-screen px-3 pt-3 pb-8 shadow-[0_24px_40px_-18px_rgb(0_0_0/0.75)] md:px-5 md:pt-5 md:pb-10">
            {built.ips.demoVideo ? (
              <video controls preload="metadata" className="aspect-video w-full bg-black">
                <source src={built.ips.demoVideo} />
              </video>
            ) : (
              <div className="grid aspect-video w-full place-items-center bg-[#e7e4da] text-screen-ink">
                <p className="px-6 text-center text-lg">60-second demo coming soon</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-16">
          <dl className="grid gap-10 sm:grid-cols-2 md:max-w-3xl">
            <div>
              <dt className="text-chalk-dim">Prints confirmed, three fully reviewed events</dt>
              <dd className="mt-2 font-hand text-5xl font-semibold text-answer">358 of 358</dd>
            </div>
            <div>
              <dt className="text-chalk-dim">Median order to print</dt>
              <dd className="mt-2 font-hand text-5xl font-semibold whitespace-nowrap">
                <Struck>31 s</Struck> <Arrow color="answer" /> <Circled>9 s</Circled>
              </dd>
            </div>
          </dl>
          <p className="measure mt-8 font-hand text-xl leading-relaxed text-chalk-dim">
            Camera to uploaded took a median of 13 to 15 seconds, and the server logged zero errors during the reviewed events.
          </p>
        </div>

        <div className="mt-16">
          <Part title="At a glance">
            <dl className="divide-y divide-dashed divide-chalk/20">
              {ips.glance.map((g) => (
                <div key={g.k} className="grid gap-1 py-4 sm:grid-cols-4 sm:gap-6">
                  <dt className="font-hand text-lg font-semibold">{g.k}</dt>
                  <dd className="text-chalk-dim sm:col-span-3">{g.v}</dd>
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
            <p className="chalk measure mt-10 text-[1.75rem] leading-snug font-semibold text-answer">
              <span className="text-chalk">The thesis:</span> {ips.thesis}
            </p>
          </Part>

          <Part title="Who it’s for">
            <dl className="measure space-y-5">
              {ips.users.map((u) => (
                <div key={u.who}>
                  <dt className="font-hand text-xl font-semibold">{u.who}</dt>
                  <dd className="text-chalk-dim">{u.need}</dd>
                </div>
              ))}
            </dl>
          </Part>

          <Part title="How it evolved">
            <ol className="relative space-y-12 border-l-2 border-chalk/40 pl-8">
              {ips.timeline.map((t) => (
                <li key={t.title} className="relative">
                  <span aria-hidden className="absolute top-2 -left-[2.42rem] h-3.5 w-3.5 rounded-full bg-answer" />
                  <p className="font-hand text-lg text-answer">{t.when} 2026</p>
                  <h3 className="chalk mt-1 text-2xl font-semibold">{t.title}</h3>
                  <p className="measure mt-3 text-chalk-dim">{t.body}</p>
                  {t.when === "October" && (
                    <p aria-hidden className="erased mt-4 text-2xl">QR card → kiosk → pick → print</p>
                  )}
                </li>
              ))}
            </ol>
          </Part>

          <Part title="Key decisions and trade-offs">
            <ol className="space-y-10">
              {ips.decisions.map((d, i) => (
                <li key={d.title} className="grid gap-2 sm:grid-cols-[3rem_1fr]">
                  <span className="font-hand text-3xl font-semibold text-answer">{i + 1}.</span>
                  <div>
                    <h3 className="font-hand text-2xl font-semibold">{d.title}</h3>
                    <p className="measure mt-2 text-chalk-dim">{d.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Part>

          <Part title="Results from the field">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[38rem] border-collapse text-left">
                <thead>
                  <tr className="border-b-2 border-chalk/50 font-hand text-lg">
                    {["Event", "Guests", "Photos", "Prints confirmed", "Median order to print"].map((h) => (
                      <th key={h} scope="col" className="py-3 pr-4 font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="tabular-nums">
                  {ips.events.map((e) => (
                    <tr key={e.name} className="border-b border-dashed border-chalk/20">
                      <th scope="row" className="py-3 pr-4 font-normal">{e.name}</th>
                      <td className="py-3 pr-4 text-chalk-dim">{e.guests}</td>
                      <td className="py-3 pr-4 text-chalk-dim">{e.photos}</td>
                      <td className="py-3 pr-4">{e.prints}</td>
                      <td className={`py-3 pr-4 ${e.median === "9 s" ? "font-semibold text-answer" : "text-chalk-dim"}`}>{e.median}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="measure mt-10 space-y-3 text-chalk-dim">
              <li><strong className="text-chalk">Camera to uploaded:</strong> median 13 to 15 seconds at every reviewed event, with one missing frame out of more than 1,900.</li>
              <li><strong className="text-chalk">Zero server errors</strong> during all three reviewed events.</li>
              <li><strong className="text-chalk">Thumbnails cut from about 1 MB to 75 KB</strong> with image transformations, keeping originals for prints.</li>
              <li><strong className="text-chalk">Guests chose prints:</strong> at Event D, 61 of 76 guests printed.</li>
            </ul>

            <h3 className="chalk mt-14 text-2xl font-semibold">What the data changed</h3>
            <ul className="mt-6 space-y-5">
              {ips.dataChanged.map((d) => (
                <li key={d.saw} className="grid gap-2 md:grid-cols-[1fr_auto_1fr] md:items-start md:gap-4">
                  <p className="text-chalk-dim">{d.saw}</p>
                  <Arrow className="hidden md:inline-block" />
                  <p>{d.built}</p>
                </li>
              ))}
            </ul>
          </Part>

          <Part title="How I built it with Claude Code">
            <p className="measure">One person, no engineering team, a production system at paying events. These practices made that work:</p>
            <ul className="measure mt-6 space-y-4 text-chalk-dim">
              {ips.howBuilt.map((h) => (
                <li key={h.t}><strong className="text-chalk">{h.t}</strong> {h.b}</li>
              ))}
            </ul>
          </Part>

          <Part title="What I learned">
            <ol className="measure space-y-6">
              {ips.learned.map((l, i) => (
                <li key={l.t} className="grid grid-cols-[2.5rem_1fr]">
                  <span className="font-hand text-2xl font-semibold text-answer">{i + 1}.</span>
                  <p><strong className="font-hand text-xl font-semibold">{l.t}</strong> <span className="text-chalk-dim">{l.b}</span></p>
                </li>
              ))}
            </ol>
          </Part>

          <Part title="What’s next">
            <ul className="measure space-y-4">
              {ips.next.map((n) => (
                <li key={n.t}><strong className="font-hand text-xl font-semibold">{n.t}</strong> <span className="text-chalk-dim">{n.b}</span></li>
              ))}
            </ul>
          </Part>

          <Part title="What this shows about how I work">
            <ul className="measure space-y-5">
              {ips.shows.map((s) => (
                <li key={s.t}><strong className="font-hand text-xl font-semibold text-answer">{s.t}</strong> <span className="text-chalk-dim">{s.b}</span></li>
              ))}
            </ul>
            <div className="mt-12 flex flex-wrap gap-4">
              <ChalkButton href={`mailto:${site.email}`} variant="primary">Email me</ChalkButton>
              <ChalkButton href="/#work">See my product work</ChalkButton>
            </div>
          </Part>
        </div>
      </div>
    </article>
  );
}
