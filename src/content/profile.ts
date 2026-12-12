/**
 * All portfolio copy lives here, so the sections only handle layout.
 *
 * Rule for this file: the work is described in plain words only. No code,
 * screenshots, Figma frames, internal names, metrics dashboards or customer
 * data from any employer.
 */

export type Job = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export type CaseStudySlug = "billing-and-plans" | "account-security" | "email-design-system";

export type CaseStudy = {
  slug: CaseStudySlug;
  title: string;
  /** Short label shown on the card, for example "Billing". */
  kind: string;
  tagline: string;
  summary: string;
  role: string;
  period: string;
  brief: string;
  built: string[];
  /** The hard part, and how it was handled. */
  hardParts: { problem: string; answer: string }[];
  result: string;
  learned: string;
  stack: string[];
  /** The Playground demo that shows this work live: the element id on the home page, and its name. */
  demo: { id: string; name: string };
};

/** The address the site is published at. Used for share previews, the sitemap and structured data. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://kishangodhani.vercel.app";

export const profile = {
  name: "Kishan Godhani",
  firstName: "Kishan",
  role: "Frontend Developer",
  tagline: "I build fast, accessible product UI with React, Next.js and TypeScript.",
  location: "Ahmedabad, India",
  /** Shown beside the live local time. The city is in the availability line, so it is not repeated here. */
  based: "Based in India",
  availability: "Open to remote, or on-site in Ahmedabad",
  email: "mr.godhanikishan@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/kishangodhani",
    github: "https://github.com/godhanikishan",
  },
} as const;

/** Opens an email that asks for the CV: it is sent on request, not published. */
export const cvRequestHref = `mailto:${profile.email}?subject=${encodeURIComponent("Your CV, please")}`;

/** The big statement. Accent tokens take the brand colour. */
export const statement: { text: string; accent?: boolean }[] = [
  { text: "Designers" },
  { text: "dream", accent: true },
  { text: "it." },
  { text: "I" },
  { text: "obsess", accent: true },
  { text: "over" },
  { text: "the" },
  { text: "details" },
  { text: "and" },
  { text: "build", accent: true },
  { text: "the" },
  { text: "part" },
  { text: "people" },
  { text: "actually" },
  { text: "touch." },
];

export const skills = {
  core: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML", "CSS"],
  state: ["React Query", "Zustand", "React Hook Form", "Zod"],
  craft: ["Accessibility", "Responsive UI", "Design systems", "Testing", "Web performance", "SEO", "Email HTML"],
  tools: ["Git", "GitHub", "Jest", "Testing Library", "Figma", "SendGrid", "Webflow"],
};

export const employer = { name: "Key AI", about: "a SaaS platform for communities and events" } as const;

export const experience: Job[] = [
  {
    company: employer.name,
    role: "Frontend Developer",
    period: "Jun 2025 – Present",
    location: "Ahmedabad",
    summary: "Customer-facing features for a SaaS platform for communities and events.",
    highlights: [
      "Built monetization, about to go live: a plan builder for admins' own paid plans, billing settings, and the Free, Pro and Ultra plans, wired to the payments service",
      "Built account security: email change, OTP verification, device management and remote sign-out",
      "Redesigned notification preferences, with global and per-community settings, and built the settings page for connecting Gmail and Google Calendar",
      "Added chat and channel features: stickers in threads and drag-and-drop channel ordering",
      "Shipped 100+ transactional email templates on one shared design system",
      "Improved SEO and sharing with structured data, a sitemap, short links and rich link previews",
      "Redesigned navigation and settings, and moved every module except events and calendar onto the new design system in about a month, checking each one by hand",
      "Reworked shared components for that system (button, avatar, select, dialog: variants, sizes, states) and covered them with unit and accessibility tests",
      "Moved images to optimized WebP and cleaned up lint and type errors across the app",
    ],
    stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "React Query", "Zustand"],
  },
  {
    company: "Ninegravity",
    role: "Frontend Developer",
    period: "Dec 2023 – Jun 2025",
    location: "Ahmedabad",
    summary: "Frontend for multiple client-facing web projects.",
    highlights: [
      "Led a team of four web developers, and trained two of them, building client projects with React, JavaScript, HTML5, CSS3 and Bootstrap",
      "Made the sites work across browsers and screen sizes, and tuned them for load speed",
      "Built from designers' files and connected the pages to the backend team's APIs",
    ],
    stack: ["React", "JavaScript", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS", "Git"],
  },
  {
    company: "Hyperlink InfoSystem",
    role: "Web Designer",
    period: "Nov 2021 – Nov 2023",
    location: "Ahmedabad",
    summary: "Responsive websites for clients in many industries.",
    highlights: [
      "Designed and coded responsive websites for clients in several industries",
      "Developed reusable components using jQuery, Sass and Materialize CSS",
    ],
    stack: ["HTML", "CSS", "Sass", "jQuery", "Bootstrap", "Materialize CSS"],
  },
];

