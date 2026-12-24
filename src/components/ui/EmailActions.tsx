"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { Button } from "./Button";

// A mailto link does nothing visible when the visitor has no mail app set up,
// so clicking also copies the address, and the address is always on the page.
export function EmailActions({ email, id, children }: { email: string; id?: string; children?: ReactNode }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="mt-9">
      <div className="flex flex-wrap gap-3">
        <Button id={id} href={`mailto:${email}`} onClick={copy}>
          Email me
        </Button>
        {children}
      </div>
      <p className="mt-4 text-[0.95rem] text-muted" role="status">
        {copied ? "Address copied: " : "Or write to "}
        <span className="font-medium text-ink select-all">{email}</span>
      </p>
    </div>
  );
}
