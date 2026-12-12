import { site, video } from "@/content/site";

export function Video() {
  return (
    <section id="video" className="border-t border-line py-16 md:py-24">
      <div className="wrap grid gap-10 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <h2 className="text-[clamp(1.75rem,3vw,2.4rem)] leading-tight font-semibold tracking-[-0.02em]">{video.heading}</h2>
          <p className="mt-4 text-muted">{video.caption}</p>
        </div>
        <div className="md:col-span-8">
          {site.introVideo ? (
            <video controls preload="metadata" poster={site.introVideo.poster} className="aspect-video w-full rounded-2xl bg-black">
              <source src={site.introVideo.src} />
              {site.introVideo.captions && <track kind="captions" src={site.introVideo.captions} default />}
            </video>
          ) : (
            <div className="grid aspect-video w-full place-items-center rounded-2xl border border-line bg-band">
              <div className="px-6 text-center">
                <span aria-hidden className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-ink text-white">
                  <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                </span>
                <p className="mt-4 text-muted">{video.placeholder}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
