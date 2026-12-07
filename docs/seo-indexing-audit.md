# MiResumeBuilder: Search Console indexing audit (7 December 2026)

How it was checked:
- **Code:** read every source of indexing signals: page metadata, `lib/seo.ts`, the root layout, `robots.ts`, `sitemap.ts`, `proxy.ts` (middleware), and the redirects and headers in `next.config.ts`.
- **Live site:** crawled every sitemap URL plus known variants with a Googlebot user agent, and checked every internal link.
- **Cost:** no paid tools were used.

**Limits:** this shows whether a page *can* be indexed (technical indexability). Whether Google *has* indexed it is only in Search Console (URL Inspection and the Pages report), which this audit could not access.

## What the three Search Console reasons mean here

| Search Console reason | URLs on this site | Verdict |
|---|---|---|
| Alternate page with proper canonical tag | Query-string variants: `?find=1`, `?q=`, `?preview=`, `?collection=`, `?tab=`, `?callbackUrl=`, tracking parameters | Expected. Each declares its clean URL as canonical, and Google indexes that URL instead. |
| Excluded by 'noindex' tag | `/build`, `/cover-letter`, `/login`, `/dashboard` (redirects to `/login`), and missing pages (404) | Intentional: editors, sign-in and admin. No public content page has noindex. |
| Page with redirect | `http://`, `miresumebuilder.com` without `www`, trailing slashes, `/resume-checker`, `/choose-template` | Expected. All are permanent (308) and land on a 200 page. |

## Totals

| | Count |
|---|---|
| Public pages (sitemap) | 74 |
| Technically indexable (200, self-canonical, no noindex, one H1, title and description) | 74 |
| Redirected URLs found | 8 permanent (308) + `/dashboard` (307 to sign-in) |
| Intentionally excluded (noindex) | 4 (`/build`, `/cover-letter`, `/login`, `/dashboard`) |
| Unintentionally excluded | 0 |
| Incorrect canonical tags | 0 (none point to the homepage or a parent page) |
| Incorrect noindex directives | 0 |
| Sitemap inconsistencies | 1, fixed: `lastmod` was the build time for 63 of 74 URLs (all but the 11 guides) |
| Redirect chains | 1, at the host level: `http://miresumebuilder.com` goes to `https://miresumebuilder.com`, then to `https://www.` |
| Broken internal links | 0 of 181 unique internal links (none redirect either) |

## Checked and correct
- **noindex sources:**
  - no `X-Robots-Tag` header anywhere;
  - no `googlebot` meta tag;
  - no environment variable, `vercel.json` or middleware rule adds noindex;
  - `proxy.ts` only gates `/dashboard`.
- **Canonicals:** every public page sets its own, through `pageMetadata` in `lib/seo.ts`. The root layout sets none, so nothing inherits the homepage's. All canonicals are absolute `https://www.` URLs returning 200.
- **Host:** `https`, `www` and no trailing slash, enforced by permanent redirects.
- **robots.txt:**
  - only `/api/` is disallowed;
  - CSS, JS (`/_next/`), images and fonts are crawlable;
  - noindex pages aren't blocked, so Google can read their noindex;
  - the sitemap is declared.
- **Sitemap:** built from the example and guide catalogues, so a newly published example or guide is added automatically. It holds only 200, self-canonical, indexable URLs.
- **Rendering:** every public page is prerendered as static HTML, with its title, description, canonical and H1 in the server response; no sign-in or interaction is needed.

## Fixes (branch `fix/indexing-audit`, not deployed)
1. **Accurate `lastmod`:** `app/sitemap.ts` now uses the date each page's content last changed:
   - examples use their publication date, or the date all example pages were redesigned;
   - guides use their `updated` date;
   - other pages use the dates in the `UPDATED` table.
   Before, every deploy told Google that all 74 pages had changed. **Maintenance:** bump a page's date in `UPDATED` when its content changes significantly.
2. **No contradictory robots tags on 404 pages:** the root layout no longer sets `robots: index, follow`, which is the default anyway. On 404 pages it sat next to Next's `noindex`.

## Not fixable in code
- **Two-hop host redirect:** `http://miresumebuilder.com` takes two hops. Vercel always upgrades to HTTPS first, then applies the `www` redirect. Both hops are permanent and Google follows them, so no action is needed.

## Per-URL results

Every sitemap URL, plus the variants and private pages checked:

