import Image from "next/image";
import { photography } from "@/content/site";
import { SectionHeader } from "../Section";

// Placeholder aspect ratios so the grid reads like a real photo wall until photos arrive.
const placeholders = ["4/5", "3/2", "1/1", "2/3", "4/5", "3/2", "4/5", "1/1", "2/3", "3/2", "4/5", "1/1"];

export function Photography() {
  const hasPhotos = photography.photos.length > 0;
  return (
    <section id="photography" className="bg-night py-24 text-white md:py-36">
      <div className="container-x">
        <SectionHeader dark index="04" label="Photography" title={photography.heading} intro={photography.intro} />

        <div className="mt-16 columns-2 gap-3 md:mt-24 md:columns-3 md:gap-4 [&>*]:mb-3 md:[&>*]:mb-4">
          {hasPhotos
            ? photography.photos.map((p) => (
                <figure key={p.src} className="reveal break-inside-avoid overflow-hidden rounded-xl">
                  <Image
                    src={p.src}
                    alt={p.alt}
                    width={p.width}
                    height={p.height}
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="h-auto w-full transition-transform duration-700 hover:scale-[1.03]"
                  />
                  {p.caption && <figcaption className="mt-2 text-sm text-white/50">{p.caption}</figcaption>}
                </figure>
              ))
            : placeholders.map((ratio, i) => (
                <div
                  key={i}
                  className="reveal relative break-inside-avoid overflow-hidden rounded-xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] ring-1 ring-white/10"
                  style={{ aspectRatio: ratio }}
                >
                  <span className="eyebrow absolute bottom-3 left-3 text-white/30">
                    Photo {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              ))}
        </div>

        <p className="reveal mt-14 max-w-2xl font-serif text-2xl leading-snug text-white/80 italic md:text-3xl">
          {photography.closing}
        </p>
      </div>
    </section>
  );
}
