import { work, type WorkItem } from "@/content/site";

function Outcome({ item }: { item: WorkItem }) {
  const parts: (string | { fig: string })[] = [];
  let rest = item.outcome;
  for (const f of item.figures) {
    const at = rest.indexOf(f);
    if (at < 0) continue;
    parts.push(rest.slice(0, at), { fig: f });
    rest = rest.slice(at + f.length);
  }
  parts.push(rest);
  return (
    <p className="border-t border-line pt-5 text-[1.05rem] leading-snug font-medium text-ink">
      {parts.map((p, i) => (typeof p === "string" ? p : <span key={i} className="font-semibold text-accent">{p.fig}</span>))}
    </p>
  );
}

export function Work() {
  return (
    <section id="work" className="border-t border-line pt-12 pb-16 md:pt-14 md:pb-24">
      <div className="wrap">
        <div className="grid gap-6 md:grid-cols-12 md:gap-10">
          <h2 className="text-[clamp(2rem,4vw,3rem)] leading-[1.05] font-semibold tracking-[-0.03em] md:col-span-5">
            Product work at Teacher Created Materials
          </h2>
          <p className="measure text-muted md:col-span-7 md:pt-1">{work.intro}</p>
        </div>

        <ul className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {work.items.map((item) => (
            <li key={item.title} className="flex flex-col rounded-xl border border-line bg-white p-6 md:p-7">
              <p className="meta">{item.tag}</p>
              <h3 className="mt-3 text-[1.3rem] leading-snug font-semibold tracking-[-0.01em]">{item.title}</h3>
              <p className="mt-3 mb-5 text-muted">{item.summary}</p>
              <Outcome item={item} />
              <details className="group mt-auto pt-6">
                <summary className="cursor-pointer list-none text-[0.95rem] font-medium text-accent hover:text-accent-ink [&::-webkit-details-marker]:hidden">
                  <span className="group-open:hidden">Read the details</span>
                  <span className="hidden group-open:inline">Hide the details</span>
                </summary>
                <dl className="mt-4 space-y-4 text-[0.96rem]">
                  {item.problem && (
                    <div>
                      <dt className="font-semibold text-ink">The problem</dt>
                      <dd className="mt-1 text-ink-2">{item.problem}</dd>
                    </div>
                  )}
                  <div>
                    <dt className="font-semibold text-ink">What I did</dt>
                    <dd className="mt-1 text-ink-2">{item.did}</dd>
                  </div>
                  {item.result && (
                    <div>
                      <dt className="font-semibold text-ink">Result</dt>
                      <dd className="mt-1 text-ink-2">{item.result}</dd>
                    </div>
                  )}
                </dl>
              </details>
            </li>
          ))}
        </ul>

        <div className="mt-16 md:mt-20">
          <h3 className="text-xl font-semibold">How I work</h3>
          <ol className="mt-6 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {work.howIWork.map((h, i) => (
              <li key={h.word} className="bg-white p-6">
                <p className="meta">Step {i + 1}</p>
                <p className="mt-2 text-lg font-semibold text-ink">{h.word}</p>
                <p className="mt-1 text-muted">{h.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
