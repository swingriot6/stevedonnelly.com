// All site copy lives here so it can be edited without touching layout code.
// Source: "stevedonnelly.com: website copy v1" and "Instant Photo Share case study v2".
// Placeholders are set to null and render as "coming soon" states.

export const site = {
  name: "Stephen Donnelly",
  url: "https://www.stevedonnelly.com",
  email: "hi@stevedonnelly.com",
  linkedin: "https://www.linkedin.com/in/stevemdonnelly",
  resumePdf: null as string | null, // e.g. "/stephen-donnelly-resume.pdf"
  youtubeChannel: null as string | null,
  introVideo: null as { src: string; poster: string; captions?: string } | null,
  description:
    "Stephen Donnelly is a K-12 EdTech product manager who builds. He pairs 15 years of classroom experience with hands-on product development with Claude Code to take ideas from a blank page to products teachers and students rely on.",
};

export const hero = {
  eyebrow: ["Product Manager", "K-12 EdTech", "Pittsburgh, PA"],
  headline: ["Product manager.", "Builder.", "Former teacher."],
  subhead:
    "I’m Stephen Donnelly. I spent 15 years teaching in K-5 classrooms, and for the last four I’ve owned K-12 digital learning platforms end to end. I ground every roadmap in what I see teachers and students actually do, and I build working prototypes and tools myself with Claude Code.",
  proof: [
    { value: "~100", label: "districts in year one, at 75% utilization" },
    { value: "Weeks → 1 day", label: "district onboarding time, rebuilt from scratch" },
    { value: "0 → 1", label: "a full-stack product I designed and built on my own" },
  ],
};

// Shown at stevedonnelly.com while the full site is still being built.
// See comingSoonOnDomain in next.config.ts for the switch.
export const comingSoon = {
  intro:
    "I’m Stephen Donnelly. I spent 15 years teaching in K-5 classrooms, and today I own K-12 digital learning platforms end to end.",
  status: "My full portfolio is coming soon, with product case studies, tools I’ve built and photography.",
};

export const video = {
  label: "Meet Stephen",
  heading: "Two minutes on how a classroom teacher became a product manager",
  placeholder: "Video coming soon. In the meantime, the short version is below.",
  caption:
    "Why I moved from the classroom to product, how I work with teams, and what I’m building next.",
};

export const about = {
  heading: "I started out teaching. I never stopped thinking about the learner.",
  paragraphs: [
    "For 15 years I taught in K-5 classrooms around Pittsburgh. A classroom is a tough product environment: 25-30 users with different needs, instant feedback, and no patience for anything confusing. I designed curriculum, used assessment data to decide who needed what, and used EdTech products every day as the person on the receiving end. For four of those years I also worked at Apple, training users to bring technology into their world.",
    "Then the pandemic moved my classroom online overnight. Most parents were still working and already stretched thin helping with other classes, so I set myself one rule: kids should be able to learn from me without a grown-up sitting beside them. I started a YouTube channel of full, class-length lessons that students could follow and interact with on their own, paired with worksheets and projects they could create and submit.",
    "The response surprised me. Parents of my own students sent thanks, and then thousands of families I’d never met chose my lessons for their kids. Teachers and parents still use the channel today. That was the moment I saw I could make teaching more effective and learning more fun for far more kids than one classroom could hold.",
    "Over the next few years I trained for the switch, with courses in UX/UI design, Scrum and product management. In 2022 I joined Teacher Created Materials, a print and digital curriculum publisher whose mission matched my own. Today I own its K-12 digital platforms end to end.",
    "TCM has no in-house engineers or UX designers. Instead of letting that slow things down, I learned to build. I use Claude Code and Codex to prototype, test and ship working tools myself, so decisions get made with real software in hand instead of a document full of guesses.",
  ],
  strengths: [
    {
      title: "The user’s point of view, firsthand.",
      body: "I was the teacher using these products long before I was the PM building them, and I still start with watching teachers and students use what we make.",
    },
    {
      title: "0-to-1 building.",
      body: "I go from idea to working prototype on my own, then partner with vendors and engineers to scale it.",
    },
    {
      title: "Clear communication.",
      body: "Fifteen years of explaining things to a room full of people makes a PRD, a stakeholder review or a training guide feel natural.",
    },
    {
      title: "Follow-through after launch.",
      body: "I fix the onboarding, documentation, accessibility and handoffs that make a product actually work.",
    },
  ],
  education:
    "B.S. in Music Education, Duquesne University, summa cum laude. Pennsylvania K-12 teaching certification.",
};

