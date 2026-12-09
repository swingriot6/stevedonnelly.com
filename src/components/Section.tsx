import type { ReactNode } from "react";

export function SectionHeader({
  index,
  label,
  title,
  intro,
  dark = false,
}: {
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="reveal grid gap-6 md:grid-cols-12 md:gap-10">
      <p className={`eyebrow md:col-span-3 md:pt-4 ${dark ? "text-white/50" : "text-muted"}`}>
        <span className={dark ? "text-white" : "text-accent"}>{index}</span>
        <span className="mx-2">/</span>
        {label}
      </p>
      <div className="md:col-span-9">
        <h2 className="font-serif text-5xl leading-[1.02] tracking-tight text-balance md:text-7xl">{title}</h2>
        {intro && (
          <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${dark ? "text-white/70" : "text-ink-2"}`}>
            {intro}
          </p>
        )}
      </div>
    </div>
  );
}
