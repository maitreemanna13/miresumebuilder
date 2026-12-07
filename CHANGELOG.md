# Changelog

## Unreleased — `fix/indexing-audit`

### Search Console indexing audit
- **Sitemap dates are real.** Pages carry the date their content last changed (examples use
  their publication date, guides their `updated` date) instead of the build time, which told
  Google every page changed on every deploy.
- **No site-wide robots tag.** Pages are indexable by default, so the root layout's
  `index, follow` was redundant. On 404 pages it also sat beside Next's `noindex` and
  contradicted it. Private pages keep their own `noindex`.

## `feature/examples-showcase`

### Resume examples as a headline feature
- **Homepage:** the hero gains a third entry point, "Start with a Resume Example" (Create and
  Import are unchanged). A new section below the hero ("Your profession. Your experience. Your
  resume, made easy.") shows live counts of examples and industries, 13 profession links that
  lead with non-IT jobs, "Find a Resume for My Profession" and "Explore All Resume Examples",
  and four real preview cards with Preview and Use. How it works is rewritten as "No blank
  pages. No complicated AI prompts.": find your profession, make it your own, review and
  download. The highlight that read "AI writing assistance" now shows the example count. The
  old examples strip lower on the page is removed.
- **Editor:** an empty editor offers "Not sure what to write?" with profession links. It is
  dismissible, the dismissal is remembered in this browser, and it never shows once the resume
  has content. Summary, experience, skills, education, certifications and awards each get a
  collapsible "What to write here" tip.
- **Templates page and career guides:** a short "Not sure what to write?" box links to
  examples.
- **Examples library:** a "You don't need to be a resume-writing expert" message. `?find=1`
  puts the cursor in the search box and `?q=` pre-fills it. The search hint names non-IT jobs.
- **New guide:** "How to Write a Resume Without AI", with a simple format for every profession.
  It is linked from the trades, retail and admin examples.
- **SEO:** search titles for the civil, mechanical and electrical engineer, teacher,
  accountant, nurse and fresher examples target "format" and "sample" searches. URLs and
  headings are unchanged. The site description now leads with examples, and AI is described
  as optional.
- **Analytics:** new `home_example_click` (chip or preview card) and `example_prompt` (profession or
  browse click, or dismissal, and where it happened) events. No personal data is sent.
- **Speed:** the Use button now loads the editor store only when it is clicked, so the homepage
  doesn't carry it.

## `feature/profession-examples`

### Profession-based resume examples, phase 1
- **17 new examples (45 in total):** civil engineer, civil engineer fresher, mechanical engineer,
  mechanical engineer fresher, electrical engineer, construction project manager, quantity
  surveyor, quality engineer, production supervisor, pharmacist, bank relationship manager,
  office administrator, store manager, logistics coordinator, legal associate, graphic designer
  and electrician. All 28 existing examples and their URLs are unchanged.
- **Experience levels and industries:** every example has a level (fresher, experienced,
  senior, manager). Industries were split out (core engineering, construction, manufacturing,
  healthcare, education, HR, sales and marketing, admin, retail, logistics, legal, creative,
  customer service, skilled trades). New examples carry training, awards, career-stage advice
  and FAQs.
- **Use this example:** opens the example as an editable draft in its recommended template,
  with the sample person's fictional contact details. It is free and makes no AI call. If the
  browser already holds a resume, a dialog asks before replacing it, and Undo brings it back.
  Fresher drafts put Education and Projects before Experience.
- **Guided personalisation in the editor:** a panel says the content is fictional and tracks
  six steps (contact, summary, skills, employment, education and certifications, review), with
  a count of sample fields left. Fields still holding sample text are outlined in amber.
- **Check before download:** the first download of an example-based resume lists any sample
  fields left and asks the user to confirm the resume is accurate. The cover letter download
  warns if the letterhead still holds the sample person's contact details.
- **Examples library redesign:** search, an industry filter, level filters, groups (popular,
  freshers, recently added, career change and restart, then each industry), and cards with a
  real preview image plus Preview and Use buttons.
- **Example pages:** a level label, Preview and Use buttons, sections for career-stage advice
  and FAQs (with FAQPage structured data), and the example's training and awards.
- **Homepage:** a "Start with a resume written for your profession" section with nine popular
  professions and a "Browse All Resume Examples" button. It replaces the list of example links.
  The hero is unchanged.
- **Analytics (no personal data):** example views, previews, Use clicks, drafts created, search
  words (letters only, with the result count), filters, accuracy confirmations and downloads
  from example drafts.
- **Preview images:** `npm run examples:render` draws each example with its template into
  `public/examples/`. `npm run check:templates` now also checks examples: unique slugs, valid
  related links and templates, and that every preview image exists.
- **Fix — ₹ sign in PDFs:** templates using Times, Helvetica or Crimson Text printed a broken
  glyph instead of ₹, in downloads and in the live preview. Lato now fills in missing glyphs.
  This also applies to the cover letter designs.

## Unreleased — `feature/jd-char-counter`

- **Character counter on every job description box:** Tailor to a job posting, the keyword
  checker and the cover letter. It shows "6,200 / 8,000 characters", turns amber near the limit,
  and warns when the limit is reached (anything past 8,000 characters is cut off).
- A job description handed from the keyword checker to Tailor that is over the limit now shows
  "Too long: remove N characters" and disables the Tailor button, instead of failing only after
  you submit.
- Shared component: `components/ui/CharCount.tsx`. It's announced to screen readers through
  `aria-describedby`.

## Unreleased — `chore/footer-portfolio`

- The footer no longer links to the maker's portfolio. The About page still mentions it, and
  MiTechShots stays in the footer.

## Unreleased — `feature/cover-letters`

### Cover letter builder (Phase 5)
Phase 5 was narrowed to cover letters. The ATS checker and job matching already existed, and the
customer dashboard, multiple resumes and job-specific versions were left out at the owner's
request.

- **New editor at `/cover-letter`.** Fill in the job, recipient and the letter itself, with a
  live preview, Undo/Redo, and saving in the browser (key `cover-letter:v1`; the resume's own
  saved data is untouched). It works on mobile with Edit and Preview tabs.
- **Shared with the resume.** The sender's name and contact details are the resume's, and editing
  them on either page updates both. An invalid email or link in the resume is left off the letter
  instead of blocking the download.
- **Four designs: Classic, Modern, Elegant and Minimal.**
  - By default the design matches the resume template's style (traditional → Classic,
    creative → Elegant, otherwise Modern), and the colour matches the resume's.
  - "Match my resume again" undoes any manual choice.
  - The Modern band switches to dark text on light accent colours.
