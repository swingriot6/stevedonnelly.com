import Image from "next/image";
import { photography } from "@/content/site";

const placeholders = ["aspect-[4/5]", "aspect-[4/5]", "aspect-[4/5]", "aspect-[4/5]", "aspect-[4/5]", "aspect-[4/5]"];

export function Photography() {
  const has = photography.photos.length > 0;
  return (
    <section id="photography" className="border-t border-line py-16 md:py-24">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12 md:gap-10">
          <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-semibold tracking-[-0.03em] md:col-span-5">
            {photography.heading}
          </h2>
          <div className="measure space-y-4 text-muted md:col-span-7 md:pt-1">
            <p>{photography.intro}</p>
            <p>{photography.closing}</p>
          </div>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-3 md:mt-16 md:grid-cols-3 md:gap-5">
          {has
            ? photography.photos.map((p) => (
                <li key={p.src}>
                  <figure>
                    <Image src={p.src} alt={p.alt} width={p.width} height={p.height} sizes="(min-width: 768px) 33vw, 50vw" className="aspect-[4/5] w-full rounded-lg object-cover grayscale" />
                    {p.caption && <figcaption className="meta mt-2">{p.caption}</figcaption>}
                  </figure>
                </li>
              ))
            : placeholders.map((a, i) => (
                <li key={i} aria-hidden className={`${a} grid place-items-center rounded-lg bg-band`}>
                  <span className="meta">Photo {i + 1}</span>
                </li>
              ))}
        </ul>
        {!has && <p className="mt-4 text-sm text-muted">Black and white event portraits are on their way.</p>}
      </div>
    </section>
  );
}
