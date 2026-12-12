import Image from "next/image";
import { hero, site } from "@/content/site";
import { ChalkButton } from "../chalk/Button";
import { Circled } from "../chalk/marks";
import { Tape } from "../chalk/Tape";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-12 pb-12 md:pt-20 md:pb-32">
      {/* an earlier lesson, mostly erased */}
      <p aria-hidden className="erased absolute bottom-24 left-[44%] hidden rotate-[-2deg] text-5xl leading-tight lg:block">
        Today&rsquo;s lesson:
        <br />
        <span className="pl-16">long division</span>
      </p>

      <div className="board relative grid gap-12 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-9">
          <h1 className="chalk text-[clamp(3rem,6.2vw,5rem)] leading-[1.02] font-semibold tracking-[-0.02em] text-balance">
            <span className="block">Product manager.</span>
            <span className="block text-answer">Builder.</span>
            {/* the career change, written as a correction to the board */}
            <span className="relative mt-[0.5em] block md:mt-[0.42em]">
              <span aria-hidden className="absolute -top-[0.74em] left-[0.1em] rotate-[-3deg] text-[0.6em] text-correct">
                Former
              </span>
              {/* insertion caret, just before the word */}
              <svg aria-hidden viewBox="0 0 40 30" className="absolute top-[0.12em] -left-[0.42em] hidden h-[0.42em] w-[0.5em] overflow-visible text-correct md:block" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" filter="url(#chalk-stroke)">
                <path d="M4 28 L20 4 L36 28" />
              </svg>
              <span className="sr-only">Former </span>
              teacher.
            </span>
          </h1>

          <p className="measure mt-10 text-xl leading-relaxed text-chalk md:text-[1.35rem]">{hero.subhead}</p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <ChalkButton id="hero-email" href={`mailto:${site.email}`} variant="primary">
              Email me
            </ChalkButton>
            <ChalkButton href="#video">Watch my story</ChalkButton>
          </div>
        </div>

        <div className="flex flex-col md:col-span-3 md:block md:pt-2">
          <figure className="relative order-2 mx-auto mt-16 md:mt-0 w-[min(17rem,72%)] rotate-[2.5deg] bg-[#f4f1e8] p-2.5 pb-10 shadow-[0_18px_30px_-12px_rgb(0_0_0/0.7)] md:w-full md:max-w-[16rem]">
            <Tape className="-top-3 left-6 rotate-[-8deg]" />
            <Tape className="-top-3 right-4 rotate-[6deg]" />
            <Image
              src="/images/stephen.jpg"
              alt="Stephen Donnelly, smiling, in a grey suit"
              width={819}
              height={1024}
              preload
              sizes="(min-width: 768px) 288px, 72vw"
              className="h-auto w-full"
            />
            <figcaption className="absolute inset-x-0 bottom-2.5 text-center font-hand text-base text-slate">
              Pittsburgh, PA
            </figcaption>
          </figure>

          {/* a worked problem: the proof, shown not claimed */}
          <div className="order-1 font-hand text-lg leading-snug md:mt-12">
            <p className="text-chalk-dim">
              <span className="text-chalk">Q.</span> Can a product manager ship without an engineering team?
            </p>
            <p className="mt-3 text-chalk-dim">
              <span className="text-chalk">Work:</span> Instant Photo Share. First commit 13&nbsp;April&nbsp;2026, 123
              commits, live at 5 events. At the 3 events reviewed in full, 358 of 358 prints confirmed.
            </p>
            <p className="mt-4 text-2xl font-semibold text-chalk">
              A. <Circled delay={900}>Yes.</Circled>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