- **Downloads:** PDF, drawn from the same react-pdf document as the preview, and an editable Word
  file. Both go through `/api/export/cover-letter`, with the same rules as resume downloads:
  sign-in required and each download counted.
- **AI assistance** (`/api/cover-letter`, 1 credit each, refunded on failure):
  - Write or rewrite the whole letter from the resume, the job title and an optional job
    description.
  - Improve one paragraph: Shorter, More confident, More formal, Warmer, or a custom instruction.
  - The prompt allows only facts from the resume and treats the job description as untrusted
    reference text. Tested with a job description containing a planted instruction: it was
    ignored.
  - Every AI change can be undone.
- **Links:** "Cover Letter" in the site header (prefetched only on hover, focus or touch, like the
  resume editor, so other pages don't load the PDF engine), and a "Cover letter" button in the
  resume editor's toolbar.
- The pricing FAQ now lists the cover letter AI costs.

### Fix
- **The resume AI assistant no longer sends the profile photo to the model.** A photo can be up to
  400 KB of base64 that the model can't use, costing tens of thousands of tokens per request.

## Unreleased — `feature/hero-stardust`

### Homepage hero: Signature Rose Stardust background
- **New animated background** behind the homepage hero (`components/landing/SignatureStardustBackground.tsx`,
  styles under "Signature Rose Stardust" in `app/globals.css`). The hero's content and layout
  are unchanged. It has three layers:
  - 72 small luminous particles (1.5–5 px) in rose gold, dusty rose and champagne. They drift
    upward or diagonally and fade in and out on 6–14 second cycles. Phones show 36.
    - The particles move in 8 scattered clusters, one animated layer each, not as 72 separate
      animations.
    - Chrome updates every running animation on the main thread whenever it renders a frame
      there. With 72 separate animations, the hero cost about 100 ms of main-thread time per
      second on desktop; clusters bring that down to the same as paused.
  - Four soft pools of light that breathe and drift on 13–20 second cycles. The strongest sits
    behind the editor preview.
  - Seven golden four-point sparkles that twinkle briefly on 5–10 second cycles. Phones show 4.
- **Themes:**
  - Light: a pink base with rose-gold particles, champagne light behind the preview and golden
    sparkles.
  - Dark: the existing deep plum with glowing pink particles, rose and purple light, and soft gold
    sparkles.
- **Readability:** in light mode the light under the copy is pearl, lighter than the base,
  because the muted text has little contrast to spare. Phones use a warm pearl for every pool
  of light. Measured over a full cycle, hero text stays at 4.5:1 or above in all four modes.
- **Accessibility:**
  - The layer is decorative: hidden from screen readers, with no pointer events.
  - A discreet pause/resume button sits in the hero's bottom-right corner.
  - With reduced motion on, a still composition is shown and the button is hidden.
- **Performance:**
  - Pure CSS, animating only transform and opacity, and run by the compositor.
  - No JavaScript runs per frame, and nothing new is downloaded apart from about 2.5 KB of
    gzipped HTML.
  - It pauses when the hero is scrolled off screen. Layout shift stays at 0, and there's no
    horizontal overflow.
  - Particle styles use animation longhands: the CSS minifier rewrites a nameless
    `animation:` shorthand to `animation: none`, which silently made each particle play once.

## Unreleased — `feature/signature-collection`

### Homepage: the Signature Collection
- **New homepage template section.** It replaces the category buttons and four-card grid with
  editorial copy beside a carousel of three curated collections:
  - **The Signature Edit:** Executive in Dusty Rose, Navy Banner Sidebar, Centered Serif in Taupe.
  - **The Executive Edit:** Bordered Frame in Black, Framed Card, Underline Sidebar.
  - **The Contemporary Edit:** Ribbon in Lavender, Underline Accent in Black, Blush Sidebar.
  All 41 templates were reviewed. Templates with a photo slot are left out, because without
  a photo they show a placeholder face. The full catalogue stays on `/resume-templates`.
- **Real previews.** Each preview is the actual template, drawn with a fictional person from
  the resume examples plus extra fictional languages, awards and certifications
  (`lib/content/showcaseResumes.ts`), so the page looks full.
  - `npm run showcase:render` draws the images, rasterising the same react-pdf output a
    download produces, and saves WebP files to `public/showcase/` at 560 and 1120 px (about
    30 and 90 KB).
  - To change the featured templates, edit `lib/content/signatureCollection.ts` and re-run
    the command. The carousel component doesn't need touching.
- **Carousel:** layered papers on a blush stage, white in both themes. It has previous and next
  arrows, dots, the collection name, swipe, and the left and right arrow keys.
  - It rotates every 8 seconds, pausing on hover or focus and stopping after any interaction.
  - There's a pause button, and nothing animates or rotates when reduced motion is on.
  - A collection's images load only when it's about to be shown, and the section loads
    nothing until it's near the screen. Homepage layout shift stays at 0.
- **Preview dialog:** opens from any paper and shows a large preview, the template's layout,
  professions and level, and an honest ATS note: a badge for single-column designs, an
  explanation for two-column ones.
  - Visitors can pick a colour: the same resume is redrawn live, and the PDF engine loads only then.
  - "Use this template" opens the editor with that template and colour selected, after the
    saved resume has loaded, so nothing saved is overwritten.
- **`npm run check:templates`** checks that `templates/names.ts` still matches the registry
  (ids, names, order, fixed-colour templates) and that every template has a catalog entry. It
  also checks the collection: three templates each, no photo slots or repeats, palette
  colours, known examples and every image present.
- `@napi-rs/canvas` (free, already installed through `pdf-parse`) is now a declared dev
  dependency at the same version, for the render command.

## Unreleased — `feature/perf-analytics`

### Phase 4 (part 4): performance and analytics
Lab figures: mobile emulation, 4× CPU slowdown, slow-4G network, local production build.

- **The PDF engine no longer loads on pages that don't draw a resume.** The ATS checker
  imported the template registry (all 41 templates plus react-pdf, about 1.5 MB of
  JavaScript) only to look up a template's display name. Links to the editor also made Next
  prefetch the editor's code as soon as they came into view. Fixes:
  - Template names and the template list now come from `templates/names.ts`, which has no
    PDF code. The gallery's thumbnails load the registry only when they're about to render.
  - Links to `/build` use the new `IntentLink`, which prefetches on hover, focus or touch
    instead of whenever the link is visible.
  - Results: the ATS and keyword checkers dropped from about 806 KB to 260 KB of JS, and
    the example page from about 764 KB to 278 KB (TBT about 600 ms → 150 ms).
- **Homepage previews load later.** They're still real PDF renders, but the PDF code is now
  fetched only when a preview is within a screen of view and the browser is idle, not during
  hydration. The homepage also used to load two identical copies of react-pdf; it now loads one.
- **Layout shift fixed** on `/resume-templates` (CLS 0.41 → 0) and `/ats-resume-checker`
  (0.21 → 0.002). Both showed a one-line "Loading…" until the browser read the URL and the
  saved resume, then pushed the rest of the page down. Now:
  - The server renders the real layout: the gallery grid with names and filters, and the
    checker's tabs with its "add your resume" box.
  - Only the thumbnails wait for the saved resume.
  - Search engines now also see the template list in the HTML.
  - Preview placeholders use Letter proportions, which the previews render at.
- **Analytics** (GoatCounter, unchanged otherwise):
  - Clicks on the guide pages' main button are counted (`cta_click`, `guide_<slug>`).
  - A failed upload now reports only the HTTP status, never an error message.
  - Every event was audited; none carries resume content, file names or personal details.

## Merged in #6 — `feature/seo-content`

### Phase 4 (part 3): career guides
- **10 career guides** at `/career-guides`: ATS-friendly resumes, tailoring to a job
  description, mistakes to avoid, one page vs two, professional summaries, quantifying
  achievements, explaining a career gap, experienced professionals, fresher preparation and
  senior managers.
- **Each guide page** has key takeaways, sections with examples and tips, a table of contents
  (sticky on desktop), related resume examples, a call to action, related guides, a reading
  time and an updated date, plus Article and BreadcrumbList structured data.
- **Index page** with ItemList structured data.
- **Linked in** from the footer ("Career guides"), from every example page's "More help" (the
  guides that match its category) and from the landing pages' related links. Guides are in the
  sitemap, using each guide's updated date.
