import { about } from "@/content/site";

export function About() {
  return (
    <section id="about" className="bg-band py-16 md:py-24">
      <div className="wrap grid gap-10 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <h2 className="text-[clamp(1.75rem,3vw,2.4rem)] leading-tight font-semibold tracking-[-0.02em] md:sticky md:top-24">
            {about.heading}
          </h2>
        </div>
        <div className="md:col-span-8">
          <div className="measure space-y-5">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <h3 className="mt-14 text-xl font-semibold">What I bring</h3>
          <ul className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {about.strengths.map((s) => (
              <li key={s.title} className="border-t border-line-strong pt-4">
                <p className="font-semibold text-ink">{s.title}</p>
                <p className="mt-1 text-muted">{s.body}</p>
              </li>
            ))}
          </ul>
          <p className="mt-12 text-sm text-muted">{about.education}</p>
        </div>
      </div>
    </section>
  );
}
