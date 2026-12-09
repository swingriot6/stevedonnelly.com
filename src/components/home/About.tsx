import Image from "next/image";
import { about, site } from "@/content/site";
import { SectionHeader } from "../Section";

export function About() {
  return (
    <section id="about" className="py-24 md:py-36">
      <div className="container-x">
        <SectionHeader index="01" label="About" title={about.heading} />

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-10">
          <figure className="reveal md:col-span-4 md:col-start-1">
            <div className="sticky top-28">
              <div className="overflow-hidden rounded-2xl bg-night">
                <Image
                  src="/images/stephen.jpg"
                  alt="Portrait of Stephen Donnelly"
                  width={819}
                  height={1024}
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="eyebrow mt-4 text-muted">Pittsburgh, PA</figcaption>
            </div>
          </figure>

          <div className="md:col-span-7 md:col-start-6">
            <div className="space-y-6 text-lg leading-[1.75] text-ink-2">
              {about.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={`reveal ${i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:font-serif first-letter:mt-1.5 first-letter:text-[4.4rem] first-letter:leading-[0.78] first-letter:text-ink" : ""}`}
                >
                  {p}
                </p>
              ))}
              {site.youtubeChannel && (
                <p className="reveal">
                  <a
                    href={site.youtubeChannel}
                    target="_blank"
                    rel="noreferrer"
                    className="text-accent underline underline-offset-4"
                  >
                    Watch the lessons →
                  </a>
                </p>
              )}
            </div>

            <h3 className="reveal eyebrow mt-16 text-muted">What I bring to a product team</h3>
            <ul className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {about.strengths.map((s, i) => (
                <li key={s.title} className="reveal bg-paper p-6 md:p-8">
                  <span className="font-mono text-xs text-accent">0{i + 1}</span>
                  <p className="mt-3 font-serif text-2xl leading-tight">{s.title}</p>
                  <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
                </li>
              ))}
            </ul>

            <p className="reveal mt-10 border-l-2 border-accent pl-5 text-sm leading-relaxed text-muted">
              <span className="text-ink">Education.</span> {about.education}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
