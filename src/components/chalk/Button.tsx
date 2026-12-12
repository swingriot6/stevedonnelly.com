import Link from "next/link";
import type { ReactNode } from "react";
import { ChalkFrame } from "./marks";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  external?: boolean;
  id?: string;
};

/**
 * Chalk buttons. Primary: a solid block of yellow chalk with slate lettering.
 * Outline: a chalk-drawn box that fills with dust on hover.
 */
export function ChalkButton({ href, children, variant = "outline", external, id }: Props) {
  const base =
    "group relative inline-flex min-h-12 items-center gap-3 px-6 py-3 font-hand text-lg font-semibold tracking-tight transition-[background-color,color,transform] duration-300 ease-out active:translate-y-px";
  const cls =
    variant === "primary"
      ? `${base} bg-answer text-slate [clip-path:polygon(0.6%_4%,99%_0,100%_92%,1%_100%)] hover:bg-chalk`
      : `${base} text-chalk hover:bg-chalk/10`;
  const inner = (
    <>
      {variant === "outline" && <ChalkFrame />}
      {children}
    </>
  );
  if (external || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a id={id} href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link id={id} href={href} className={cls}>
      {inner}
    </Link>
  );
}