| URL | Category | HTTP | Canonical | Robots | In sitemap | Expected | Issue | Fix | Status |
|---|---|---|---|---|---|---|---|---|---|
| / | Homepage | 200 | / | index, follow | Yes | Indexable | None | - | OK |
| /resume-builder | Feature page | 200 | /resume-builder | index, follow | Yes | Indexable | None | - | OK |
| /ats-resume-checker | Feature page | 200 | /ats-resume-checker | index, follow | Yes | Indexable | None | - | OK |
| /resume-keyword-checker | Feature page | 200 | /resume-keyword-checker | index, follow | Yes | Indexable | None | - | OK |
| /resume-templates | Templates | 200 | /resume-templates | index, follow | Yes | Indexable | None | - | OK |
| /resume-for-freshers | Feature page | 200 | /resume-for-freshers | index, follow | Yes | Indexable | None | - | OK |
| /professional-resume-builder | Feature page | 200 | /professional-resume-builder | index, follow | Yes | Indexable | None | - | OK |
| /executive-resume-builder | Feature page | 200 | /executive-resume-builder | index, follow | Yes | Indexable | None | - | OK |
| /upload | Feature page | 200 | /upload | index, follow | Yes | Indexable | None | - | OK |
| /pricing | Info / pricing | 200 | /pricing | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples | Examples library | 200 | /resume-examples | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/software-engineer | Resume example | 200 | /resume-examples/software-engineer | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/data-analyst | Resume example | 200 | /resume-examples/data-analyst | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/fresher | Resume example | 200 | /resume-examples/fresher | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/nurse | Resume example | 200 | /resume-examples/nurse | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/teacher | Resume example | 200 | /resume-examples/teacher | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/sales-executive | Resume example | 200 | /resume-examples/sales-executive | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/digital-marketing | Resume example | 200 | /resume-examples/digital-marketing | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/accountant | Resume example | 200 | /resume-examples/accountant | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/customer-support | Resume example | 200 | /resume-examples/customer-support | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/hr-recruiter | Resume example | 200 | /resume-examples/hr-recruiter | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/python-developer | Resume example | 200 | /resume-examples/python-developer | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/java-developer | Resume example | 200 | /resume-examples/java-developer | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/full-stack-developer | Resume example | 200 | /resume-examples/full-stack-developer | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/devops-engineer | Resume example | 200 | /resume-examples/devops-engineer | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/aws-solutions-architect | Resume example | 200 | /resume-examples/aws-solutions-architect | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/engineering-manager | Resume example | 200 | /resume-examples/engineering-manager | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/data-engineer | Resume example | 200 | /resume-examples/data-engineer | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/senior-data-engineer | Resume example | 200 | /resume-examples/senior-data-engineer | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/data-architect | Resume example | 200 | /resume-examples/data-architect | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/databricks-engineer | Resume example | 200 | /resume-examples/databricks-engineer | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/data-scientist | Resume example | 200 | /resume-examples/data-scientist | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/business-analyst | Resume example | 200 | /resume-examples/business-analyst | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/project-manager | Resume example | 200 | /resume-examples/project-manager | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/financial-analyst | Resume example | 200 | /resume-examples/financial-analyst | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/mba-fresher | Resume example | 200 | /resume-examples/mba-fresher | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/engineering-fresher | Resume example | 200 | /resume-examples/engineering-fresher | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/career-change | Resume example | 200 | /resume-examples/career-change | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/career-gap | Resume example | 200 | /resume-examples/career-gap | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/civil-engineer | Resume example | 200 | /resume-examples/civil-engineer | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/civil-engineer-fresher | Resume example | 200 | /resume-examples/civil-engineer-fresher | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/mechanical-engineer | Resume example | 200 | /resume-examples/mechanical-engineer | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/mechanical-engineer-fresher | Resume example | 200 | /resume-examples/mechanical-engineer-fresher | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/electrical-engineer | Resume example | 200 | /resume-examples/electrical-engineer | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/construction-project-manager | Resume example | 200 | /resume-examples/construction-project-manager | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/quantity-surveyor | Resume example | 200 | /resume-examples/quantity-surveyor | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/quality-engineer | Resume example | 200 | /resume-examples/quality-engineer | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/production-supervisor | Resume example | 200 | /resume-examples/production-supervisor | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/pharmacist | Resume example | 200 | /resume-examples/pharmacist | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/bank-relationship-manager | Resume example | 200 | /resume-examples/bank-relationship-manager | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/office-administrator | Resume example | 200 | /resume-examples/office-administrator | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/store-manager | Resume example | 200 | /resume-examples/store-manager | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/logistics-coordinator | Resume example | 200 | /resume-examples/logistics-coordinator | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/legal-associate | Resume example | 200 | /resume-examples/legal-associate | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/graphic-designer | Resume example | 200 | /resume-examples/graphic-designer | index, follow | Yes | Indexable | None | - | OK |
| /resume-examples/electrician | Resume example | 200 | /resume-examples/electrician | index, follow | Yes | Indexable | None | - | OK |
| /career-guides | Guide | 200 | /career-guides | index, follow | Yes | Indexable | None | - | OK |
| /career-guides/ats-friendly-resume | Guide | 200 | /career-guides/ats-friendly-resume | index, follow | Yes | Indexable | None | - | OK |
| /career-guides/tailor-resume-to-job-description | Guide | 200 | /career-guides/tailor-resume-to-job-description | index, follow | Yes | Indexable | None | - | OK |
| /career-guides/resume-mistakes-to-avoid | Guide | 200 | /career-guides/resume-mistakes-to-avoid | index, follow | Yes | Indexable | None | - | OK |
| /career-guides/one-page-vs-two-page-resume | Guide | 200 | /career-guides/one-page-vs-two-page-resume | index, follow | Yes | Indexable | None | - | OK |
| /career-guides/write-professional-summary | Guide | 200 | /career-guides/write-professional-summary | index, follow | Yes | Indexable | None | - | OK |
| /career-guides/quantify-resume-achievements | Guide | 200 | /career-guides/quantify-resume-achievements | index, follow | Yes | Indexable | None | - | OK |
| /career-guides/explain-career-gap | Guide | 200 | /career-guides/explain-career-gap | index, follow | Yes | Indexable | None | - | OK |
| /career-guides/resume-for-experienced-professionals | Guide | 200 | /career-guides/resume-for-experienced-professionals | index, follow | Yes | Indexable | None | - | OK |
| /career-guides/fresher-resume-preparation | Guide | 200 | /career-guides/fresher-resume-preparation | index, follow | Yes | Indexable | None | - | OK |
| /career-guides/senior-manager-resume | Guide | 200 | /career-guides/senior-manager-resume | index, follow | Yes | Indexable | None | - | OK |
| /career-guides/write-resume-without-ai | Guide | 200 | /career-guides/write-resume-without-ai | index, follow | Yes | Indexable | None | - | OK |
| /faq | Info / pricing | 200 | /faq | index, follow | Yes | Indexable | None | - | OK |
| /about | Info / pricing | 200 | /about | index, follow | Yes | Indexable | None | - | OK |
| /contact | Info / pricing | 200 | /contact | index, follow | Yes | Indexable | None | - | OK |
| /privacy | Legal | 200 | /privacy | index, follow | Yes | Indexable | None | - | OK |
| /terms | Legal | 200 | /terms | index, follow | Yes | Indexable | None | - | OK |
| /refund-policy | Legal | 200 | /refund-policy | index, follow | Yes | Indexable | None | - | OK |
| /build | Feature page | 200 | /build | noindex, follow | No | Excluded (intentional) | Resume editor: private working page | Keep noindex, follow | No change |
| /login | Feature page | 200 | /login | noindex, follow | No | Excluded (intentional) | Sign-in page | Keep noindex | No change |
| /cover-letter | Feature page | 200 | /cover-letter | noindex, follow | No | Excluded (intentional) | Cover letter editor: private working page | Keep noindex | No change |
| /dashboard | Feature page | 307>200 | /login | noindex, follow | No | Excluded (intentional) | Admin; redirects to sign-in without a session | Keep (307 + noindex) | No change |
| /resume-checker | Feature page | 308>200 | /ats-resume-checker | index, follow | No | Redirect (intentional) | Old URL, permanent 308 | Keep redirect | No change |
| /choose-template | Feature page | 308>200 | /resume-templates | index, follow | No | Redirect (intentional) | Old URL, permanent 308 | Keep redirect | No change |
| /resume-templates/ | Templates | 308>200 | /resume-templates | index, follow | No | Redirect (intentional) | Variant redirects to /resume-templates | Keep | No change |
| /resume-examples/ | Resume example | 308>200 | /resume-examples | index, follow | No | Redirect (intentional) | Variant redirects to /resume-examples | Keep | No change |
| /resume-examples?find=1 | Feature page | 200 | /resume-examples | index, follow | No | Alternate (intentional) | Variant of /resume-examples | Canonical is correct | No change |
| /resume-examples/civil-engineer?ref=x | Resume example | 200 | /resume-examples/civil-engineer | index, follow | No | Alternate (intentional) | Variant of /resume-examples/civil-engineer | Canonical is correct | No change |
| /blog | Feature page | 404 | - | noindex|index, follow | No | Not found | Missing page returns 404 + noindex | - | OK |
| /sample-resumes | Feature page | 404 | - | noindex|index, follow | No | Not found | Missing page returns 404 + noindex | - | OK |
| /nonexistent-page | Feature page | 404 | - | noindex|index, follow | No | Not found | Missing page returns 404 + noindex | - | OK |
| https://miresumebuilder.com/ | Feature page | 308>200 | / | index, follow | No | Redirect (intentional) | Variant redirects to / | Keep | No change |
| http://www.miresumebuilder.com/ | Feature page | 308>200 | / | index, follow | No | Redirect (intentional) | Variant redirects to / | Keep | No change |
| http://miresumebuilder.com/resume-examples | Feature page | 308>308>200 | /resume-examples | index, follow | No | Redirect (intentional) | Variant redirects to /resume-examples | Keep | No change |
| https://miresumebuilder.com/resume-examples/nurse | Feature page | 308>200 | /resume-examples/nurse | index, follow | No | Redirect (intentional) | Variant redirects to /resume-examples/nurse | Keep | No change |
| /api/resume-examples/nurse | API | 200 | - | (none: indexable) | No | - | - | - | - |
| /opengraph-image | Feature page | 200 | - | (none: indexable) | No | - | - | - | - |
