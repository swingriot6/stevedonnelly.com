import Image from "next/image";
import { hero, site } from "@/content/site";
import { Button } from "../ui/Button";

export function Hero() {
  return (
    <section className="pt-12 pb-14 md:pt-16 md:pb-14">
      <div className="wrap grid items-center gap-12 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-7 lg:col-span-8">
          <h1 className="text-[clamp(2.75rem,6.4vw,5.25rem)] leading-[1.02] font-semibold tracking-[-0.035em]">
            {hero.headline.map((line, i) => (
              <span key={line} className={`block ${i === 1 ? "text-accent" : ""}`}>
                {line}
              </span>
            ))}
          </h1>
          <p className="measure mt-8 text-lg leading-relaxed text-ink-2 md:text-xl md:leading-relaxed">{hero.subhead}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button id="hero-email" href={`mailto:${site.email}`}>
              Email me
            </Button>
            <Button href="#video" variant="secondary">
              Watch my story
            </Button>
          </div>
        </div>
        <div className="md:col-span-5 lg:col-span-4">
          <figure className="max-w-[15rem] overflow-hidden rounded-2xl bg-band md:mx-auto md:max-w-none">
            <Image
              src="/images/stephen-donnelly.jpg"
              alt="Black and white portrait of Stephen Donnelly, laughing and looking down, in a dark jacket"
              width={832}
              height={832}
              preload
              sizes="(min-width: 1024px) 360px, (min-width: 768px) 40vw, 88vw"
              className="aspect-[4/5] w-full object-cover mix-blend-multiply"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