export type WorkItem = {
  title: string;
  summary: string;
  problem?: string;
  did: string;
  result?: string;
  /** One-sentence outcome shown on the card. */
  outcome: string;
  /** Phrases inside `outcome` set in accent ink. */
  figures: string[];
  tag: string;
};

export const work = {
  intro:
    "At Teacher Created Materials I own three K-12 digital platforms end to end: the TCM Learning Platform (content and assessment delivery with teacher and administrator reporting), the TCM Online Library (thousands of read-along titles), and Content Cloud (the digital resources that come with every print product). Here’s some of what I’ve shipped.",
  items: [
    {
      tag: "Launch",
      title: "Launching a new learning platform to districts",
      outcome: "Nearly 100 districts in year one, at 75% utilization.",
      figures: ["Nearly 100 districts", "75% utilization"],
      summary:
        "Took TCM’s reading intervention program digital and got nearly 100 districts using it in year one.",
      problem:
        "Focused Instruction: Reading, TCM’s K-8 reading intervention program, was the first product on a brand-new learning platform, with teacher and student access, assessments and reporting.",
      did: "Owned the digital product from discovery through launch, including dozens of in-person sessions watching teachers and students use the platform before release, Spanish-edition support, and integrations with district rostering and single sign-on.",
      result:
        "Nearly 100 school districts in the first year, at 75% utilization, with a renewal pipeline built into every sales rep’s workflow.",
    },
    {
      tag: "Operations",
      title: "Rebuilding district onboarding from scratch",
      outcome: "Onboarding cut from several weeks to as little as one day, with 67 cases run in a single quarter.",
      figures: ["as little as one day", "67 cases"],
      summary: "Replaced weeks of email and calls with one self-serve setup form.",
      problem:
        "Getting a district from “purchased” to “using it” meant weeks of back-and-forth email and one-on-one calls, run by IT.",
      did: "Took onboarding over from IT and rebuilt it around a Salesforce-triggered setup form that routes each district to the right path: automatic rostering, manual rostering, or teacher access codes. When an integration broke for single schools buying without a district, I diagnosed it and designed an onboarding path that works without it.",
      result:
        "Onboarding dropped from several weeks to as little as one day, and one-on-one meetings with districts dropped to almost none. I ran 67 onboarding cases in a single quarter on the new process while shifting the work to customer service with SOPs and self-serve tools.",
    },
    {
      tag: "0 to 1",
      title: "Designing a platform for PreK teachers",
      outcome: "Launched for back-to-school 2025.",
      figures: ["back-to-school 2025"],
      summary: "Took Explore & Learn from early wireframes to a working teacher platform.",
      problem:
        "PreK teachers work very differently from K-12 teachers, and TCM’s PreK program needed a teacher experience built for them.",
      did: "Prototyped and led development of the Explore & Learn teacher platform from early wireframes through development (2024 to 2025), grounded in Science of Reading frameworks.",
      result: "Launched for back-to-school 2025.",
    },
    {
      tag: "Accessibility",
      title: "Making accessibility the default",
      outcome: "Every new TCM digital product now meets or exceeds WCAG standards at launch.",
      figures: ["meets or exceeds WCAG"],
      summary: "Moved accessibility from a late fix to the first step.",
      did: "Lead WCAG audits and remediation across TCM’s digital products with internal teams and outside vendors, and moved accessibility to the start of product creation.",
      result: "Every new TCM digital product now meets or exceeds WCAG standards at launch.",
    },
    {
      tag: "Data",
      title: "Reporting teachers can act on",
      outcome: "Social Studies Knowledge Adventures launched Grade 2 in Q2 2026 and Grade 1 in Q3 2026.",
      figures: ["Grade 2 in Q2 2026", "Grade 1 in Q3 2026"],
      summary: "Turned raw assessment results into standards-aligned views.",
      did: "Designed teacher and administrator reporting in Figma that turns student assessment results into standards-aligned views educators can act on. Also launched Social Studies Knowledge Adventures on a new content app, Grade 2 in Q2 2026 and Grade 1 in Q3 2026.",
    },
    {
      tag: "Internal tools",
      title: "Building internal tools with AI",
      outcome: "A time tracking app now used across the company.",
      figures: ["used across the company"],
      summary: "No engineers on staff, so I built the tools myself.",
      problem:
        "Repetitive manual work was eating hours across teams, with no in-house engineers to automate it.",
      did: "Built tools with AI coding tools: a time tracking app adopted company-wide, support ticket triage and routing, a district setup link builder, and browser automation for bulk standards tagging. Also built an AI media pipeline that produces images, video and audio faster and cheaper than freelancers, with human review of every output.",
      result:
        "A time tracking app now used across the company, with better time-tracking compliance and hours saved for every team.",
    },
  ] satisfies WorkItem[],
  howIWork: [
    { word: "Observe", line: "In-person sessions with teachers and students." },
    { word: "Prototype", line: "Working software before specs." },
    { word: "Ship", line: "Vendors, launch, onboarding, accessibility." },
    { word: "Measure", line: "Utilization and renewals." },
  ],
};

