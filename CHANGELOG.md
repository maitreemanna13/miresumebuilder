# Changelog

## Unreleased — `feature/rose-editorial-redesign`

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
