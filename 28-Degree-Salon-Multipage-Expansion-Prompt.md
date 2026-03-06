# 28 Degree Salon — Multi-Page Expansion Prompt
### Extending the Single-Page Site into a Full Digital Atelier

---

## Context & Continuity Directive

You are expanding an **existing single-page 28 Degree Salon website** into a full multi-page digital experience. The existing site already contains: Hero, Services, Portfolio, and Book Now sections — built with the **Noir Atelier** design system (Pitch `#0A0A0A` backgrounds, Burnished Gold `#C9A84C` accents, `Cormorant Garamond` headlines, `Italiana` drama italic, `DM Mono` data labels).

**The prime directive for this expansion:**
Every new page must feel like it was always part of the same building. Same air. Same light. Same gravity. A visitor navigating from the homepage to the Bridal page to the Blog should never feel like they've changed websites — only moved deeper into the same atelier.

**Do not redesign. Do not reinvent. Extend.**

---

## Global System — Applied to Every Page

These elements are **shared infrastructure**. Build them once as reusable components. Every page inherits them without exception.

### I. The Persistent Navbar — "The Floating Blade" (Enhanced)

The existing navbar now carries **5 links** (expanded from 4):

`Services` · `Bridal` · `About` · `Journal` · `Book Now`

- **Active State:** The current page's nav link gets a thin `1px` gold underline (`text-decoration: underline`, `text-underline-offset: 6px`, accent colour). All other links at `0.6` opacity.
- **Transition between pages:** On nav link click, do **not** hard-navigate. Use React Router's `<Link>` component. The page transition (defined below) fires before the new page mounts.
- **Mobile:** Hamburger opens a full-screen dark overlay. Nav links stagger in from the right — `x: 60 → 0`, `opacity: 0 → 1`, `0.08s` stagger, `power3.out`. Current page link highlighted in gold.

---

### II. Page Transition System — "The Curtain"

Every page change must feel **intentional and cinematic**, never abrupt.

- **Mechanism:** A `position: fixed`, `z-index: 9999`, full-viewport `<div>` in Pitch `#0A0A0A`. On page exit: this curtain sweeps **in** from the bottom (`y: 100% → 0`, `0.5s`, `power3.in`). On page enter: curtain sweeps **out** upward (`y: 0 → -100%`, `0.5s`, `power3.out`) after the new page has mounted.
- **During the curtain hold** (the ~`0.1s` pause between sweep-in and sweep-out): the salon's logo mark (`28°`) fades in at the center in gold, then fades out as the curtain lifts.
- **Implementation:** Use a `TransitionLayout` wrapper component with `useLocation()` from React Router. GSAP `timeline` handles the sequence. Wrap all routes in this layout.
- **Never use CSS transitions alone for this.** GSAP timeline only — it must be frame-perfect.

---

### III. Breadcrumb System — "The Coordinate"

Appears on all inner pages (About, Bridal, Journal, individual Blog posts). **Never on the homepage.**

- **Position:** Top-left, below the navbar, `padding-top: 120px` (clears the fixed nav).
- **Format:** `Home / Bridal` or `Home / Journal / Hair Colour Guide` — in `DM Mono`, `0.75rem`, `0.5` opacity. The current page segment is full opacity, no link. Prior segments are links with `translateY(-1px)` hover lift.
- **Separator:** `·` in gold accent, `0.4` opacity.
- **Animation:** Fades in after the page curtain lifts, `0.4s` delay, `opacity: 0 → 1`.

---

### IV. The Shared Footer — "The Signature" (Unchanged from Homepage)

Identical footer on every page. `rounded-t-[5rem]`. Pitch background.

- Brand column: `28°` mark + `"28 Degree Unisex Salon"` in heading font + `"Ramesh Nagar, Delhi"` in `DM Mono`.
- Navigation column: All 5 nav links + `Privacy Policy`.
- Connect column: Instagram `@28degreesalonofficial`, Phone `093105 03412`, Address, Google Maps link.
- Bottom bar: `"System Online ●"` pulsing green dot, copyright in `DM Mono` at `0.4` opacity.
- Floating WhatsApp button: `position: fixed`, `bottom-6 right-6` — present on **every page**.