export const education = {
  degree: "Bachelor of Engineering (B.E.), Computer Engineering",
  school: "Dr. Subhash Technical Campus",
  period: "2017 – 2021",
} as const;

// The three case studies. Each has a page at /work/<slug> and a card on the home page.
export const caseStudies: CaseStudy[] = [
  {
    slug: "billing-and-plans",
    title: "Plans & billing",
    kind: "Billing",
    tagline: "Paid plans for a community platform, from plan builder to billing settings.",
    summary:
      "The platform was adding paid plans. I built the screens where an admin compares plans, switches plan and sees what they will pay.",
    role: "Frontend Developer, with a designer, a backend developer and, on some parts, a senior frontend developer",
    period: "2025 – 2026",
    brief:
      "Admins needed to compare Free, Pro and Ultra, upgrade or downgrade, and understand what they would be charged, without the screen ever disagreeing with the payments service.",
    built: [
      "A plan builder, where an admin creates their own paid plans, and a comparison of Free, Pro and Ultra",
      "Billing settings, where an admin sees the current plan and changes it",
      "The connection to the payments service, with the server as the source of truth",
      "Clear pending, failed and success states for every change of plan",
      "An ownership transfer flow, where an admin hands the community over to another admin",
    ],
    hardParts: [
      {
        problem: "A plan change is not instant, and the screen must not pretend it is.",
        answer:
          "Every action has an explicit pending state. Nothing updates optimistically: the plan on screen changes only after the server confirms it.",
      },
      {
        problem: "Upgrade, downgrade and cancel look alike but have different consequences.",
        answer: "Each button says exactly what will happen, and the summary repeats it before the user confirms.",
      },
      {
        problem:
          "Ownership transfer hands everything to another admin at once: rights, plans and billing, rules and role-based access.",
        answer:
          "The hard part was proving nothing was left behind. After each transfer I checked every piece against the API, and kept testing until all of it moved together.",
      },
    ],
    result: "Paid plans are built end to end in the web app and are about to go live.",
    learned: "Money UI needs boring, explicit states. Every button has to say what will happen next.",
    stack: ["Next.js", "TypeScript", "React Query", "Tailwind CSS"],
    demo: { id: "demo-plan", name: "plan switcher" },
  },
  {
    slug: "account-security",
    title: "Account security",
    kind: "Security",
    tagline: "Email change, one-time codes, device list and remote sign-out.",
    summary:
      "Users needed control over their account and the devices signed in to it. I built the flows for changing an email, verifying with a code and signing out other devices.",
    role: "Frontend Developer, with a designer, a backend developer and, on some parts, a senior frontend developer",
    period: "2025 – 2026",
    brief:
      "Changing an email, verifying with a one-time code and signing out other devices are easy to get wrong and hard to undo. The flows had to stay clear when something fails.",
    built: [
      "Email change with one-time code verification",
      "A device list that shows where the account is signed in",
      "Remote sign-out for one device, or for all other devices at once",
      "Recovery paths for wrong codes, expired codes and failed requests",
    ],
    hardParts: [
      {
        problem: "A code can be wrong, expired or already used, and each needs a different message.",
        answer:
          "The input keeps what the user typed, explains what went wrong and offers the next step: retry or resend.",
      },
      {
        problem:
          "Signing out one device, or every other device, cannot be undone, and those devices still have the app open.",
        answer:
          "The action names exactly what will be signed out and asks once, plainly. The server then sends a realtime message to each of those devices, and the app there signs out the moment it arrives, not on its next click.",
      },
    ],
    result: "Users can secure their account on their own, without contacting support.",
    learned: "Security flows are mostly edge cases. Design the failure paths first.",
    stack: ["React", "TypeScript", "React Hook Form", "Zod"],
    demo: { id: "demo-code", name: "one-time code" },
  },
  {
    slug: "email-design-system",
    title: "100+ emails, one system",
    kind: "Email",
    tagline: "Transactional emails rebuilt on one shared design system.",
    summary:
      "The product sends 100+ transactional emails, and each had been built separately. I rebuilt them on one shared layout that survives Gmail and Outlook.",
    role: "Frontend Developer. The designer set the look; I built every template and the shared blocks under them",
    period: "2025 – 2026",
    brief:
      "Email clients render HTML very differently, so a template that is right in one can break in another. The emails needed one look, and one way of being built.",
    built: [
      "The designer's layout, type scale and button style, built once as shared email HTML, pixel for pixel",
      "100+ transactional templates rebuilt on top of it",
      "A plain-text version of every email",
      "A checklist of known client traps, tested on each template",
    ],
    hardParts: [
      {
        problem: "Gmail and Outlook ignore or rewrite CSS that browsers accept.",
        answer:
          "The layout uses only what both support, and each known trap has one tested workaround used everywhere.",
      },
      {
        problem: "A hundred templates drift again the moment each one is edited by hand.",
        answer: "The shared blocks are identical in every template, so a fix is written once and applied everywhere.",
      },
      {
        problem:
          "The footer's social icons lined up on iPhone and broke on Android, or the other way round, and then broke again on the newest iPhone.",
        answer:
          "I rebuilt the row as a proper table, using only plain CSS that every mail app supports. That footer is now the shared one in every template.",
      },
      {
        problem:
          "An email has to stay readable in light mode and in dark mode, and mail apps change colors on their own.",
        answer:
          "Every color is used as a pair that keeps its contrast in both modes, so text and buttons read clearly either way.",
      },
    ],
    result: "Every transactional email now looks and reads like the same product.",
    learned: "A design system only works when it is easier to use than to ignore.",
    stack: ["HTML email", "SendGrid", "Figma"],
    demo: { id: "demo-email", name: "email preview" },
  },
];

