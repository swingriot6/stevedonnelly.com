import Link from "next/link";
import type { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  id?: string;
  onClick?: () => void;
};

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-[0.95rem] font-medium transition-colors";
const styles = {
  primary: "bg-ink text-white hover:bg-accent",
  secondary: "border border-line-strong bg-white text-ink hover:border-ink",
};

export function Button({ href, children, variant = "primary", external, id, onClick }: Props) {
  const cls = `${base} ${styles[variant]}`;
  if (external || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a id={id} href={href} onClick={onClick} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link id={id} href={href} onClick={onClick} className={cls}>
      {children}
    </Link>
  );
}

export function Pending({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex min-h-11 items-center rounded-full border border-dashed border-line-strong px-5 text-[0.95rem] text-muted">
      {children}
    </span>
  );
}