---

## Page 01 — About Us / Our Story
### `/about` — *"The Provenance"*

**Page Goal:** Within 60 seconds of landing, the visitor must feel that the people behind 28 Degree are not just skilled technicians — they are artists with a point of view. Trust is built through **specificity**, not claims.

**Page Mood:** The homepage breathes darkness and gold luxury. The About page introduces **warmth within that darkness** — slightly warmer image tones, slightly more generous line spacing, a more personal voice. Same palette. Softer temperature.

---

#### Section A — Page Hero: "The Origin Frame"

- **Height:** `70dvh` (shorter than homepage — this is an inner page, not an opening statement).
- **Background:** Full-bleed Unsplash image — keywords: `"salon mirror editorial dark"` or `"hairdresser hands close-up warm light"`. Same gradient overlay as homepage hero (`to-bottom-left`, Pitch at `80%` opacity).
- **Breadcrumb:** Top-left, as per global system.
- **Content — bottom-left anchored:**
  - Monospace label: `"/ OUR PROVENANCE"`
  - Line 1 (heading font, `Cormorant Garamond`, `2.5rem`, tracked): `"BORN IN RAMESH NAGAR."`
  - Line 2 (drama italic, `Italiana`, `5vw`): `"Built on craft."`
  - Sub-line (`DM Mono`, `0.85rem`, `0.6` opacity): `"Ramesh Nagar, Delhi — Est. 2018"` (adjust year to actual founding year)
- **Animation:** Same GSAP stagger fade-up as homepage hero. `y: 40 → 0`, `opacity: 0 → 1`, `0.07s` stagger, fires after page curtain lifts.

---

#### Section B — The Founding Story: "The Manuscript"

Full-width section. Dark surface `#1A1A1A` background (one step lighter than Pitch — creates depth without breaking the system).

- **Layout:** Two-column, `60/40` split. Left column: the story text. Right column: a single editorial portrait image (salon interior or hands-at-work close-up), `rounded-[2.5rem]`, with a thin gold border `1px`.
- **Monospace label above heading:** `"— 01 / THE STORY"`
- **Heading:** `"Why 28 Degrees?"` in `Cormorant Garamond`, `3rem`. On hover over the heading, a subtle gold underline draws in from left — `width: 0 → 100%`, `0.4s` ease.
- **Body copy (generate from this brief):** The name `"28 Degree"` reflects the precise temperature at which hair colour develops perfectly — the sweet spot between art and science. The salon was founded on the belief that every client deserves not just a service, but a transformation calibrated to them. Write 3 short paragraphs in a warm, confident voice. No superlatives. No "we are the best." Specific and assured.
- **Pull quote:** One sentence from the story, broken out in `Italiana` italic, `2rem`, gold accent colour, centered, with a `1px` gold rule above and below. Example structure: `"Precision is not a technique. It is a disposition."`
- **Animation:** Left column fades in from `x: -40`, right image from `x: 40`. ScrollTrigger, `start: "top 80%"`.

---

#### Section C — The Team: "The Faces of the Craft"

**Three** featured team members. This section must feel like an editorial magazine spread — not a corporate org chart.

- **Layout:** Horizontal row of 3 cards on desktop. Single column stack on mobile.
- **Each Card:**
  - **Image:** Portrait photo placeholder (`rounded-[2rem]`, `aspect-ratio: 3/4`). On hover: image `scale(1.04)`, a gold overlay at `0.1` opacity fades in.
  - **Name:** `Cormorant Garamond`, `1.5rem`, bold. Below: a monospace role label in gold — e.g., `"/ MASTER COLOURIST"`.
  - **Specialisation line:** `body font`, `0.8rem`, `0.7` opacity — 1 sentence. For Mr. Saqib: `"Known for rescuing the irredeemable — including a 7-hour detangle that no other salon would attempt."` For Karan: Generate a similarly specific, craft-focused line.
  - **Years of experience:** Bottom of card. `DM Mono`, small. Format: `"12 YRS / COLOUR + CUT"`.
  - **Card surface:** `#1C1C1C`, `1px` gold border, `rounded-[2rem]`, tinted shadow.
