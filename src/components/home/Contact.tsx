import { contact, site } from "@/content/site";

export function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="wrap">
        <div className="rounded-2xl bg-ink px-7 py-12 text-white md:px-14 md:py-16">
          <h2 className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-white">{contact.heading}</h2>
          <p className="measure mt-5 text-lg text-white/75">{contact.body}</p>
          <a href={`mailto:${site.email}`} className="mt-8 inline-block text-[clamp(1.4rem,3vw,2rem)] font-medium text-white underline decoration-white/30 underline-offset-[6px] hover:decoration-white">
            {site.email}
          </a>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center rounded-full bg-white px-5 font-medium text-ink transition-colors hover:bg-accent-soft">
              Email me
            </a>
            <a href={site.linkedin} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-full border border-white/30 px-5 font-medium text-white transition-colors hover:border-white">
              LinkedIn
            </a>
            {site.resumePdf ? (
              <a href={site.resumePdf} className="inline-flex min-h-11 items-center rounded-full border border-white/30 px-5 font-medium text-white transition-colors hover:border-white">
                Resume (PDF)
              </a>
            ) : (
              <span className="inline-flex min-h-11 items-center rounded-full border border-dashed border-white/30 px-5 text-white/70">Resume coming soon</span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
