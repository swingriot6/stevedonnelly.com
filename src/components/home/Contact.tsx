import { contact, site } from "@/content/site";
import { ChalkButton } from "../chalk/Button";
import { Underlined } from "../chalk/marks";

export function Contact() {
  return (
    <section id="contact" className="pt-20 pb-28 md:pt-32 md:pb-36">
      <div className="board">
        <h2 className="chalk text-[clamp(3rem,9vw,6rem)] leading-[1] font-semibold">
          Let&rsquo;s talk <Underlined>product.</Underlined>
        </h2>
        <p className="measure mt-8 text-xl text-chalk">{contact.body}</p>
        <a
          href={`mailto:${site.email}`}
          className="chalk mt-10 inline-block text-[clamp(1.75rem,5vw,3.25rem)] font-semibold break-all text-answer underline decoration-2 underline-offset-[0.18em] hover:text-chalk"
        >
          {site.email}
        </a>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <ChalkButton href={`mailto:${site.email}`} variant="primary">
            Email me
          </ChalkButton>
          <ChalkButton href={site.linkedin}>LinkedIn</ChalkButton>
          {site.resumePdf ? (
            <ChalkButton href={site.resumePdf}>Resume (PDF)</ChalkButton>
          ) : (
            <span className="text-chalk-dim">Resume PDF coming soon</span>
          )}
        </div>
      </div>
    </section>
  );
}
