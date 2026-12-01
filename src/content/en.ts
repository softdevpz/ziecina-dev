import type { Dictionary } from "./types";

export const en: Dictionary = {
  meta: {
    title:
      "Piotr Zięcina — Full Stack Developer (React, Next.js, NestJS, TypeScript)",
    description:
      "Full Stack Developer from Wrocław with 4+ years of commercial experience. I build web apps end to end, from discovery workshops with clients to releases in production.",
  },
  nav: {
    projects: "Projects",
    experience: "Experience",
    skills: "Skills",
    about: "About",
    contact: "Contact",
    downloadCv: "Download CV",
    menu: "Menu",
    themeToggle: "Toggle dark mode",
    languageLabel: "Language",
    otherLanguageName: "Polski",
  },
  hero: {
    badge: "Open to new opportunities",
    name: "Piotr Zięcina",
    role: "Full Stack Developer",
    lede: "I build web applications end to end, from discovery workshops with clients to releases in production. React, Next.js and Vue on the frontend; Node.js, NestJS and SQL on the backend. **4+ years of commercial experience**, most recently at SmartBear.",
    viewProjects: "View projects",
    location: "Wrocław, Poland · open to remote and hybrid",
    portraitAlt: "Portrait of Piotr Zięcina",
    portraitCaption: [
      "React · Next.js",
      "Node.js · NestJS",
      "MySQL · PostgreSQL",
    ],
  },
  projects: {
    eyebrow: "Projects",
    heading: "Built, shipped, used.",
    intro:
      "Two products I designed, built and deployed on my own. One runs a real business every day; the other is open source.",
    stajnia: {
      name: "Stajnia Lauden",
      tagline:
        "A production web app that runs the daily work of a horse boarding stable with 60+ boxes.",
      labels: {
        production: "In production",
        client: "Real client",
        period: "2026 – present",
      },
      short:
        "The stable used to coordinate services, feeding and turnout over social media messengers. I replaced that with one web app used every day by the owners (admins), staff, trainers, horse owners and lessees on phones, tablets and wall-mounted screens.",
      facts: [
        { value: "5", label: "user roles" },
        { value: "140+", label: "unit tests" },
        { value: "130+", label: "e2e tests" },
        { value: "PWA", label: "+ Web Push" },
      ],
      stack:
        "Next.js · TypeScript · Tailwind CSS · NestJS · Prisma · PostgreSQL · PWA & Web Push · Docker · Caddy · GitHub Actions · Jest · Supertest",
      readCaseStudy: "Read the case study",
      privateNote:
        "Commercial product. Source code is private; I'm happy to walk through it during an interview.",
      screenshot: {
        src: "/images/stajnia/task-board.webp",
        alt: "Stajnia Lauden staff task board: a grid of numbered boxes with open tasks highlighted",
        label: "demo data · details blurred",
      },
    },
    buildBudget: {
      name: "Build Budget",
      tagline:
        "Track a house build: stages, expenses against budget, documents and bank-ready PDF reports.",
      labels: { openSource: "Open source", liveDemo: "Live demo" },
      short:
        "I'm building my own house and wanted one place for everything about it. Build Budget splits the build into stages and keeps each stage's budget, receipts, documents and photos together, shared in real time with everyone on the project.",
      highlights: [
        "JWT access and refresh tokens in httpOnly cookies, with silent refresh. I found and fixed a race condition where parallel requests were refreshing the token at the same time.",
        "Stripe subscriptions with signature-verified webhooks. The free plan is limited to one project.",
        "PDF bank reports generated in the background with Redis and BullMQ.",
        "Real-time collaboration: project members see each other's changes live over WebSockets.",
        "Document uploads straight to S3 with presigned URLs, plus a construction diary with photos.",
        "Bilingual UI (PL/EN) with next-intl.",
        "CI runs unit tests (80% coverage thresholds on files with logic), end-to-end tests against a real database, and builds both apps.",
      ],
      moreHighlights: "More highlights",
      lessHighlights: "Show less",
      stack:
        "Next.js · TypeScript · Tailwind CSS · TanStack Query · NestJS · Prisma · PostgreSQL · Redis · BullMQ · Socket.io · Stripe · AWS S3 · Docker · GitHub Actions",
      demoButton: "Live demo",
      codeButton: "Code on GitHub",
      budget: {
        title: "House in Sobótka",
        meta: "budget · PLN",
        spentOf: "Spent of 780,000 PLN",
        spent: "512,340",
        stages: [
          { name: "Foundations", percent: 98 },
          { name: "Walls", percent: 107 },
          { name: "Roof", percent: 71 },
          { name: "Windows", percent: 34 },
          { name: "Installations", percent: 8 },
        ],
        presence: "2 people editing now",
      },
    },
    demoData: "demo data",
  },
  experience: {
    eyebrow: "Experience",
    heading: "Where I've worked",
    jobs: [
      {
        period: "2024 – present",
        role: "Software Developer",
        company: "SmartBear",
        summary: "Two AI-powered testing products: Reflect (Vue.js, Scala) and Visual Test (React, Next.js, NestJS). Built features on the company's in-house LLM: requests to its API and handling the responses in the product.",
        results: ["Designed and built a test-data lookup, frontend and backend, that became the customer support team's main tool.", "Cut security vulnerabilities by 40% through systematic dependency audits and upgrades."],
      },
      {
        period: "2022 – 2024",
        role: "Full Stack Developer",
        company: "Ampcasd",
        summary: "Led a team of 4 building a CMS and a booking and payments platform for a cultural centre in Germany, from discovery to launch in about a year.",
        results: ["Grew the platform to 1,600+ users and 1,800+ subscriptions sold."],
      },
      {
        period: "2019 – 2022",
        role: "Electrical Supervisor",
        company: "KNAPP",
        summary: "Supervised construction of automated warehouse and shipping systems for clients such as Tiffany, Kroger, Adidas and M&S.",
        results: [],
      },
    ],
    fullCv: "Full CV (PDF)",
  },
  skills: {
    eyebrow: "Skills",
    heading: "What I work with",
    groups: [
      {
        name: "Frontend",
        items: "React, Next.js, Vue.js, TypeScript, Tailwind CSS, PWA, SSR/ISR",
      },
      {
        name: "Backend",
        items:
          "Node.js, NestJS, Prisma, TypeORM, PostgreSQL, MySQL, REST, GraphQL, WebSockets, Redis, BullMQ, Scala (commercial)",
      },
      {
        name: "AI",
        items:
          "In-house LLM integration via API (SmartBear), AI agents in Claude: plan mode, agentic workflows, spec-driven development, custom skills and requirements in Markdown",
      },
      {
        name: "Cloud & DevOps",
        items: "AWS, Docker, Terraform, GitHub Actions, Caddy, VPS",
      },
      {
        name: "Quality",
        items:
          "Jest, Vitest, React Testing Library, Playwright, Supertest, unit and end-to-end testing, dependency auditing",
      },
      {
        name: "Integrations & tools",
        items: "Stripe, PayPal, SEPA Direct Debit, Amplitude, Web Push, Figma, Jira, Git",
      },
    ],
  },
  about: {
    eyebrow: "About",
    heading: "From warehouses to web apps",
    paragraphs: [
      "Before software I was an electrical supervisor at KNAPP, building automated warehouses for global brands. That's where I learned to work to deadlines and specs and to coordinate with people on site.",
      "Today I build web applications, and the part I enjoy most is the whole loop: understanding what a client really needs, building it and seeing it used every day. I care about tests, clear decisions and software that's simple for the people using it.",
    ],
    facts: [
      { label: "Based in", value: "Wrocław, Poland" },
      {
        label: "Education",
        value:
          "BSc, Electronics and Telecommunications, Wrocław University of Science and Technology",
      },
      { label: "Languages", value: "Polish (native) · English (B2), used daily in an international team" },
      {
        label: "Looking for",
        value: "Full stack or frontend role, remote or hybrid",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    heading: "Let's talk.",
    lead: "I'm looking for a full stack or frontend role. If you think I'd be a good fit for your team, write to me.",
    copy: "Copy",
    copied: "Copied",
    copyFallback: "Press ⌘C / Ctrl+C to copy",
  },
  footer: { builtWith: "Built with Next.js", source: "Source on GitHub" },
  caseStudyUi: { back: "All projects", linksLabel: "Links" },
  caseStudies: {
    stajnia: {
      seo: { title: "Stajnia Lauden case study — Piotr Zięcina", description: "How I built a production web app that runs the daily work of a horse boarding stable with 60+ boxes." },
      chips: [{ text: "In production", live: true }, { text: "Real client" }, { text: "2026 – present" }],
      name: "Stajnia Lauden",
      tagline: "A production web app that runs the daily work of a horse boarding stable with 60+ boxes.",
      links: [{ label: "stajnialauden.pl", href: "https://stajnialauden.pl" }],
      linksNote: "Code is private",
      meta: [
      {
        label: "Role",
        value: "Everything: requirements, UX, backend, frontend, deploy",
      },
      {
        label: "Users",
        value: "Owners (admins), staff, trainers, horse owners, lessees",
      },
      { label: "Devices", value: "Phones, tablets, wall-mounted screens" },
    ],
      problem: {
      heading: "The problem",
      body: "A stable with 60+ boxes, its staff and many horse owners. Schedules and billing lived in Excel and on paper, and every request (“extra hay for box 12”, “turn him out at 10 tomorrow”) went through Facebook Messenger and the staff's memory. Messages got lost in chat threads, and extra services were billed by hand at the end of the month. That messy communication is where the app began.",
    },
      role: {
      heading: "My role",
      body: "Everything: requirements gathering with the owner, UX, backend, frontend, deployment and support. I met the client regularly, turned feedback into small iterations and shipped frequent production releases.",
    },
      built: {
      heading: "What I built",
      items: [
        {
          title: "One app for five roles",
          body: "Admin, staff, trainer, horse owner and lessee. Each role sees only what it needs, with role-based access control enforced on the API.",
        },
        {
          title: "Service orders",
          body: "Horse owners order one-off or subscription services for today or tomorrow. Staff see them on a live task board and accept, complete or cancel them.",
        },
        {
          title: "Feeding and turnout instructions",
          body: "Owners pick from a catalogue of ready-made messages. Staff see today's plan per box, and staff can change times for today only.",
        },
        {
          title: "Billing",
          body: "Monthly boarding, camera and lease fees, one-off and subscription services, net/gross VAT per box (horses billed to a company), and separate cash and bank-transfer balances. Prices are frozen on each order, so later catalogue changes never rewrite history.",
        },
        {
          title: "Scheduled jobs",
          body: "Daily tasks from subscriptions, monthly charges and payment reminders.",
        },
        {
          title: "Web Push notifications",
          body: "With an icon badge counter for staff and owners, working even when the app is closed.",
        },
      ],
    },
      users: {
      heading: "Designed for real users",
      body: "Many users are older people, so the UI follows strict rules: text is at least 18 px, buttons and other touch targets are at least 48 px, and a status is always written out, never shown by colour alone. Feed rooms and paddock exits have wall-mounted screens that show today's plan without anyone touching them.",
    },
      engineering: {
      heading: "Engineering",
      items: [
        "REST API in NestJS + Prisma/PostgreSQL with email verification, password reset and secure photo uploads.",
        "**140+ unit and 130+ end-to-end tests** (Jest, Supertest), covering access rules (“a lessee can't see another lessee's fees”).",
        "Automatic deployment with GitHub Actions → Docker Compose on a VPS, with Caddy for automatic HTTPS, daily database and photo backups, and data-safe migrations.",
        "A decision log: every significant change is written down with the reason behind it and the options that were rejected.",
      ],
    },
      decision: {
      heading: "Key decision",
      from: "React Native (Expo)",
      to: "Installable PWA",
      title: "A PWA instead of a native app",
      body: "I started with a React Native (Expo) app. After watching how the owner actually used her phone, we switched to a single installable web app. It's one codebase for every device, needs no app store, and updates instantly. That was the right call, and I'd make it again.",
    },
    testimonial: {
      heading: "What the owner says",
      quote: [
        "Piotr built a dedicated system for our stable that genuinely makes our daily work and the organisation of the whole business easier. We used to run things in Excel and on paper; now we have everything in one place. From the start he understood our needs and knew how to turn them into concrete, practical solutions. We now see every discrepancy as it happens and can deal with it calmly. Boarders no longer have to bother us with lots of questions, because the app answers most of them. The staff use the task board, and I, as the owner, use the user panel and the billing module.",
        "Both the grooms and the boarders found their way around the new system very quickly. In under two weeks we had fully switched to working through the app. Interestingly, the system is used by people aged 12 to 82, so it really is intuitive.",
        "What I value most is Piotr's commitment, his openness to our ideas and his patience in fine-tuning the details. It wasn't just about building a website or an app, but a solution that truly meets our needs and improves how the business runs. Everything is well thought out, convenient and tailored to the specifics of our business. Working together went very smoothly.",
      ],
      author: "Owner, Stajnia Lauden",
      note: "Translated from Polish",
    },
    photos: {
      heading: "In the stable",
      note: "What it looks like day to day: a tablet for staff and TVs in the feed rooms and by the paddock exit. Horse names are blurred.",
      items: [
        { src: "/images/stajnia/photo-tablet.webp", alt: "Tablet mounted on the stable wall showing the staff task board", caption: "Tablet on the stable wall · staff task board", wide: true },
        { src: "/images/stajnia/photo-feed-room.webp", alt: "TV in the feed room with feeding changes for breakfast, lunch and dinner", caption: "Feed room · today's feeding changes" },
        { src: "/images/stajnia/photo-walk-out.webp", alt: "TV by the paddock exit with owner requests for individual boxes", caption: "Paddock exit · owner requests" },
      ],
    },
      screens: {
      heading: "Screens",
      note: "Screenshots from the demo environment and the live app. Names, e-mails, horse names and amounts are blurred.",
      items: [
        { src: "/images/stajnia/task-board.webp", alt: "Staff task board with numbered boxes and open tasks", caption: "Staff · task board on a tablet", wide: true },
        { src: "/images/stajnia/feed-room.webp", alt: "Wall-mounted feed-room screen with breakfast, lunch and dinner changes per box", caption: "Feed room · wall screen with today's feeding changes", wide: true },
        { src: "/images/stajnia/walk-out.webp", alt: "Screen by the paddock exit with owner requests for individual boxes", caption: "Paddock exit · which horses stay in, which the owner turns out", wide: true },
        { src: "/images/stajnia/stable-tablet.webp", alt: "Locked stable tablet with the box board, new messages and announced visits", caption: "Stable tablet · task board, tap to unlock" },
        { src: "/images/stajnia/service-catalog.webp", alt: "Stable service catalogue with price, VAT, billing type, time of day and time window", caption: "Admin · service catalogue with billing rules" },
        { src: "/images/stajnia/owner-boxes.webp", alt: "Horse owner's home screen with stable announcements, leases and boxes", caption: "Horse owner · boxes and announcements" },
        { src: "/images/stajnia/order-service.webp", alt: "Ordering a one-off service from the catalogue", caption: "Horse owner · ordering a service" },
        { src: "/images/stajnia/admin-users.webp", alt: "Admin list of users with roles and balances", caption: "Admin · users and balances" },
        { src: "/images/stajnia/billing.webp", alt: "Billing view for one client with balances and payment history", caption: "Admin · billing for one client" },
      ],
    },
      next: { label: "Next project", name: "Build Budget", slug: "buildBudget" },
    },
    buildBudget: {
      seo: { title: "Build Budget case study — Piotr Zięcina", description: "How I built Build Budget, an open-source app for tracking a house build: budget per stage, documents, PDF bank reports and live collaboration." },
      chips: [{ text: "Open source" }, { text: "Live demo", live: true }, { text: "Personal project" }],
      name: "Build Budget",
      tagline: "Track a house build: stages, expenses against budget, documents and bank-ready PDF reports.",
      meta: [{ label: "Role", value: "Everything: product, API, frontend, infrastructure, CI" }, { label: "Stack", value: "Next.js · NestJS · PostgreSQL · Redis" }, { label: "Hosting", value: "Vercel (web) · Railway (API)" }],
      links: [{ label: "Live demo", href: "https://build-budget-app-web.vercel.app" }, { label: "GitHub", href: "https://github.com/softdevpz/build-budget-app" }],
      linksNote: "Code is public",
      problem: { heading: "The problem", body: "I'm building my own house, and a build produces a lot of information: contractors' phone numbers, photos from the site, receipts, invoices and permits. Each stage has its own pile, and in practice it ended up scattered across spreadsheets, a phone gallery and paper folders. I wanted one place to store all of it, organised by stage and next to the budget, so I can find anything in seconds and share it with everyone involved." },
      role: { heading: "My role", body: "Everything, end to end: product scope, the NestJS API, the Next.js frontend, infrastructure and CI. I built it as a complete SaaS product rather than a CRUD demo, with proper auth, payments, background jobs, file storage and real-time updates." },
      built: {
        heading: "What I built",
        items: [
          { title: "Budget per stage", body: "The build is split into stages, and each stage has its own page with its expenses, documents, diary and tasks. Expenses are tracked against the planned budget, with a summary chart and a warning on every stage that goes over." },
          { title: "Documents and construction diary", body: "Receipts, invoices and permits go straight from the browser to S3 through presigned URLs, so the API never handles the bytes. Each stage has a diary with photos from the site." },
          { title: "Bank-ready PDF reports", body: "Reports are generated in the background with Redis, BullMQ and PDFKit, so a heavy report never blocks a request. The user downloads it when it's ready." },
          { title: "Live collaboration", body: "A project can be shared with owner and editor roles. Socket.io pushes stage and expense changes to everyone who has the project open." },
          { title: "Subscriptions", body: "Stripe Checkout with a free plan limited to one project. The plan status changes only through signature-verified webhooks." },
          { title: "Reminders and cost benchmark", body: "A daily job e-mails reminders for tasks due within three days. A nightly job computes anonymised cost per m² by region and stage, cached in Redis and shown on a public page." },
        ],
      },
      engineering: {
        heading: "Engineering",
        items: [
          "Monorepo: Next.js (App Router) web app, NestJS API and a shared package, so the password policy is defined once for both.",
          "JWT access and refresh tokens in httpOnly cookies set by Next.js route handlers. An authenticated proxy refreshes the session silently, and e-mail verification is required before the first login.",
          "**Unit tests with 80% coverage thresholds** on logic-heavy files, plus **end-to-end tests** that boot the real app against a separate database. CI runs both and builds both apps on every push, with Postgres and Redis as service containers.",
          "Multi-stage Docker image on node:20-slim rather than Alpine, because Prisma's query engine needs glibc and OpenSSL. The image contains only the API workspace.",
          "E-mail goes through Mailpit locally and Resend's HTTPS API in production, because Railway blocks outbound SMTP.",
          "Bilingual UI (PL/EN) with next-intl.",
        ],
      },
      decision: { heading: "Key decision", from: "Rotate on every refresh", to: "Idempotent refresh", title: "Fixing a refresh-token race condition", body: "Every panel on the project page fetches its own data, so when the access token expires several requests try to refresh it at the same moment. With rotation on every refresh, the first request to land invalidated the token the others were still holding, and the user was logged out mid-session. I made refresh idempotent: the refresh token is rotated only when a new session starts (login or e-mail verification), so parallel refreshes all succeed against the same token." },
      next: { label: "Next project", name: "Stajnia Lauden", slug: "stajnia" },
    },
  },
  easterEgg: { toast: "Power level: over 8000!" },
};
