import Link from "next/link";
import { built } from "@/content/site";
import { ChalkButton } from "../chalk/Button";
import { Arrow, Circled, Struck } from "../chalk/marks";

export function Built() {
  const ips = built.ips;
  return (
    <section id="built" className="py-16 md:py-24">
      <div className="board">
        <div className="grid gap-8 md:grid-cols-12 md:gap-6">
          <h2 className="chalk text-[clamp(2.5rem,6vw,4.5rem)] leading-none font-semibold md:col-span-5">
            Things I&rsquo;ve built
          </h2>
          <p className="measure text-chalk md:col-span-7 md:pt-3">{built.intro}</p>
        </div>

        {/* Instant Photo Share: the big worked problem on the board */}
        <article className="relative mt-16 grid gap-12 border-y-2 border-chalk/40 py-14 md:mt-24 md:grid-cols-12 md:gap-6 md:py-20">
          <div className="md:col-span-6">
            <h3 className="chalk text-[clamp(2.5rem,5.4vw,4rem)] leading-[1.02] font-semibold">{ips.name}</h3>
            <p className="measure mt-6 text-xl text-chalk">{ips.tagline}</p>
            <p className="measure mt-6 text-chalk-dim">{ips.problem}</p>
            <p className="measure mt-6 font-hand text-xl leading-snug text-answer">
              <span className="font-semibold">The thesis:</span> {ips.thesis}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ChalkButton href="/work/instant-photo-share" variant="primary">
                Read the case study
              </ChalkButton>
              {ips.demoVideo ? (
                <ChalkButton href={ips.demoVideo}>Watch a demo</ChalkButton>
              ) : (
                <span className="text-chalk-dim">60-second demo coming soon</span>
              )}
            </div>
          </div>

          {/* the pivot, drawn: the old flow half-erased, the new one over it */}
          <div className="relative md:col-span-6 md:pl-6">
            <div aria-hidden className="erased text-[1.7rem] leading-relaxed">
              <p>QR card → kiosk → print</p>
              <p className="pl-10">card table · kiosk line</p>
            </div>
            <p className="mt-3 font-hand text-lg text-correct">October: I erased the kiosk.</p>
            <p className="chalk mt-4 text-[1.7rem] leading-snug font-semibold">
              guest&rsquo;s own phone <Arrow /> sign in <Arrow /> print
            </p>

            <dl className="mt-12 space-y-7">
              <div>
                <dt className="text-chalk-dim">Median time from order to print</dt>
                <dd className="mt-1 font-hand text-4xl font-semibold">
                  <Struck>31 s</Struck> <Arrow color="answer" className="mx-1" delay={400} /> <Circled delay={700}>9 s</Circled>
                </dd>
              </div>
              <div>
                <dt className="text-chalk-dim">Prints confirmed by the printer, three fully reviewed events</dt>
                <dd className="mt-1 font-hand text-4xl font-semibold text-answer">358 of 358</dd>
              </div>
              <div>
                <dt className="text-chalk-dim">In production</dt>
                <dd className="mt-1 font-hand text-3xl font-semibold">5 live events since October 2026</dd>
              </div>
            </dl>
            <p className="mt-10 text-chalk-dim">
              Built with {ips.stack.slice(0, -1).join(", ")} and {ips.stack.at(-1)}.
            </p>
          </div>
        </article>

        <div className="mt-6 grid gap-x-6 gap-y-14 pt-10 md:grid-cols-2">
          {built.others.map((o) => (
            <article key={o.name}>
              <h3 className="chalk text-3xl font-semibold">{o.name}</h3>
              <p className="mt-1 font-hand text-lg text-chalk-dim">{o.kicker}</p>
              <p className="measure mt-4 text-chalk">{o.body}</p>
              {"href" in o && o.href && (
                <Link href={o.href} className="mt-5 inline-block font-hand text-lg font-semibold text-answer underline">
                  {o.cta}
                </Link>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
