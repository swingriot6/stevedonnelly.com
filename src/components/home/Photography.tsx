import Image from "next/image";
import { photography } from "@/content/site";
import { Tape } from "../chalk/Tape";

// Placeholder tiles keep the wall's rhythm until real photos arrive.
const placeholders = [
  { r: "4/5", t: "-1.5deg" },
  { r: "3/2", t: "1deg" },
  { r: "1/1", t: "-0.5deg" },
  { r: "3/4", t: "1.5deg" },
  { r: "3/2", t: "-1deg" },
  { r: "4/5", t: "0.5deg" },
];

export function Photography() {
  const has = photography.photos.length > 0;
  return (
    <section id="photography" className="py-16 md:py-24">
      <div className="board">
        <div className="grid gap-8 md:grid-cols-12 md:gap-6">
          <h2 className="chalk text-[clamp(2.5rem,6vw,4.5rem)] leading-none font-semibold md:col-span-5">
            {photography.heading}
          </h2>
          <p className="measure text-chalk md:col-span-7 md:pt-3">{photography.intro}</p>
        </div>

        <div className="mt-16 grid grid-cols-3 items-start gap-x-4 gap-y-8 md:mt-20 md:grid-cols-3 md:gap-x-10 md:gap-y-14">
          {has
            ? photography.photos.map((p, i) => (
                <figure
                  key={p.src}
                  className="relative bg-[#f4f1e8] p-2 shadow-[0_14px_24px_-12px_rgb(0_0_0/0.7)]"
                  style={{ rotate: placeholders[i % placeholders.length].t }}
                >
                  <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-[-3deg]" />
                  <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(min-width: 768px) 33vw, 50vw" className="h-auto w-full" />
                  {p.caption && <figcaption className="pt-2 font-hand text-sm text-slate">{p.caption}</figcaption>}
                </figure>
              ))
            : placeholders.map((p, i) => (
                <div
                  key={i}
                  className="relative grid place-items-center border-2 border-dashed border-chalk/30"
                  style={{ aspectRatio: p.r, rotate: p.t }}
                >
                  <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-[-3deg] opacity-70" />
                  <span className="font-hand text-lg text-chalk-faint">photo {i + 1}</span>
                </div>
              ))}
        </div>
        {!has && <p className="mt-10 text-chalk-dim">Photos are on their way.</p>}

        <p className="chalk measure mt-14 text-[clamp(1.5rem,2.6vw,2rem)] leading-snug font-medium text-chalk-dim">
          {photography.closing}
        </p>
      </div>
    </section>
  );
}
