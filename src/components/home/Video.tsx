import { site, video } from "@/content/site";

export function Video() {
  const v = site.introVideo;
  return (
    <section id="video" className="bg-night py-20 text-white md:py-28">
      <div className="container-x">
        <div className="reveal flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-white/50">{video.label}</p>
            <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.05] tracking-tight text-balance md:text-6xl">
              {video.heading}
            </h2>
          </div>
        </div>

        <div className="reveal mt-12 overflow-hidden rounded-2xl ring-1 ring-white/10">
          {v ? (
            <video
              controls
              preload="metadata"
              poster={v.poster}
              className="aspect-video w-full bg-black"
            >
              <source src={v.src} />
              {v.captions && <track kind="captions" src={v.captions} srcLang="en" label="English" default />}
            </video>
          ) : (
            <div className="relative grid aspect-video w-full place-items-center bg-[radial-gradient(ellipse_at_30%_20%,#2c47c766,transparent_55%),radial-gradient(ellipse_at_80%_90%,#e8dcc833,transparent_50%),linear-gradient(135deg,#1c1b21,#0b0a0d)]">
              <div className="flex flex-col items-center gap-6 px-6 text-center">
                <span className="grid h-20 w-20 place-items-center rounded-full border border-white/25 bg-white/5 backdrop-blur md:h-24 md:w-24">
                  <svg width="18" height="22" viewBox="0 0 10 12" aria-hidden className="translate-x-0.5">
                    <path d="M0 0l10 6-10 6z" fill="currentColor" />
                  </svg>
                </span>
                <p className="max-w-md text-white/70">{video.placeholder}</p>
              </div>
              <span className="eyebrow absolute top-5 left-5 text-white/40">Approx. 2:00</span>
            </div>
          )}
        </div>
        <p className="reveal mt-5 max-w-2xl text-sm text-white/55">{video.caption}</p>
      </div>
    </section>
  );
}
