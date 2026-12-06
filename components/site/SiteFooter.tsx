import Link from "next/link";
import { BRAND_LINE, ECOSYSTEM_LINKS, SITE_NAME } from "@/lib/site";
import { RESUME_EXAMPLES } from "@/lib/content/resumeExamples";
import { Wordmark } from "@/components/brand/Wordmark";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { href: "/resume-builder", label: "Resume builder" },
      { href: "/upload", label: "Import a resume" },
      { href: "/ats-resume-checker", label: "ATS resume checker" },
      { href: "/resume-keyword-checker", label: "Keyword checker" },
      { href: "/resume-templates", label: "Templates" },
      { href: "/pricing", label: "Pricing" },
    ],
  },
  {
    title: "Resume help",
    links: [
      { href: "/resume-for-freshers", label: "Resume for freshers" },
      { href: "/professional-resume-builder", label: "Professional resumes" },
      { href: "/executive-resume-builder", label: "Executive resumes" },
      { href: "/career-guides", label: "Career guides" },
    ],
  },
  {
    title: "Resume examples",
    links: [
      ...RESUME_EXAMPLES.slice(0, 5).map((e) => ({
        href: `/resume-examples/${e.slug}`,
        label: e.shortTitle,
      })),
      { href: "/resume-examples", label: "All examples" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/contact", label: "Contact us" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms of service" },
      { href: "/refund-policy", label: "Refund policy" },
      { href: "/refund-policy#cancellation", label: "Cancellation policy" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-surface-2">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-[1.4fr_repeat(5,1fr)] lg:px-8">
        <div className="max-w-xs">
          <Wordmark />
          <p className="mt-2 font-serif text-lg italic text-ink">{BRAND_LINE}</p>
          <p className="mt-4 text-sm leading-6 text-muted">
            Your resume is saved in your own browser. It leaves your device only when you download,
            import or ask the AI for help. <Link href="/privacy" className="font-medium text-accent-ink underline-offset-4 hover:underline">How we handle data</Link>
          </p>
        </div>
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <p className="font-display text-sm font-semibold text-ink">{col.title}</p>
            <ul className="mt-4 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-muted transition-colors hover:text-accent-ink">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
          <p className="flex flex-wrap gap-x-4 gap-y-1">
            <span>More from the maker:</span>
            {ECOSYSTEM_LINKS.filter((l) => l.inFooter).map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener" title={l.description} className="hover:text-accent-ink">
                {l.label}
              </a>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