- **Section label:** `"— 02 / THE TEAM"` in `DM Mono`.
- **Heading above cards:** `"The Hands Behind the Work"` in `Italiana` italic, `4vw`.
- **Animation:** Cards stagger in — `opacity: 0 → 1`, `y: 30 → 0`, `0.15s` stagger, ScrollTrigger.

---

#### Section D — The Values: "The Four Tenets"

Four core values rendered as large typographic statements — not icon cards.

- **Layout:** Full-width. Each value is a row — a number in `DM Mono` gold (`01`, `02`, `03`, `04`), a `1px` gold horizontal rule, and the value name in `Cormorant Garamond` `3rem` that **slides in from the right** on scroll.
- **Values (generate copy for each):**
  1. `"Precision"` — every cut, colour, treatment calibrated. Not approximate.
  2. `"Patience"` — the willingness to spend 7 hours on one client's hair. Because it matters.
  3. `"Hygiene"` — a non-negotiable. Sterilised tools, clean surfaces, every single time.
  4. `"Discretion"` — your transformation is your own. We create it; you own it.
- **Each value row:** Hover state — the value name shifts to gold accent. A secondary descriptor line (`DM Mono`, `0.75rem`) slides down from `height: 0` revealing a 1-line expansion of the value.
- **Section label:** `"— 03 / OUR TENETS"`
- **Animation:** Each row enters from `x: 60 → 0` as it scrolls into view, `0.1s` stagger between rows.

---

#### Section E — CTA Bridge: "The Invitation"

A short, full-width dark banner that transitions the visitor naturally toward booking.

- **Copy:** Monospace label `"/ READY?"` then heading in `Italiana` italic: `"Meet us in the chair."` Then a sub-line in body font: `"Appointments available daily until 9 PM."`
- **Two CTAs:** WhatsApp Book button (primary, gold fill) + `"View Our Work"` ghost button linking to Portfolio.
- **Background:** Subtle radial gold glow at `0.08` opacity, centered.

---

## Page 02 — Bridal Package Page
### `/bridal` — *"The Bridal Sanctum"*

**Page Goal:** Convert high-intent bridal visitors into consultation bookings. The bridal client is research-heavy, emotionally invested, and has a long decision timeline. This page must be the most **emotionally resonant** page on the site — and the most **informationally complete**.

**Page Mood:** Same dark/gold system, but with a single tonal shift — introduce **Rose Blush `#C4849A`** as a tertiary accent on this page only. It does not appear anywhere else on the site. It signals: *this space is for brides*. It is used sparingly — in one section divider, in the pricing table highlight, and in the testimonial section background tint.

---

#### Section A — Page Hero: "The Veil"

- **Height:** `85dvh` — taller than the About hero, more commanding.
- **Background:** Full-bleed Unsplash image — keywords: `"bridal hair editorial dark luxury"` or `"bride close-up hair jewellery dark background"`. Gradient overlay heavier on the left (`to-right`, Pitch `90% → transparent`).
- **Content — left-anchored, vertically centered:**
  - Monospace label: `"/ THE BRIDAL SANCTUM"`
  - Line 1 (`Cormorant Garamond`, `1.8rem`, gold, tracked): `"YOUR WEDDING DAY,"`
  - Line 2 (`Italiana` italic, `8vw`, ivory): `"Unrepeatable."`
  - Sub-line: `"Full-day bridal suites available. Trials, draping, and the complete transformation — all under one roof."` in body font, `0.8rem`, `0.65` opacity.
  - CTA: `"Enquire for Your Date"` — gold fill button, WhatsApp link with pre-filled bridal message: `"Hi, I'd like to enquire about bridal services at 28 Degree Salon for my wedding date."`
