// Source of truth: "Instant Photo Share: building a live event photo system from 0 to 1" (case study v2).
// Couples are anonymized as Event A to D and the photography business is not named.

export const ips = {
  title: "Instant Photo Share",
  subtitle: "Building a live event photo system from 0 to 1",
  glance: [
    {
      k: "What it is",
      v: "Live photo delivery and on-site printing for event photographers. Guests see their photos on their own phones within about a minute of the shutter, and print them in seconds.",
    },
    {
      k: "My role",
      v: "Product owner, designer and builder. I set the strategy, made every product call, and built it with Claude Code as my engineering partner. No engineering team.",
    },
    { k: "Timeline", v: "First spec and commit on 13 April 2026. In production at live events since October 2026." },
    {
      k: "Stack",
      v: "Next.js + React on Vercel, Supabase Postgres, Cloudflare R2 + CDN, AWS Rekognition, Resend email, a native Swift macOS menu bar app, DNP dye-sub printers",
    },
    {
      k: "Size",
      v: "About 32,000 lines of TypeScript, 7,700 lines of Swift, 27 database migrations, 180+ unit tests, 123 commits",
    },
  ],
  headline: [
    { value: "358 / 358", label: "prints confirmed at the three events reviewed in full, zero failures" },
    { value: "31s → 9s", label: "median order-to-print time" },
    { value: "13–15s", label: "median camera to uploaded, one missing frame in 1,900+" },
    { value: "0", label: "server errors during all three reviewed events" },
  ],
  problem: [
    "Event portrait photography sells an experience: guests leave the night with their photo in hand and on their phone. Delivering that well has always taken three people: a photographer; a skilled editor at a laptop, culling, exporting, uploading and picking which frames to print; and an attendant handing out prints.",
    "The editor is the expensive seat, and that cost prices the experience out of smaller events. I photograph events myself, so I felt this directly.",
    "Existing tools (SimplePhotoShare, ZNO Instant, SpotMyPhotos, Honcho, Pic-Time) each solved a slice. None fit a real professional workflow: tethered shooting in Capture One with styles applied on capture, dye-sub printers, and sometimes a signed guestbook.",
  ],
  thesis:
    "Run the whole station with a photographer and an attendant who doesn’t need to be a highly skilled editor or digital tech. Removing the bottleneck that the editor naturally causes is the point.",
  users: [
    { who: "Guests", need: "Their own photos, fast, on their own phone, with no app or account. A print in hand." },
    { who: "Photographer", need: "Shoot normally and have frames flow out automatically. Stay in control of what guests see." },
    { who: "Attendant", need: "A print station anyone can run without training." },
    { who: "Host / couple", need: "Happy guests, privacy where it matters, and keepsakes like a guestbook." },
  ],
  timeline: [
    {
      when: "April",
      title: "Spec first, then a fast MVP",
      body: "I started with a written architecture spec meant to be handed straight to an AI agent: a browser-based folder watcher that uploads every new image, a hosted gallery behind a QR code, and a mobile-first download experience. I chose the stack for cost and speed (R2 because it has no egress fees, which matters when guests download full-size images). A working MVP existed two days after the first commit. Within a week I’d added the first feature beyond the spec: an iPad check-in page and a live queue that routed each guest’s photos to them automatically by filename.",
    },
    {
      when: "May to June",
      title: "Beta, and pulling work back out",
      body: "Gallery expiry, delivery emails, a photo release at check-in, a help center and a versioned changelog all shipped. A first printing feature was built and then reverted. It came back three months later with a much more careful design.",
    },
    {
      when: "September",
      title: "The portrait station",
      body: "The first real attempt to remove the editing bottleneck. Guests took a QR card, got photographed, scanned the card at a tablet kiosk, picked their photos and printed from an allowance. In six days it went from nothing to camera to paper on real hardware, with a background agent that hooks into Capture One’s own “render finished” signal and a print host on the Mac already on site.",
    },
    {
      when: "October",
      title: "The pivot",
      body: "Then I worked an event on ZNO Instant, a competitor, and it reset the direction in 24 hours. Our Capture One integration was already an advantage; ZNO had nothing like it. But ZNO’s guests used their own phones: no kiosk, no cards, no line. So I deleted the week-old kiosk and retired the QR cards, even though they worked. Guests now scan one gallery QR, sign in with a name and email, and print from their phone. The research also surfaced three live security holes, so I fixed those before building any new UI. The phone-first rebuild deployed on 6 October, followed within four days by a handwritten digital guestbook for iPad, a redesigned dashboard, a native Mac menu bar app, photo review, and a full dress rehearsal on production.",
    },
    {
      when: "October to November",
      title: "Live events and a tight loop",
      body: "From the first event on, every event followed the same loop: run it, read the production database afterwards, write a review ending in “things worth changing”, decide, build, test on a throwaway gallery, deploy with a recorded rollback target. Most of the product’s best features came out of that loop.",
    },
    {
      when: "November",
      title: "Expanding the product",
      body: "Find my photos (guests take a selfie and get a “My photos” view that keeps filling as new photos arrive). Private galleries and check-in for a children’s photos-with-Santa event, where each family could see only their own photos. Forwarding to the final gallery once retouched photos are delivered. And a gallery setup wizard to stop recurring set-up mistakes.",
    },
  ],
  decisions: [
    {
      title: "Throw away a working system when the evidence says so",
      body: "The kiosk and QR cards were a week old and proven on real hardware. One night on a competitor’s product showed guests would rather use their own phones. I cut them. Sunk cost was the only argument for keeping them.",
    },
    {
      title: "Security before features",
      body: "The competitive research turned up live holes, including one where a stranger could get another guest’s photo link emailed to themselves. I paused new UI until every gallery route checked ownership and the database was fully locked down.",
    },
    {
      title: "Spike before committing to native",
      body: "The guestbook needed handwriting on an iPad. A native app would have cost an estimated 4 to 6 weeks plus a paid Apple developer account. A one-day spike in the browser on the real iPad and stylus measured 3 ms median from pen to ink. It stayed a web page.",
    },
    {
      title: "Choosing friction deliberately",
      body: "Guest identity is a name and email with no verification. That was a conscious trade-off for family events, where speed at the door matters more than proof. I also skipped IP rate limiting, because real guests share one venue hotspot. Abuse is capped by print allowances instead.",
    },
    {
      title: "A print counts only when the printer says so",
      body: "During the dress rehearsal, the printer software restarted without the printer attached and silently discarded 13 print files, while the app reported them all as printed. “The file left the folder” had been treated as success. Now a print counts only when the printer software’s own log confirms it, and anything else goes back to the queue. That rule is why the field record shows zero lost prints.",
    },
    {
      title: "Privacy designed in, and fixing what competitors don’t",
      body: "For face search I scanned the market: SpotMyPhotos charges $69 per event or $195 a month, and none of the competitors document a way for guests to correct a wrong match. I built “That’s not me” and “This is me” corrections, cropped selfies to the main face so bystanders never enter a profile, deleted selfies after matching, and made the feature off by default. Estimated cost is about $4 per event.",
    },
    {
      title: "Set-up mistakes are product bugs",
      body: "At three events, galleries went live without a sender name, or test guests got real emails. Instead of writing a checklist, I treated it as a product problem: a setup wizard that asks one question per screen, copies settings from the last event, and never emails test addresses.",
    },
    {
      title: "Keep taste tight",
      body: "I shipped a guest Share button and reverted it the same day because I didn’t love it. The work is kept on a branch.",
    },
  ],
  events: [
    { name: "Event A (Oct)", guests: "90", photos: "707", prints: "129 print jobs", median: "not recorded" },
    { name: "Event B (Oct)", guests: "43", photos: "433", prints: "129 / 129", median: "31 s" },
    { name: "Event C (Oct)", guests: "43", photos: "594", prints: "57 / 57", median: "13 s" },
    { name: "Event D (Nov)", guests: "76", photos: "934", prints: "172 / 172", median: "9 s" },
    { name: "Holiday Santa event (Nov, private)", guests: "not recorded", photos: "326", prints: "not recorded", median: "not recorded" },
  ],
  dataChanged: [
    { saw: "A bride ran out of prints three times in seven minutes", built: "+10 and Unlimited top-ups at the station" },
    { saw: "5x7 prints looked softer than usual", built: "Files sized to the printer’s native pixels, sharpened and converted to sRGB" },
    { saw: "Welcome emails went out with the default sender name", built: "Setup wizard that copies settings from the last event" },
    { saw: "Test guests on live galleries got real emails", built: "Test addresses are never emailed" },
    { saw: "Guests mistyped emails at check-in", built: "Edit a guest straight from the queue" },
    { saw: "Photo review fell behind at the busiest moment", built: "Crop-later options and second reviewer accounts under discussion" },
  ],
  howBuilt: [
    { t: "Plans as handoff documents.", b: "Every big feature started as a plan in the repo with phases, “done when” checks, and my decisions numbered and marked “do not re-litigate”." },
    { t: "I decide, the agent proposes.", b: "Design changes went through clickable prototypes first, and nothing deployed without my sign-off." },
    { t: "A living engineering log", b: "recording every deploy, its rollback target and the traps that cost real time." },
    { t: "Test in production safely.", b: "Throwaway galleries for every end-to-end test, deleted and checked afterwards, plus a full dress rehearsal before the first event." },
    { t: "Reviews from data, not memory.", b: "Each post-event review used timings, frame-gap checks and print confirmations pulled from the database." },
  ],
  learned: [
    { t: "Using the competitor taught more than any spec.", b: "One night on ZNO reset the roadmap and showed me where I was already ahead." },
    { t: "Treat “it disappeared” as unknown, not success.", b: "My worst near-miss came from a reasonable-looking assumption." },
    { t: "Spike before you commit.", b: "One evening of testing saved weeks of native development." },
    { t: "Read the vendor’s code before blaming your own.", b: "A white strip on prints turned out to be a paper roll sitting 1.5 mm off center, which I proved by reading the printer software’s code." },
    { t: "Set-up mistakes are product bugs.", b: "They kept recurring until the product prevented them." },
  ],
  next: [
    { t: "Ship the setup wizard.", b: "" },
    { t: "Roaming capture:", b: "an iPhone app that takes photos from the camera over USB-C straight into the gallery, with no laptop. I researched ZNO Instant, Evoto and Honcho, and Honcho is the model for the MVP. Next step is a set of short technical spikes." },
  ],
  shows: [
    { t: "0 to 1, end to end.", b: "Problem, thesis, users, scope, design and a production build, done myself." },
    { t: "Evidence over attachment.", b: "I killed a working feature after one night of competitive research." },
    { t: "Tight feedback loops.", b: "Every live event produced a data-driven review and shipped fixes within days." },
    { t: "Judgment about risk.", b: "Security first, deliberate friction trade-offs, and a reliability rule that took lost prints to zero." },
    { t: "Claude Code as a real build partner.", b: "Clear plans and decision records let me ship at a pace that used to need a team." },
  ],
};
