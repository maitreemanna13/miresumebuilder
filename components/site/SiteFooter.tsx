import Link from "next/link";
import { SITE_NAME } from "@/lib/site";
import { RESUME_EXAMPLES } from "@/lib/content/resumeExamples";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { href: "/build", label: "Resume builder" },
      { href: "/upload", label: "Upload & improve" },
      { href: "/resume-checker", label: "ATS resume checker" },
      { href: "/resume-checker?tab=job", label: "Match to a job" },
      { href: "/choose-template", label: "Templates" },
      { href: "/pricing", label: "Pricing" },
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
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms of service" },
      { href: "/refund-policy", label: "Refund policy" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-100 bg-zinc-50">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-base font-semibold text-zinc-900">{SITE_NAME}</p>
          <p className="mt-2 text-sm leading-6 text-zinc-600">
            Your resume is saved in your own browser, not on our servers. We only process resume
            text when you ask the AI for help.
          </p>
        </div>
        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <p className="text-sm font-semibold text-zinc-900">{col.title}</p>
            <ul className="mt-3 space-y-2">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-zinc-600 hover:text-indigo-700">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="border-t border-zinc-100 py-6 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} {SITE_NAME}.
      </p>
    </footer>
  );
}
