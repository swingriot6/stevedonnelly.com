import { about, site } from "@/content/site";
import { Tick, Underlined } from "../chalk/marks";

export function About() {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="board grid gap-14 md:grid-cols-12 md:gap-6">
        <h2 className="chalk text-[clamp(2.25rem,4.2vw,3.25rem)] leading-[1.08] font-semibold text-balance md:sticky md:top-28 md:col-span-5 md:self-start">
          I started out teaching. I never stopped thinking about <Underlined>the learner.</Underlined>
        </h2>

        <div className="md:col-span-7">
          <div className="measure space-y-6 text-chalk">
            {about.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {site.youtubeChannel && (
              <p>
                <a href={site.youtubeChannel} target="_blank" rel="noreferrer" className="font-hand text-answer underline">
                  Watch the lessons
                </a>
              </p>
            )}
          </div>

          <h3 className="chalk mt-16 text-3xl font-semibold">What I bring to a product team</h3>
          <ul className="measure mt-8 space-y-7">
            {about.strengths.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <Tick delay={150 + i * 120} />
                <p>
                  <strong className="font-hand text-xl font-semibold text-chalk">{s.title}</strong>{" "}
                  <span className="text-chalk-dim">{s.body}</span>
                </p>
              </li>
            ))}
          </ul>

          <p className="measure mt-14 border-t border-dashed border-chalk/25 pt-6 text-chalk-dim">
            <strong className="text-chalk">Education.</strong> {about.education}
          </p>
        </div>
      </div>
    </section>
  );
}
