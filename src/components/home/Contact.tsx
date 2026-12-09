import { contact, site } from "@/content/site";

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-40">
      <div className="container-x">
        <p className="reveal eyebrow text-muted">
          <span className="text-accent">05</span>
          <span className="mx-2">/</span>Contact
        </p>
        <h2 className="reveal mt-6 font-serif text-[clamp(3.5rem,10vw,9rem)] leading-[0.92] tracking-[-0.02em]">
          Let’s talk <em className="text-accent">product.</em>
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <p className="reveal text-lg leading-relaxed text-ink-2 md:col-span-5">{contact.body}</p>
          <div className="reveal flex flex-col gap-4 md:col-span-6 md:col-start-7">
            <a
              href={`mailto:${site.email}`}
              className="group flex items-center justify-between rounded-2xl bg-ink px-7 py-6 text-paper transition-colors hover:bg-accent"
            >
              <span>
                <span className="eyebrow block text-paper/50">Email me</span>
                <span className="mt-1 block font-serif text-3xl md:text-4xl">{site.email}</span>
              </span>
              <span aria-hidden className="text-2xl transition-transform group-hover:translate-x-1">→</span>
            </a>
            <div className="grid grid-cols-2 gap-4">
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-line px-6 py-5 transition-colors hover:border-ink"
              >
                <span className="eyebrow block text-muted">LinkedIn</span>
                <span className="mt-1 block">/in/stevemdonnelly ↗</span>
              </a>
              {site.resumePdf ? (
                <a href={site.resumePdf} className="rounded-2xl border border-line px-6 py-5 transition-colors hover:border-ink">
                  <span className="eyebrow block text-muted">Resume</span>
                  <span className="mt-1 block">Download PDF ↓</span>
                </a>
              ) : (
                <span className="rounded-2xl border border-dashed border-line px-6 py-5 text-muted">
                  <span className="eyebrow block">Resume</span>
                  <span className="mt-1 block">PDF coming soon</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
