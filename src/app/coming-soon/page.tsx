import type { Metadata } from "next";
import Image from "next/image";
import { comingSoon, hero, site } from "@/content/site";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function ComingSoon() {
  return (
    <main id="main" className="flex flex-1 items-center py-12 md:py-16">
      <div className="wrap grid items-center gap-10 md:grid-cols-12">
        <div className="md:col-span-7 lg:col-span-8">
          <h1 className="text-[clamp(2.75rem,6.4vw,5.25rem)] leading-[1.02] font-semibold tracking-[-0.035em]">
            {hero.headline.map((line, i) => (
              <span key={line} className={`block ${i === 1 ? "text-accent" : ""}`}>
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-ink-2 md:text-xl md:leading-relaxed">
            {comingSoon.intro}
          </p>
          <p className="mt-4 max-w-[52ch] text-lg leading-relaxed font-medium text-ink md:text-xl md:leading-relaxed">
            {comingSoon.status}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button href={`mailto:${site.email}`}>Email me</Button>
            <Button href={site.linkedin} variant="secondary">
              LinkedIn
            </Button>
          </div>
        </div>
        <div className="row-start-1 md:col-span-5 md:row-start-auto lg:col-span-4">
          <div className="w-36 overflow-hidden rounded-2xl bg-band md:w-full">
            <Image
              src="/images/stephen-donnelly.jpg"
              alt="Black and white portrait of Stephen Donnelly, laughing and looking down, in a dark jacket"
              width={832}
              height={832}
              preload
              sizes="(min-width: 1024px) 360px, (min-width: 768px) 40vw, 144px"
              className="aspect-[4/5] w-full object-cover mix-blend-multiply"
            />
          </div>
        </div>
      </div>
    </main>
  );
}