- **Right side of hero:** A floating editorial card (`rounded-[2rem]`, dark surface `0.85` opacity, `backdrop-blur-sm`, `1px` blush border) — contains: `"Bridal bookings fill fast"` in `DM Mono`, `"Book your trial 4–6 weeks before your date"` in body font, a small calendar icon (Lucide `CalendarHeart`).
- **Animation:** Hero content fades up. The floating card enters from `x: 60`, `opacity: 0 → 1`, `0.6s` delay after main content.

---

#### Section B — The Lookbook: "The Archive of Brides"

The bridal gallery. This is the emotional heart of the page.

- **Layout:** Asymmetric masonry grid. Left column: one tall `3:4` image. Center: two stacked `1:1` images. Right: one tall `3:4` image + one short `16:9` image. **Not uniform. Not a grid. A curated wall.**
- **Image source:** Unsplash, keywords: `"bridal makeup editorial"`, `"bridal hair updo"`, `"mehndi bride portrait"`, `"south asian bride"`. Minimum 6 images.
- **Hover state:** Each image darkens slightly (`brightness(0.85)`), a gold caption fades in from the bottom of the image in `DM Mono` — e.g., `"/ BRIDAL UPDO + MAKEUP"`, `"/ HAIR DRAPING + JEWELLERY STYLING"`.
- **Lightbox:** On click, image expands to full-screen overlay. Dark background, centered image, `×` close button (top-right, gold). Previous/next arrows in `DM Mono` — `"← PREV"` `"NEXT →"`.
- **Section label:** `"— 01 / THE LOOKBOOK"`
- **Heading above grid:** `"Every Bride, Her Own Vision"` in `Italiana` italic, `4vw`.
- **Animation:** Grid images stagger in — `opacity: 0 → 1`, `scale: 0.97 → 1`, `0.12s` stagger, ScrollTrigger.

---

#### Section C — The Packages: "The Offerings"

Three bridal packages rendered as premium cards — not a pricing table, not a spreadsheet. Each package is a **named ritual**.

- **Package Names & Structure:**

  | | **The Essentials** | **The Signature** | **The Sanctum** |
  |---|---|---|---|
  | *For* | Civil / intimate weddings | Full ceremony + reception | Full multi-day bridal suite |
  | *Includes* | Bridal makeup, hair set, trial session | Above + saree/lehenga draping, family makeup (1 person) | Above + mehendi-day look, pre-bridal facial, full party |
  | *Duration* | Half-day | Full day | 2-day suite |
  | *CTA* | `"Enquire"` | `"Enquire"` | `"Reserve"` |

- **Card Design:** Each card `rounded-[2.5rem]`, dark surface, `1px` gold border. The **Signature** card (middle): slightly larger scale (`scale(1.02)`), blush `#C4849A` top border (`3px`), a `"Most Chosen"` monospace badge top-right in a gold pill.
- **Pricing:** If not displaying publicly — replace price with `"Price on Consultation"` in `DM Mono` italic, `0.6` opacity.
- **Below cards:** A monospace note — `"All packages include a pre-bridal consultation. Trials recommended 4–6 weeks before the wedding date."` at `0.5` opacity.
- **Section label:** `"— 02 / THE PACKAGES"`
- **Heading:** `"Choose Your Ritual"` in `Cormorant Garamond`, `3rem`.
- **Animation:** Cards enter `y: 40 → 0`, `opacity: 0 → 1`, `0.15s` stagger.

---

#### Section D — Bride Testimonials: "The Vows of Trust"

