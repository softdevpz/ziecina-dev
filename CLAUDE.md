# ziecina.dev — personal portfolio site

Portfolio site for Piotr Zięcina (Full Stack Developer, job hunting), at https://ziecina.dev.
Planning started 2026-10-16 in a Claude Code session opened in the home folder (`~`),
session id `79ada3ba-86d6-4d63-98ed-a04536124c38`.

## Decisions made so far
- **Bilingual PL + EN**: EN at `/en` (default), PL at `/pl`, with a language switcher.
- **Stack:** Next.js (static export) + TypeScript + Tailwind CSS, matching the CV.
- **Hosting:** Cloudflare **Workers with static assets** (decided 2026-10-22; the new dashboard steers new projects to Workers instead of Pages). Config in `wrangler.jsonc` (assets from `out/`, `404-page`, `force-trailing-slash`). Deployed through Workers Builds connected to GitHub: build `npm run build`, deploy `npx wrangler deploy`. Verified locally with `wrangler dev`: /en → 307 /en/, unknown URL → 404 Namek page. Live since 2026-10-22 at https://ziecina-dev.softdevpz.workers.dev (Worker `ziecina-dev`, auto-deploys on push to `main`). https://ziecina.dev attached and working (2026-10-22). `www.ziecina.dev` is a proxied CNAME to the apex with Redirect Rule "www to root" (`http.host eq "www.ziecina.dev"` → 301 to https://ziecina.dev + path, query kept); verified 2026-10-22. MX/SPF/DMARC verified untouched. The domain's DNS is already on Cloudflare. Since 2026-11-06 a tiny Worker (`worker/index.ts`, `run_worker_first: ["/"]`) answers `/` with a 302 to `/pl/` or `/en/` by Accept-Language (`Vary: Accept-Language`, query kept), so link previews get a real page with OG tags; every other path is served straight from `out/`. `src/app/(root)/page.tsx` (JS redirect) only matters for `npm run preview`. Wrangler needs Node 22: use nvm `v22.23.4` (Homebrew `node` is broken after an ICU upgrade).
- **DNS:** add only records for `ziecina.dev` / `www`. NEVER touch MX/SPF/DKIM/DMARC, because piotr@ziecina.dev depends on them.
- **Sections:** hero → projects (case studies) → experience → skills → about → contact. No skill bars.
- **Experience** is a compact timeline (2026-10-26, after feedback that copying the CV onto the site feels redundant): per job only role, company, period, one sentence and up to two results; details stay in the CV.
- **Business pages (Polish only, no hreflang, no language switcher, no repo link in the footer via `SourceLink`):**
  - **Repositioned 2026-11-20** (source: Claude Docs doc "Nowa treść strony ziecina.dev/dla-firm", written in a claude.ai chat): from small service firms ("Messenger, Excel i pamięć") to owners/managers of production, trade and service firms of ~10–100 people; message = data flow, shorter processes, automation, told in concrete terms (goods, people, time, money).
  - `/pl/dla-firm/` (`src/content/forBusiness.ts`, `ForBusinessView`): hero "Dane z hali, magazynu i biura w jednym systemie.", problems, 3 services, industries table, examples (material-flow *demonstration scenario* + Stajnia Lauden), process, pricing, security, FAQ, contact (+ link to partners).
  - **Main selling point = tailoring** (Piotr, 2026-11-20): the system adapts to the firm, not the other way round. Section `tailored` ("Szyte na miarę", `#na-miare`) right after services, a hero point, an FAQ item, and a "Pod Twój proces" card on dla-produkcji. Keep this message prominent in new copy.
  - `/pl/dla-produkcji/` (`forProduction.ts`, `ProductionView`) and `/pl/dla-partnerow/` (`forPartners.ts`, `PartnersView`, copyable pitch text): first versions, to be filled in step by step.
  - Shared building blocks in `src/components/business/parts.tsx` (hero, contact, cards, steps, `bookingHref`). Header CTA "Umów rozmowę".
  - Prices: free call; process analysis from 1 000 zł netto, deducted from the implementation; implementation price NOT published ("po analizie", set while planning the system, per Piotr 2026-11-20); maintenance from 400 zł/mies.; extensions 150 zł/h. No subscription offer for stables (the Lauden app is a test product).
  - Failure response: "zajmuję się nią od razu" (Piotr's call). Data "na serwerze w UE" is still unconfirmed by Piotr.
  - Lauden testimonial received 2026-11-21 (written by the owner): full text word for word in `caseStudies.stajnia.testimonial` (PL; EN translated and marked so, anchor `#opinia`), a short excerpt + `result` ("under two weeks, ages 12–82", from her words) in `example.stajnia` on dla-firm. Author shown as role only ("Właścicielka, Stajnia Lauden"); she did not answer the name question, so keep the role. Quotes are italic (Instrument Sans italic is loaded for this; Bricolage has no italic). Never edit her wording; context we want to add (e.g. Messenger) goes in our own text around the quote.
  - **Questions for the owner at the early-December 2026 meeting** (she asked to meet once she has closed the month):
    1. How much time the app saves on monthly billing, before vs now → `example.stajnia.result`.
    2. May we quote her chat remark "Na tą chwilę daje mi jeden dzień więcej wolnego w życiu"? (Private chat, NOT published until she agrees.)
    3. Would she add a sentence to the testimonial about Messenger: communication with boarders went through Messenger, it was tiresome, and that is where the app started? (She probably forgot; only her own words go in the quote.)
    4. Signature: name and surname, first name only, or the role? (Unanswered so far; the role is shown meanwhile.)
  - Hidden until available: material-flow demo (no example exists yet, so no "Zobacz demo" button and no production client claimed); partner commission rate (agreed one to one).
  - Piotr's phone number (`site.phone`) appears on these business pages ONLY. Booking: `site.booking` (Google Calendar); empty = mailto fallback.
  - The PL home Contact section has one low-key line linking to `/pl/dla-firm/` (`contact.business`).
  - Short links in `public/_redirects` (301, query kept): `/dla-firm`, `/dla-produkcji`, `/dla-partnerow`, and each `/en/…` twin → the `/pl/…/` page.
- **Blog:** postponed (2026-10-26). Plan when revisited: Piotr first writes 2–3 LinkedIn posts; if it sticks, add a "Notes" section (MDX in the repo, no CMS). Topic ideas: refresh-token race, PWA vs native for Stajnia, UI for older users, Prisma on Alpine, Next.js 16 static site on Cloudflare Workers.
- **Stajnia Lauden** (~/Projects/stadnina-app): may be shown publicly, but the **owner must approve the content before publishing**. The repo is **private** (kept as a product), so never link to the code. Screenshots use demo data only.
  - Linking https://stajnialauden.pl is confirmed (2026-10-16).
  - Testimonial: live since 2026-11-21 (the owner's own text, see Business pages). The owner has agreed to the name and screenshots in general, but sensitive data still needs her OK.
  - Screenshots are live (2026-10-22) in `public/images/stajnia/`: task board, owner boxes, ordering, admin users, billing.
  - Added 2026-11-10 from the LIVE app (production, horse names blurred with sharp, no upscaling): `stable-tablet` (locked tablet kiosk, 780 px wide), `service-catalog` (1015 px), `walk-out` (paddock-exit wall screen, cropped to two columns). Rejected: users/boxes lists (real names, e-mails, amounts), horses, providers, screen picker. On-site photos added 2026-11-20 (`photo-tablet`, `photo-feed-room`, `photo-walk-out`, horse names blurred, 1400 px): own case-study section `photos` ("W stajni" / "In the stable", before Screens) and `example.photos` on the business page, where the matching staff screenshots were dropped (only ordering + billing remain). Skipped: small feed room (security camera, little content), school screen (all "Bez zmian"), TV copy of the task board. `photo-tablet` was cleaned of dust and smudges on 2026-11-20 (OpenCV inpainting of low-contrast specks + hand fixes for specks touching letters that read as Polish diacritics); a replacement photo needs the same. Taken from the demo environment, with names, e-mails, horse names, herd numbers and amounts pixelated (script: blur rectangles, then resize to 1400 px). Any new screenshot must be redacted the same way before it goes into the public repo. The stable's prices count as private too (Piotr, 2026-11-23): `service-catalog` had its price column and the "w cenie 20 zł" note blurred; blur prices on every new screenshot.
  - Engineering claims checked against the stadnina-app repo on 2026-11-25: 146 unit + 137 e2e tests (site says 140+ / 130+, "ponad 280"); GitHub Actions only triggers the deploy over SSH (no tests in it, so say "automatic deployment", not CI/CD); backups are daily via `deploy/backup.sh` (cron), NOT before each deploy. Re-check before raising numbers or claims.
  - Users of the app are described as "owners (admins)" and "older people", per Piotr. The age range 12–82 may be quoted because the owner states it in her testimonial.
- **Build Budget** is public: github.com/softdevpz/build-budget-app, demo at build-budget-app-web.vercel.app.
- **The site's repo is public**: github.com/softdevpz/ziecina-dev (created 2026-10-16, branch `main`). README.md is written for recruiters; `.gitattributes` keeps `design/` out of language stats; `.node-version` (22) is read by Cloudflare's build. (it's a business card, not a product). The footer links to it. Never commit anything private to it (Stajnia Lauden code or real data).
- **Visual direction:** minimal and typographic, one accent colour: orange (inspired by Goku's gi; it isn't meant to read as anime). Light theme by default, with a dark-mode toggle (the user personally prefers dark, so polish it just as much).
- **Dragon Ball:** subtle nods only, never the main theme, and NO official artwork, logos or characters (copyright). Ideas for stage 3: an easter egg (Konami code or 7 clicks on the logo → "power level: over 8000" aura), a themed 404 page, one sentence about the hobby in About.
- The user makes all git commits themselves. Claude edits files and suggests a commit message.

## Files
- **Copy lives in `src/content/en.ts` and `pl.ts`** (typed by `src/content/types.ts`, so a missing translation fails the build). Edit text there. `content/*.md` is the archived v1 draft and is no longer kept in sync.
- `content/en.md`, `content/pl.md`: v1 copy draft (historical). v1 approved 2026-10-16. Remaining placeholders (testimonial, screenshots) are marked `[TODO: …]`. The phone number is NOT shown on the site; it's in the CV only.
- `assets/photo/`: `original.jpg` (main photo), `portrait-4x5.jpg` (hero), `avatar-square.jpg` (avatar/OG). `alt-mirrored.png` is too low-res, don't use it. `portrait-4x5-cutout.png` is the hero photo with the background removed (macOS Vision), shown on a warm-grey token background (`--photo-bg`) that changes with the theme.
- `design/mockup.src.html`: source of the mockup (with a `__PHOTO__` placeholder). `design/mockup.html` is the build with the photo inlined, published as https://claude.ai/artifact/7c57ZpuG3sgGEWSoRkPafn (private). Mockup v1, 2026-10-16: fonts Bricolage Grotesque + Instrument Sans + JetBrains Mono. Hero CTAs: View projects + email (Download CV lives only in the header).
- Links: github.com/softdevpz · linkedin.com/in/piotr-ziecina
- CV PDF: `~/Desktop/Piotr Ziecina CV.pdf` (the latest version may be elsewhere; ask the user).

## Code (stage 3, started 2026-10-16)
- **Next.js 16.4** (16.4.6 since 2026-11-17, security patch) (App Router, Turbopack) + React 19 + Tailwind v4 + TypeScript. This is newer than the model's training data: read `node_modules/next/dist/docs/` before using a Next API.
- `next.config.ts`: `output: "export"`, `trailingSlash`, `experimental.globalNotFound`, `turbopack.root` (a stray `~/package-lock.json` exists).
- Routes: `src/app/[lang]/` (root layout with `<html lang>`, home page, `projects/stajnia-lauden/`), `src/app/(root)/page.tsx` (`/` → JS redirect to /pl/ or /en/ by browser language), `src/app/global-not-found.tsx` (bilingual "Namek" 404 with `NamekExplosion`: a canvas-drawn green planet that cracks, explodes and re-forms on a 7.5 s loop; static planet with reduced motion).
- `src/lib/site.ts`: locales, links (email, GitHub, LinkedIn, CV path), paths. `src/lib/metadata.ts`: canonical + hreflang + OG.
- Design tokens are CSS variables in `src/app/globals.css`, mapped to Tailwind colours (`bg-bg`, `text-muted`, `text-accent`, `bg-accent-fill`…) and the type ladder (`text-hero/h2/h3/h4/lede`).
- Theme: inline `themeScript` in `<head>` (no flash) + `ThemeToggle` (localStorage `theme`).
- Easter egg `PowerLevel`: Konami code or 7 quick clicks on the logo → orange aura on the portrait + "Power level: over 8000!" (changed from 9000 on 2026-12-01: 8000 is the original manga line, Vegeta; 9000 comes from the English anime dub).
- Commands: `npm run dev`, `npm run build` (→ `out/`), `npm run preview` (serves `out/` on :4173), `npm run lint`.
- Public assets: `public/images/portrait.png` (cutout), `og-avatar.jpg`, `icon.svg`, `public/cv/Piotr-Ziecina-CV.pdf` (latest CV as of 2026-11-06, source: `~/Desktop/CV/Proby/Piotr_Ziecina.pdf`; one English CV for both languages).
- CV links: sticky header + "Full CV" under Experience (removed from Contact on 2026-10-22).
- Hero on phones: intro → photo → buttons/location (2026-10-26). Case study accessibility rules are plain text (tiles removed).
- Case studies (2026-10-26): one shared layout `CaseStudyView` + `caseStudyRoute(slug)`; content in `dict.caseStudies.{stajnia,buildBudget}` (type `CaseStudy`, optional sections: users, testimonial, screens). Routes `/[lang]/projects/stajnia-lauden/` and `/[lang]/projects/build-budget/`; "Next project" links cycle between them.
- Build Budget is framed as Piotr's own need (he is building his own house; 2026-10-26): one place for everything per stage (budget, receipts, invoices, permits, photos, contacts). Piotr is polishing the app and will send screenshots.
- Hero/meta wording (2026-10-26, after feedback): "from discovery workshops with clients to releases in production" / "od warsztatów produktowych z klientem po wdrożenie na produkcję". OG images regenerated; re-run LinkedIn Post Inspector after deploy.
- Build Budget case study content comes from the public repo's README and code (e.g. idempotent refresh in `apps/api/src/auth/auth.service.ts`). No screenshots yet: the demo needs a login, so Piotr will send them; the screens section stays hidden until then.
- build-budget-app's README links to ARCHITECTURE.md, which exists on no branch (checked 2026-10-26). The "architecture write-up" highlight was removed from the site; re-add it once the file is in the repo.
- Portrait caption is 3 lines: React · Next.js / Node.js · NestJS / MySQL · PostgreSQL (SQL/NoSQL suggestion rejected). 404 has a single button to "/" (language auto-detected).
- Open TODOs in code: the portrait PNG is 450 KB (optimise in stage 5).

## Stage 5 (SEO & performance), 2026-10-22
- Images are WebP with 480/700 px variants and `srcset` (`src/lib/images.ts` holds screenshot sizes). Total image weight went from ~1.8 MB to ~300 KB.
- Open Graph: `public/og/{en,pl}.png` (1200×630) rendered from `scripts/og/template.html` with `npm run og`; `summary_large_image`.
- `src/app/sitemap.ts` (with hreflang alternates) and `robots.ts`, both `force-static`.
- `PersonJsonLd` on the home page (schema.org Person, sameAs GitHub/LinkedIn).
- `public/_headers`: nosniff, referrer policy, permissions policy, X-Frame-Options DENY, immutable cache for `/_next/static/*`. Verified on `wrangler dev`.
- Lighthouse mobile, local: home 92/100/100/100, case study 96/100/100/100. LCP element is the hero portrait (render delay under simulated throttling).
- Cloudflare Web Analytics is on (automatic setup, 2026-10-22): the beacon is injected at the edge, no code in the repo. Verified on /en/, /pl/ and the case study.
- Google Search Console: domain property verified by a separate `google-site-verification` TXT record on the apex (SPF untouched); sitemap submitted (2026-10-22). Keep the TXT record, Google re-checks it.
- LinkedIn Post Inspector run for /en/ on 2026-10-22: the OG card shows correctly. Since 2026-10-26 every page also has `<meta name="author">` and `<meta name="publish_date">` (= `site.launched`, 2026-10-22) so the inspector shows no missing fields.

## Plan
0. Decisions ✅ · 1. Copy ✅ (v1 approved) · 2. Visual mockup ✅ (further changes happen in code) · 3. Implementation (v1 built, builds clean) ·
4. Deploy + DNS ✅ (ziecina.dev, www → apex) · 5. SEO/OG/Lighthouse/analytics/Search Console ✅ · 6. Link the site from the CV, LinkedIn and GitHub profile
