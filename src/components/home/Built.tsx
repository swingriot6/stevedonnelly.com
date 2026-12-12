import Link from "next/link";
import { built } from "@/content/site";
import { Button, Pending } from "../ui/Button";

export function Built() {
  const { ips } = built;
  return (
    <section id="built" className="bg-band py-16 md:py-24">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12 md:gap-10">
          <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-semibold tracking-[-0.03em] md:col-span-5">
            Things I&rsquo;ve built
          </h2>
          <p className="measure text-muted md:col-span-7 md:pt-1">{built.intro}</p>
        </div>

        {/* featured case study */}
        <article className="mt-12 overflow-hidden rounded-2xl border border-line bg-white md:mt-16">
          <div className="grid md:grid-cols-12">
            <div className="p-7 md:col-span-7 md:p-10">
              <h3 className="text-[clamp(1.75rem,3vw,2.4rem)] leading-tight font-semibold tracking-[-0.02em]">{ips.name}</h3>
              <p className="mt-4 text-lg text-ink-2">{ips.tagline}</p>
              <p className="mt-4 text-muted">{ips.problem}</p>
              <p className="mt-5 rounded-lg bg-accent-soft px-4 py-3 text-ink"><span className="font-semibold">The bet:</span> {ips.thesis}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/work/instant-photo-share">Read the case study</Button>
                {ips.demoVideo ? (
                  <Button href={ips.demoVideo} variant="secondary">Watch the 60-second demo</Button>
                ) : (
                  <Pending>Demo video coming soon</Pending>
                )}
              </div>
            </div>
            <div className="border-t border-line bg-band/60 p-7 md:col-span-5 md:border-t-0 md:border-l md:p-10">
              <p className="meta">From the field</p>
              <ul className="mt-4 divide-y divide-line">
                <li className="py-4 first:pt-0">
                  <p className="text-ink"><span className="font-semibold text-accent">358 of 358</span> prints confirmed at the three events reviewed in full.</p>
                </li>
                <li className="py-4">
                  <p className="text-ink">Median order to print cut from <span className="font-semibold text-accent">31 to 9 seconds</span>.</p>
                </li>
                <li className="py-4">
                  <p className="text-ink">Running at <span className="font-semibold text-accent">5 live events</span> since October 2026.</p>
                </li>
              </ul>
              <p className="meta mt-6">Stack</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {ips.stack.map((s) => (
                  <li key={s} className="rounded-full border border-line bg-white px-3 py-1 text-sm text-ink-2">{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        <ul className="mt-5 grid items-start gap-5 md:grid-cols-2">
          {built.others.map((o) => (
            <li key={o.name} className="flex flex-col rounded-xl border border-line bg-white p-6 md:p-7">
              <h3 className="text-[1.3rem] font-semibold">{o.name}</h3>
              <p className="mt-1 text-[0.95rem] text-ink-2">{o.kicker}</p>
              <p className="mt-3 text-muted">{o.body}</p>
              {o.href && (
                <Link href={o.href} className="mt-5 font-medium text-accent hover:text-accent-ink">
                  {o.cta} <span aria-hidden>&rarr;</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