- Content lives in `lib/content/guides/`. A check confirms unique titles and descriptions under
  the length limits, no sentences shared with other pages, valid links, and that every guide is
  linked from at least one other guide. Figures in the examples are labelled as illustrative.

### Phase 4 (part 2): resume examples
- **28 resume examples** (10 existing, 18 new): Python, Java and full stack developers, DevOps
  engineer, AWS solutions architect, engineering manager, data engineer, senior data engineer,
  data architect, Databricks engineer, data scientist, business analyst, project manager,
  financial analyst, MBA fresher, engineering fresher, career change, and returning after a
  career break. Existing URLs are unchanged.
- **Every example page** now has: a full sample resume with a fictional person (earlier role,
  projects and certifications where they fit), role-specific advice, two or three summary
  examples, weak-versus-strong bullet examples, common mistakes, keywords, recommended
  templates, quick tips, related examples and links to the matching help pages.
- **Examples index** grouped into eight categories, with ItemList structured data.
- Content lives in `lib/content/examples/`. A check confirms unique titles and descriptions,
  no sentences shared between pages, valid related links and templates, and that every
  example loads into the editor and prints in its recommended templates within two pages.
- "Start from this example" now receives a ready-made draft from the server, so the example
  content isn't shipped to the browser as JavaScript.