- **Background:** Very subtle blush tint — `rgba(196, 132, 154, 0.04)` over the standard dark surface. Almost imperceptible, but felt.
- **Layout:** Two large featured testimonial cards side-by-side. Below them: an infinite horizontal ticker of shorter bride quotes (same marquee mechanism as homepage Social Proof ticker).
- **Featured Cards:** Each has — reviewer name in heading font, wedding month/year in `DM Mono` gold, 5 blush-coloured stars (SVG, `#C4849A`), full review text in body italic, a soft avatar circle (initials). Use real reviews from the salon's Google listing where applicable. Generate 1 additional placeholder bridal review.
- **Ticker row:** Short excerpts, separated by `"✦"` in gold. Slow infinite scroll.
- **Section label:** `"— 03 / THE TESTIMONIALS"`
- **Heading:** `"From the Brides Themselves"` in `Italiana` italic, `3.5vw`.

---

#### Section E — The Bridal Enquiry: "The First Conversation"

A dedicated enquiry section — warmer than the generic Book Now page.

- **Copy intro:** `"Every great wedding day begins with one conversation."` in `Italiana` italic, `2.5rem`.
- **Two options displayed side by side:**
  - **Left — WhatsApp:** Large WhatsApp button, gold fill, pre-filled bridal message. Below: `"Average response time: under 2 hours"` in `DM Mono`, `0.5` opacity.
  - **Divider:** Vertical `1px` gold rule with `"or"` in `DM Mono` centered on it.
  - **Right — Enquiry Form:** Fields: `Name`, `Phone Number`, `Wedding Date`, `Package Interest` (dropdown: Essentials / Signature / Sanctum / Not Sure), `Message`. Submit sends to email or WhatsApp. All fields: dark background, gold focus border, `rounded-[0.75rem]`, `DM Mono` placeholder text.
- **Below the form:** Address + hours in `DM Mono`, `0.5` opacity. `"Bridal suites available daily. Early morning bookings available on request."`

---

## Page 03 — Blog / Journal
### `/journal` — *"The Journal"*

**Page Goal:** Establish 28 Degree as a **voice of authority** in hair and beauty in Delhi — not just a service provider. The blog builds SEO organically over time and gives visitors a reason to return. At launch: 4 placeholder posts, fully designed, with real structure and generated content.

**Naming:** Do not call it "Blog." Call it **"The Journal"** across the entire site. This is consistent with the atelier identity.

**Page Mood:** The most editorial page on the site. Feels like a luxury magazine's digital presence. Same dark/gold system, but with **more whitespace**, **larger typography**, and a **looser grid** that feels curated, not templated.

---

#### Section A — Page Hero: "The Masthead"

- **Height:** `50dvh` — deliberately shorter. This is a publication, not a campaign.
- **No background image.** Pure Pitch `#0A0A0A` with a very subtle grain texture (the global noise overlay does this). The absence of an image here is intentional — it signals a different kind of page.
- **Content — centered, unlike all other heroes:**
  - Monospace label: `"/ THE JOURNAL"`
  - Large heading: `"Hair. Craft. Culture."` in `Cormorant Garamond`, `6vw`, ivory.
  - Sub-line: `"Perspectives from the chair at 28 Degree Salon, Ramesh Nagar."` in body font, `0.6` opacity.
- **Below heading:** A thin `1px` full-width gold rule. Below the rule: a row of filter pills — `All` · `Hair Colour` · `Bridal` · `Skin & Botox` · `Styling Tips` — in `DM Mono`, pill shape, gold border. Active pill: gold fill.
- **Animation:** Heading splits word-by-word, each word fades up with `0.05s` stagger. Gold rule draws in from left — `width: 0 → 100%`, `0.6s`.

---

#### Section B — The Post Grid: "The Archive"

- **Layout:** Featured post (large, full-width or `2/3` width) at the top. Below it: a `3-column` grid of standard posts.
- **Featured Post Card:**
  - Large image (`aspect-ratio: 16/9`, `rounded-[2rem]`), with a category pill overlay (top-left, `DM Mono`, gold pill).
  - Below image: post title in `Cormorant Garamond`, `2.2rem`. Author (`"28 Degree Team"`), date, and read time in `DM Mono`, `0.5` opacity. A 2-line excerpt in body font. `"Read Article →"` link in gold with `translateY(-1px)` hover lift.
