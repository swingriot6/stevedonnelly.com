import type { CSSProperties, ReactNode } from "react";

type Ink = "chalk" | "answer" | "correct";
const ink: Record<Ink, string> = {
  chalk: "var(--color-chalk)",
  answer: "var(--color-answer)",
  correct: "var(--color-correct)",
};

function Svg({
  children,
  className = "",
  delay = 150,
  viewBox = "0 0 200 100",
  color = "answer",
  width = 2.4,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  viewBox?: string;
  color?: Ink;
  width?: number;
}) {
  return (
    <svg
      aria-hidden
      viewBox={viewBox}
      preserveAspectRatio="none"
      className={`draw pointer-events-none absolute overflow-visible ${className}`}
      style={{ "--delay": `${delay}ms` } as CSSProperties}
      fill="none"
      stroke={ink[color]}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      filter="url(#chalk-stroke)"
    >
      {children}
    </svg>
  );
}

/** A loose hand-drawn loop around its children, the circled answer. */
export function Circled({ children, color = "answer", delay }: { children: ReactNode; color?: Ink; delay?: number }) {
  return (
    <span className="relative inline-block px-[0.35em] whitespace-nowrap">
      {children}
      <Svg color={color} delay={delay} className="-inset-x-[0.25em] -inset-y-[0.3em] h-[calc(100%+0.6em)] w-[calc(100%+0.5em)]">
        <path
          pathLength={1}
          vectorEffect="non-scaling-stroke"
          d="M150 12 C108 0 34 4 12 30 C-6 52 18 88 82 94 C140 99 194 84 197 54 C200 26 160 8 112 8 C88 8 70 11 58 15"
        />
      </Svg>
    </span>
  );
}

/** A quick underline stroke. */
export function Underlined({ children, color = "answer", delay }: { children: ReactNode; color?: Ink; delay?: number }) {
  return (
    <span className="relative inline-block">
      {children}
      <Svg color={color} delay={delay} viewBox="0 0 200 20" className="-bottom-[0.28em] left-0 h-[0.45em] w-full">
        <path pathLength={1} vectorEffect="non-scaling-stroke" d="M2 12 C50 6 120 4 198 9 M30 16 C80 13 130 13 170 15" />
      </Svg>
    </span>
  );
}

/** Crossed out in correction chalk: the "before" of a before-and-after. */
export function Struck({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block text-chalk-dim">
      <span className="sr-only">from </span>
      {children}
      <Svg color="correct" viewBox="0 0 200 40" className="inset-x-[-0.1em] top-[18%] h-[64%] w-[calc(100%+0.2em)]" width={2}>
        <path pathLength={1} vectorEffect="non-scaling-stroke" d="M2 30 C60 22 130 14 198 8 M4 12 C70 16 140 24 196 34" />
      </Svg>
    </span>
  );
}

/** A hand-drawn arrow, pointing right. */
export function Arrow({ className = "", color = "chalk", delay }: { className?: string; color?: Ink; delay?: number }) {
  return (
    <span aria-hidden className={`relative inline-block h-[0.7em] w-[1.6em] align-middle ${className}`}>
      <Svg color={color} delay={delay} viewBox="0 0 64 24" className="inset-0 h-full w-full" width={2.2}>
        <path pathLength={1} vectorEffect="non-scaling-stroke" d="M2 13 C20 11 40 12 60 12 M48 3 C53 7 57 9 61 12 C56 15 52 18 47 22" />
      </Svg>
    </span>
  );
}

/** A tick mark, drawn rather than typed. */
export function Tick({ delay }: { delay?: number }) {
  return (
    <span aria-hidden className="relative mt-[0.2em] inline-block h-[1em] w-[1.1em] shrink-0">
      <Svg color="answer" delay={delay} viewBox="0 0 24 24" className="inset-0 h-full w-full" width={2.6}>
        <path pathLength={1} vectorEffect="non-scaling-stroke" d="M3 13 C6 15 8 18 9.5 21 C13 13 17 7 22 3" />
      </Svg>
    </span>
  );
}

/** A rough chalk rectangle drawn around a block (used for buttons and boxed answers). */
export function ChalkFrame({ color = "chalk", delay }: { color?: Ink; delay?: number }) {
  return (
    <Svg color={color} delay={delay} className="-inset-[3px] h-[calc(100%+6px)] w-[calc(100%+6px)]" width={1.8}>
      <path
        pathLength={1}
        vectorEffect="non-scaling-stroke"
        d="M4 6 C60 3 140 5 197 3 C198 34 196 66 198 96 C140 98 60 95 3 97 C2 66 4 34 2 4"
      />
    </Svg>
  );
}