// Questions a recruiter usually asks first. The answers repeat facts stated elsewhere on the site.
export const faqs: { question: string; answer: string }[] = [
  {
    question: "Remote or on-site?",
    answer:
      "Either. I'm based in Ahmedabad, India (IST, UTC+5:30): open to remote roles with product teams anywhere, and to on-site roles in Ahmedabad.",
  },
  {
    question: "What do you work with day to day?",
    answer:
      "React, Next.js and TypeScript, with Tailwind CSS for styling, React Query for server data, Zustand for client state, and React Hook Form with Zod for forms.",
  },
  {
    question: "What kind of work suits you best?",
    answer:
      "Product UI that real users touch every day: billing and plans, account and security flows, chat, design systems and transactional email. I take it from the design file to production.",
  },
  {
    question: "How do you decide how something should work?",
    answer:
      "I research first: how well-known products handle the same flow, and which pattern users already know. Then I pick the best one for the case, build it, and test its edge cases.",
  },
  {
    question: "How long have you been doing this?",
    answer:
      "About five years in web development. I started with responsive client websites in HTML, CSS and JavaScript, moved to React in 2023, and for the last year and a half I've built a SaaS product in React and Next.js.",
  },
  {
    question: "When can you start?",
    answer:
      "Within 15 days of an offer. I'm looking for a permanent, full-time role, and I'm open to contract work too.",
  },
  {
    question: "What hours do you work?",
    answer: "I'm flexible. I work from India (IST) and shift my hours to overlap with your team.",
  },
  {
    question: "How do I get your CV?",
    answer: "Email me at the address below and I'll reply with the PDF.",
  },
];