- **Standard Post Cards:**
  - Image (`aspect-ratio: 4/3`, `rounded-[1.5rem]`). Category pill. Title in `Cormorant Garamond`, `1.4rem`. Date + read time. 1-line excerpt. `"Read →"` link.
  - Card surface: `#1A1A1A`. Hover: card lifts `translateY(-4px)`, shadow deepens.

---

#### Section C — 4 Placeholder Posts (generate full content for each)

**Post 01 — Featured**
- **Title:** `"Why Hair Colour Develops at 28 Degrees: The Science Behind the Name"`
- **Category:** `Hair Colour`
- **Excerpt:** The temperature at which oxidation chemistry becomes art — and why most salons get it wrong.
- **Content brief:** Explain the colour development chemistry in accessible language, the 28-degree precision principle, what it means for the client's result, and how 28 Degree Salon applies this. ~400 words. End with a WhatsApp CTA.
- **Unsplash image keywords:** `"hair colour salon dark professional"`
- **Read time:** `4 min read`

**Post 02**
- **Title:** `"The Bridal Hair Consultation: What to Ask, What to Bring, What to Expect"`
- **Category:** `Bridal`
- **Excerpt:** Your trial appointment is the most important hour before your wedding. Here's how to use it.
- **Content brief:** What to communicate to your stylist, how to bring reference images, what the stylist assesses, timeline advice (4–6 weeks before), what a trial includes at 28 Degree. ~350 words. End with bridal enquiry CTA.
- **Unsplash image keywords:** `"bride getting ready salon editorial"`
- **Read time:** `3 min read`

**Post 03**
- **Title:** `"Botox vs. Hair Botox: Two Treatments, One Name, Very Different Things"`
- **Category:** `Skin & Botox`
- **Excerpt:** Clients ask us every week. Here's the clear, honest explanation — and which one you actually need.
- **Content brief:** Clarify the difference between cosmetic Botox (anti-wrinkle injections) and Hair Botox (deep conditioning treatment). When each is appropriate. What 28 Degree offers. Demystify the terminology without being clinical. ~300 words.
- **Unsplash image keywords:** `"skincare luxury editorial dark"`
- **Read time:** `3 min read`

**Post 04**
- **Title:** `"5 Signs Your Hair Is Over-Processed (And What To Do Next)"`
- **Category:** `Styling Tips`
- **Excerpt:** Breakage, dullness, elasticity loss — the signals most people ignore until it's too late.
- **Content brief:** 5 clear, specific signs of over-processed hair. For each: what causes it, how to identify it, and the treatment path. Tone: expert but accessible. Reference the salon's treatment services where natural. ~400 words. End with a booking CTA.
- **Unsplash image keywords:** `"hair texture close-up professional studio"`
- **Read time:** `4 min read`

---

#### Section D — Individual Blog Post Template: `/journal/[slug]`

Every post uses the same single-post template:

- **Hero:** `40dvh`. Post's Unsplash image, full-bleed, same gradient overlay. Breadcrumb top-left: `Home / Journal / [Post Title]`. Category pill in gold. Title in `Cormorant Garamond`, `4vw`. Author + date + read time in `DM Mono`.
- **Content Area:** Max-width `720px`, centered. Body text in body font, `1.1rem`, `1.8` line-height. Section headings in `Cormorant Garamond`, `1.8rem`. Pull quotes in `Italiana` italic, `1.6rem`, gold, with gold rules above and below.
- **Right Sidebar (desktop only):** Sticky. Contains: `"Also in The Journal"` in `DM Mono` + 2 related post cards (image + title only). Below: a small WhatsApp CTA card — `"Questions? Ask us directly."` with a WhatsApp button.
- **End of Article:** A full-width CTA section — `"Ready to experience it for yourself?"` in `Italiana` italic + WhatsApp Book button.
- **Below CTA:** `"More from The Journal"` — a 3-column grid of other posts.