### Phase 4 (part 1): technical SEO and landing pages
- **Fix: wrong canonical URLs.** The root layout's `canonical: "/"` was inherited by every page
  that didn't set its own, so `/choose-template`, `/upload`, `/build` and `/login` all told
  search engines they were copies of the homepage. Every public page now has its own.
- **Renamed URLs** with permanent (308) redirects, query strings kept:
  `/resume-checker` → `/ats-resume-checker`, `/choose-template` → `/resume-templates`.
- **New landing pages**: `/resume-builder`, `/resume-keyword-checker` (the job-match tool
  plus guidance), `/resume-for-freshers`, `/professional-resume-builder`,
  `/executive-resume-builder`. Copy lives in `lib/content/landingPages.ts` and must stay true
  to the product. `/cover-letter-builder` waits for the cover letter feature (phase 5).
- **Metadata** built by `lib/seo.ts`: title, description, canonical, Open Graph and Twitter
  card (with image) for every page; titles kept to about 60 characters.
- **Not indexed**: the editor, sign-in and admin pages carry `noindex`; robots.txt now only
  blocks `/api/`, so crawlers can see that tag.
- **Structured data**: Organization, WebSite and WebApplication on the homepage;
  BreadcrumbList and FAQPage on content pages. No ratings or reviews are claimed.
- **Breadcrumbs** on landing pages, the ATS checker, the template gallery and examples.
- **Template gallery** heading, intro and a "How to choose a resume template" guide are now
  server-rendered (they were only rendered in the browser before).
- **Share image** redesigned in the Rose Editorial style.
- **Search Console**: set `GOOGLE_SITE_VERIFICATION` to add the verification tag.
- Footer: new "Resume help" column; sitemap lists the new pages.

