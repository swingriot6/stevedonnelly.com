import { work } from "@/content/site";
import { Arrow, Circled, Struck } from "../chalk/marks";

export function Work() {
  return (
    <section id="work" className="py-16 md:py-24">
      <div className="board">
        <div className="grid gap-8 md:grid-cols-12 md:gap-6">
          <h2 className="chalk text-[clamp(2.5rem,6vw,4.5rem)] leading-none font-semibold md:col-span-5">Product work</h2>
          <p className="measure text-chalk md:col-span-7 md:pt-3">{work.intro}</p>
        </div>

        <ol className="mt-16 md:mt-24">
          {work.items.map((item, i) => (
            <li
              key={item.title}
              className="grid gap-6 border-t border-dashed border-chalk/25 py-12 md:grid-cols-12 md:gap-6 md:py-16"
            >
              <div className="md:col-span-5">
                <h3 className="chalk text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] font-semibold text-balance">
                  <span className="text-answer">{i + 1}.</span> {item.title}
                </h3>
                <p className="mt-4 text-lg text-chalk-dim">{item.summary}</p>
              </div>

              <dl className="measure space-y-5 md:col-span-7">
                {item.problem && (
                  <div>
                    <dt className="font-hand text-lg font-semibold text-chalk">Given</dt>
                    <dd className="mt-1 text-chalk-dim">{item.problem}</dd>
                  </div>
                )}
                <div>
                  <dt className="font-hand text-lg font-semibold text-chalk">Work</dt>
                  <dd className="mt-1 text-chalk-dim">{item.did}</dd>
                </div>
                {(item.shift || item.result) && (
                  <div className="pt-2">
                    <dt className="font-hand text-lg font-semibold text-answer">Answer</dt>
                    {item.shift && (
                      <dd className="mt-3 font-hand text-[1.6rem] leading-snug font-semibold text-chalk">
                        <Struck>{item.shift.before}</Struck>{" "}
                        <span className="whitespace-nowrap">
                          <Arrow color="answer" className="mx-2" delay={500} /> <Circled delay={800}>{item.shift.after}</Circled>
                        </span>
                      </dd>
                    )}
                    {item.result && (
                      <dd className={`${item.shift ? "mt-4" : "mt-2"} text-chalk`}>
                        <ResultText text={item.result} circle={item.circle} />
                      </dd>
                    )}
                  </div>
                )}
              </dl>
            </li>
          ))}
        </ol>

        {/* how I work, as a flow drawn on the board */}
        <div className="border-t border-dashed border-chalk/25 pt-14">
          <h3 className="chalk text-3xl font-semibold">How I work</h3>
          <ol className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {work.howIWork.map((h, i) => (
              <li key={h.word} className="relative">
                <p className="chalk flex items-center gap-3 text-[2.25rem] leading-none font-semibold text-answer">
                  {h.word}
                  {i < work.howIWork.length - 1 && <Arrow className="hidden text-chalk lg:inline-block" delay={200 + i * 200} />}
                </p>
                <p className="mt-3 text-chalk-dim">{h.line}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function ResultText({ text, circle }: { text: string; circle?: string }) {
  const at = circle ? text.indexOf(circle) : -1;
  if (!circle || at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <Circled delay={500}>{circle}</Circled>
      {text.slice(at + circle.length)}
    </>
  );
}