---

## Navigation Map — Full Site Architecture

```
/                   → Homepage (existing)
/about              → About Us / Our Story
/bridal             → Bridal Package Page
/journal            → Blog Index
/journal/[slug]     → Individual Post
```

**Navbar link order:** `Services` (anchor to homepage #services) · `Bridal` → `/bridal` · `About` → `/about` · `Journal` → `/journal` · `Book Now` (anchor to homepage #book or WhatsApp)

---

## Technical Implementation Notes

### Routing
- Use **React Router v6** (`createBrowserRouter` or `<BrowserRouter>`).
- Wrap all routes in the `<TransitionLayout>` component that manages the GSAP page curtain.
- Each route is a lazy-loaded component (`React.lazy` + `Suspense`) to keep initial bundle small.

### Shared Components (build once, use everywhere)
- `<Navbar />` — receives `activePage` prop for active link highlighting.
- `<Footer />` — no props needed, fully static.
- `<Breadcrumb items={[{label, href}]} />` — receives array of crumb items.
- `<PageCurtain />` — fixed overlay, controlled by GSAP, mounted at root level.
- `<FloatingWhatsApp />` — fixed position, mounted at root level, present on all pages.
- `<SectionLabel text />` — the monospace `"— 01 / LABEL"` micro-label used above every section heading.

### Blog Post Data
- Store all 4 posts as a **static JSON array** in `/src/data/journal.js`. Each post object: `{ slug, title, category, excerpt, content, image, date, readTime }`.
- The Journal index page maps over this array. The single post page filters by `slug` from `useParams()`.
- Content field: store as a structured array of blocks (`{ type: 'paragraph' | 'heading' | 'quote', text }`). The post template renders each block type with its correct component.

### Performance
- All page images: `loading="lazy"` except the page hero (always `loading="eager"`).
- Fonts are already loaded from the homepage `index.html` — no additional font loads needed for new pages.
- GSAP ScrollTrigger: call `ScrollTrigger.refresh()` after each page transition completes (curtain fully lifted) to recalculate scroll positions on the new page.

### Bridal Enquiry Form
- On submit: construct a WhatsApp deep-link with all form fields encoded into the message body, open in new tab. No backend required for Phase 1.
- Format: `wa.me/919310503412?text=Bridal+Enquiry%0AName:+[name]%0ADate:+[date]%0APackage:+[package]%0AMessage:+[message]`

---

## Tone & Copy Rules — Applied to All New Pages

These rules ensure copywriting stays true to the brand voice established in the main prompt.

- **Never say:** "affordable", "best prices", "we care", "passionate team", "one-stop shop", "trusted by thousands."
- **Always say things once.** Repetition is the enemy of luxury.
- **Specificity over superlatives.** `"7 hours on one client's hair"` is more powerful than `"we go above and beyond."`
- **The salon is the authority.** Copy never begs, never convinces, never over-explains. It invites.
- **Delhi is identity, not just location.** Ramesh Nagar, Mansarovar Garden, Kirti Nagar — these are not footnotes, they are the origin story.
- **The team are named individuals, not "our staff."** Mr. Saqib. Karan. Names with craft behind them.

---

## Execution Directive

> *"You are not adding pages to a website. You are adding rooms to an atelier. Each room has its own purpose, its own temperature, its own light — but the same architecture, the same materials, the same gravitational pull. A bride who walks into the Bridal Sanctum should feel like she has been led somewhere private and intentional. A reader who opens The Journal should feel like they've been handed a beautifully printed magazine. Every page is a destination, not a waypoint. Build accordingly."*

---

*Expansion Prompt for 28 Degree Unisex Salon — Multi-Page Architecture. Version 1.0, March 2026.*
*Companion to: 28-Degree-Salon-Website-Builder-Prompt.md*