## Phases 2–3 — `feature/rose-editorial-redesign` (merged)

### Phase 3 (part 2): sections, page size, AI bullet fix
- **Fix: role bullet points.** Bullets written directly under a job (not under one of its
  projects) were stored but never printed, so AI rewrites of them changed nothing visible.
  All 41 templates and the Word export now print them; the Experience form has a
  "Key achievements" field for them; the AI can rewrite both role and project bullets,
  and its suggestions show original and suggested text side by side.
- **Reorder sections** by dragging the handle in the section list (or with the keyboard:
  Space to pick up, arrows to move, Space to drop). The order is the resume's own, so the
  preview and downloads follow it.
- **Hide sections** with the eye button: hidden sections keep their entries but are left
  out of the preview, PDF, Word, ATS check and job match.
- **New sections**: Languages (with proficiency) and one custom section with its own title
  (e.g. Volunteering, Publications), printed by every template and the Word export.
- **Paper size**: A4 or US Letter (toolbar → Page), used by the preview and both downloads.
  US Letter stays the default so existing resumes don't change.
- Bullets typed with their own marker ("• ", "- ", "1.") no longer print a double bullet.
- Saved resumes from earlier versions are upgraded in place (store version 3).
- Typography controls (font, size, spacing) are not included: each of the 41 templates
  has its own fixed type scale, and a global setting would break their layouts.

### Phase 3 (part 1): editor workspace
- **Three-panel layout** (`components/builder/BuilderShell.tsx`): collapsible section list on
  the left, live preview in the centre, AI assistant on the right (≥1280px). Between 768 and
  1279px the assistant opens as a slide-over; on phones, Edit / Preview / AI Assistant tabs.
  One AI panel instance serves every layout, so a running request survives resizing.
- **Toolbar** (`components/builder/EditorToolbar.tsx`): editable resume name, "Saved in this
  browser" status, undo/redo (buttons and Ctrl/Cmd+Z, Ctrl/Cmd+Shift+Z outside text fields),
  template, accent colour, preview mode, AI toggle, upload / sample data, export, theme.
- **Undo for typing**: form edits are recorded in ~1.2s bursts (50 steps), on top of the
  existing AI-edit and import snapshots.
- **Preview**: page count and navigation, zoom (fit, 50–200%), full screen, and an
  "Over 2 pages" indicator.
- **AI assistant**: six quick actions (all carry the no-fabrication rule), Regenerate, and
  guidance to add real results instead of letting the AI guess numbers. "Fix with AI" and
  "Tailor" hand-offs now also work when the panel is already open.
- Forms use container queries so fields stack in narrow panels and on phones.

### Phase 2: Rose Editorial visual system
- **Design tokens** (`app/globals.css`): light and dark palettes, radius, shadow and
  motion tokens in one place. Legacy `zinc`/`indigo` utility classes are remapped onto
  the rose/plum palette, so every existing screen follows both themes without a rewrite.
  Contrast checked to WCAG AA for text pairs (two shades adjusted from the brief:
  dark-mode button hover `#8E4470`, light low-emphasis grey `#8A7682`).
- **Themes**: sun/moon switch (`components/brand/ThemeToggle.tsx`); follows the OS until
  the user picks one; choice stored in `localStorage.theme`; applied by an inline script
  before first paint (no flash). Resume previews are canvas renders and keep their real
  document colours in both themes.
- **Typography**: Playfair Display (hero), Plus Jakarta Sans (headings/nav), Inter (body),
  self-hosted via `next/font`. Lucide icons (`lucide-react`, MIT, free).
- **Brand**: lowercase `miresume.` wordmark; MiResumeBuilder remains the official name in
  metadata and legal pages. Tagline "Build your next chapter."
- **Homepage** redesigned: split hero with a live-rendered editor preview, highlights
  (counts derived from code), four journeys, template gallery with collections, how it
  works, feature demonstrations, pricing, privacy, FAQ, final CTA.
- **Navigation/footer** redesigned; footer adds About, FAQ, Cancellation policy and
  related-product links.
- **Template gallery**: collections (Classic, Modern, Executive, Minimalist, ATS-friendly,
  Fresher, Creative, Technology, Career transition), colour filter, preview dialog with
  "Use this template", `?collection=` and `?preview=` deep links, sample data for
  first-time visitors.
- **New pages**: `/about`, `/faq` (with FAQPage structured data). Added to the sitemap.
- **Editor**: new header with wordmark and theme switch; restyled through tokens.
- Removed the unused hero slideshow and animated background.

No new environment variables. No database changes.
