import { site, video } from "@/content/site";

/** A pull-down projector screen over the board. */
export function Video() {
  const v = site.introVideo;
  return (
    <section id="video" className="py-16 md:py-24">
      <div className="board">
        <h2 className="chalk max-w-[22ch] text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.08] font-semibold text-balance">
          {video.heading}
        </h2>

        <div className="relative mt-12">
          {/* roller case */}
          <div aria-hidden className="relative z-10 mx-[-12px] h-5 rounded-full bg-gradient-to-b from-[#c9c8c2] via-[#8e8d87] to-[#5b5a55] shadow-[0_6px_10px_-4px_rgb(0_0_0/0.6)]" />
          <div className="relative bg-screen px-3 pt-3 pb-8 shadow-[0_24px_40px_-18px_rgb(0_0_0/0.75)] md:px-5 md:pt-5 md:pb-12">
            {v ? (
              <video controls preload="metadata" poster={v.poster} className="aspect-video w-full bg-black">
                <source src={v.src} />
                {v.captions && <track kind="captions" src={v.captions} srcLang="en" label="English" default />}
              </video>
            ) : (
              <div className="grid aspect-video w-full place-items-center bg-[#e7e4da] text-screen-ink">
                <div className="flex flex-col items-center gap-5 px-6 text-center">
                  <svg aria-hidden viewBox="0 0 48 48" className="h-16 w-16 md:h-20 md:w-20" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="24" cy="24" r="22" />
                    <path d="M19 15 L34 24 L19 33 Z" fill="currentColor" stroke="none" />
                  </svg>
                  <p className="max-w-[34ch] text-lg">{video.placeholder}</p>
                </div>
              </div>
            )}
            {/* bottom bar and pull ring */}
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-2 bg-[#8e8d87]" />
            <div aria-hidden className="absolute -bottom-7 left-1/2 h-7 w-px bg-[#8e8d87]" />
            <div aria-hidden className="absolute -bottom-11 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-[#8e8d87]" />
          </div>
        </div>
        <p className="measure mt-16 text-chalk-dim">{video.caption}</p>
      </div>
    </section>
  );
}