export const built = {
  intro:
    "I’m not a trained engineer. I build working products with Claude Code, from the database to the interface, and I put them in front of real users. These are projects I’ve built outside my day job.",
  ips: {
    name: "Instant Photo Share",
    tagline:
      "Live photo delivery and on-site printing for event photographers. Guests see their photos on their own phones within about a minute of the shutter, and print them in seconds.",
    problem:
      "Delivering photos at a live event has always taken a photographer, a skilled editor at a laptop, and an attendant. The editor is the expensive seat, and it prices the experience out of smaller events. I photograph events myself, so I felt this directly.",
    thesis:
      "Run the whole station with a photographer and an attendant who doesn’t need to be a highly skilled editor. Removing the editing bottleneck is the point.",
    stats: [
      { value: "358 / 358", label: "prints confirmed at three fully reviewed events" },
      { value: "31s → 9s", label: "median time from order to print" },
      { value: "5", label: "live events since October 2026" },
    ],
    stack: ["Next.js", "Supabase", "Cloudflare R2", "AWS Rekognition", "Swift", "Claude Code"],
    demoVideo: null as string | null,
  },
  others: [
    {
      name: "Digital guestbook",
      kicker: "An Instant Photo Share feature",
      body: "Guests sign a handwritten guestbook on an iPad and have their portrait taken. A one-day spike on the real iPad and stylus measured 3 ms from pen to ink, so it stayed a web page instead of a 4 to 6 week native app, and every message lands next to the right portrait without manual sorting.",
    },
    {
      name: "This website",
      kicker: "Designed, written and built by me with Claude Code",
      body: "I built this site myself with Claude Code and Next.js, and kept a log of every step along the way.",
      href: "/how-i-built-this",
      cta: "Read how I built it",
    },
  ],
};

export const photography = {
  heading: "Through the lens",
  intro:
    "Photography is how I practice seeing. Composition, light and timing are design decisions, and the habit of noticing small details carries straight into how I look at a product.",
  closing:
    "I also love video production and telling stories on camera, which is why the video at the top of this page matters to me.",
  // Add photos as { src, alt, caption?, width, height }. Until then, placeholder tiles render.
  photos: [] as { src: string; alt: string; caption?: string; width: number; height: number }[],
};

export const contact = {
  heading: "Let’s talk product.",
  body: "I’m always happy to talk about EdTech, building products with Claude Code, or what teachers really need from the tools they use. Say hello.",
};
