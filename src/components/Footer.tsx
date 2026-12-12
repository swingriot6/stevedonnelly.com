import Link from "next/link";
import { site } from "@/content/site";

/** The chalk tray along the bottom of the board, then the frame. */
export function Footer() {
  return (
    <footer className="relative z-[2]">
      <div aria-hidden className="relative h-6 bg-wood-light shadow-[inset_0_2px_0_rgb(255_255_255/0.12),inset_0_-8px_10px_-6px_rgb(0_0_0/0.45)]">
        <div className="board relative h-full">
          {/* chalk sticks and an eraser resting in the tray */}
          <span className="absolute -top-1 left-[12%] h-2.5 w-16 rotate-[-2deg] rounded-[3px] bg-chalk shadow-[0_1px_1px_rgb(0_0_0/0.4)]" />
          <span className="absolute -top-0.5 left-[calc(12%+76px)] h-2.5 w-9 rotate-[3deg] rounded-[3px] bg-answer shadow-[0_1px_1px_rgb(0_0_0/0.4)]" />
          <span className="absolute -top-3 right-[14%] h-5 w-24 rounded-sm bg-[#3b3f4a] shadow-[0_2px_3px_rgb(0_0_0/0.45)] before:absolute before:inset-x-0 before:bottom-0 before:h-1.5 before:rounded-b-sm before:bg-[#c9c3b4]" />
        </div>
      </div>
      <div className="bg-wood-dark text-chalk/85">
        <div className="board flex flex-col gap-4 py-8 text-[0.95rem] md:flex-row md:items-center md:justify-between">
          <p>Stephen Donnelly · Product Manager · Pittsburgh, PA</p>
          <p>
            Designed and built by me, with{" "}
            <Link href="/how-i-built-this" className="text-chalk underline hover:text-answer">
              Claude Code
            </Link>
            . © 2026
          </p>
          <ul className="flex gap-5">
            <li>
              <a href={`mailto:${site.email}`} className="underline hover:text-answer">Email</a>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noreferrer" className="underline hover:text-answer">LinkedIn</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
