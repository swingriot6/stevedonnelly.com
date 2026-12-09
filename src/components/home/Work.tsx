import { work } from "@/content/site";
import { SectionHeader } from "../Section";

export function Work() {
  return (
    <section id="work" className="border-t border-line bg-paper-2/60 py-24 md:py-36">
      <div className="container-x">
        <SectionHeader index="02" label="Product work" title="Product work" intro={work.intro} />

        <ol className="mt-16 grid gap-5 md:mt-24 md:grid-cols-2">
          {work.items.map((item, i) => (
            <li
              key={item.title}
              className="reveal group flex flex-col rounded-2xl border border-line bg-paper p-7 transition-all duration-500 hover:-translate-y-1 hover:border-ink/30 hover:shadow-[0_24px_60px_-30px_rgba(21,20,15,0.35)] md:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="eyebrow rounded-full bg-accent-soft px-3 py-1 text-accent">{item.tag}</span>
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-8 font-serif text-3xl leading-[1.08] tracking-tight md:text-4xl">{item.title}</h3>
              <p className="mt-3 text-lg leading-snug text-ink-2 italic">{item.summary}</p>

              <dl className="mt-8 space-y-5 border-t border-line pt-6 text-[0.95rem] leading-relaxed">
                {item.problem && (
                  <div>
                    <dt className="eyebrow text-muted">Problem</dt>
                    <dd className="mt-1.5 text-ink-2">{item.problem}</dd>
                  </div>
                )}
                <div>
                  <dt className="eyebrow text-muted">What I did</dt>
                  <dd className="mt-1.5 text-ink-2">{item.did}</dd>
                </div>
                {item.result && (
                  <div>
                    <dt className="eyebrow text-accent">Result</dt>
                    <dd className="mt-1.5 font-medium text-ink">{item.result}</dd>
                  </div>
                )}
              </dl>
            </li>
          ))}
        </ol>

        <div className="reveal mt-24">
          <p className="eyebrow text-muted">How I work</p>
          <ol className="mt-6 grid border-t border-ink md:grid-cols-4">
            {work.howIWork.map((h, i) => (
              <li
                key={h.word}
                className={`py-6 md:py-8 ${i > 0 ? "border-t border-line md:border-t-0 md:border-l md:pl-6" : ""} md:pr-6`}
              >
                <p className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-accent">{i + 1}</span>
                  <span className="font-serif text-4xl tracking-tight md:text-5xl">{h.word}</span>
                </p>
                <p className="mt-2 text-muted">{h.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
