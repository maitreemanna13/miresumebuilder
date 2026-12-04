import type { CollectionId } from "@/templates/catalog";

// Copy for the SEO landing pages. Every claim here must stay true to the
// product — update this file whenever features, pricing or storage change.
// Each page targets a different reader and says something the others don't;
// shared facts (privacy, AI rules) are kept short to avoid duplicate text.

export interface LandingSection {
  heading: string;
  paragraphs?: string[];
  points?: { title: string; text: string }[];
  steps?: { title: string; text: string }[];
  checklist?: string[];
}

export interface LandingPageContent {
  path: string;
  breadcrumb: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  sections: LandingSection[];
  templates?: { heading: string; intro: string; ids: string[]; collection: CollectionId };
  examples?: string[];
  faqs: { q: string; a: string }[];
  related: { href: string; label: string }[];
}

export const RESUME_BUILDER: LandingPageContent = {
  path: "/resume-builder",
  breadcrumb: "Resume builder",
  metaTitle: "Online Resume Builder — Free, With AI Help",
  metaDescription:
    "Build a professional resume online: pick a template, fill in guided sections and watch a live preview. Explainable ATS check, job keyword match and AI wording help you approve.",
  eyebrow: "Resume builder",
  h1: "An online resume builder that keeps you in control",
  lead: "Fill in guided sections, see the finished page update as you type, and get help with wording only when you ask for it. Your resume is saved in your own browser, not on our servers.",
  primaryCta: { label: "Start building", href: "/resume-templates" },
  secondaryCta: { label: "Upload an existing resume", href: "/upload" },
  sections: [
    {
      heading: "How it works",
      steps: [
        {
          title: "Choose a template",
          text: "Start from a classic, modern, executive or single-column ATS-friendly design. You can switch at any time without retyping anything.",
        },
        {
          title: "Fill in guided sections",
          text: "Personal details, summary, experience, education, skills, projects, certifications, awards, languages and one section you name yourself. Reorder or hide any of them.",
        },
        {
          title: "Check and refine",
          text: "Run the ATS check for structure and readability, compare your resume with a job post, and ask the assistant to tighten the wording.",
        },
        {
          title: "Download",
          text: "Export a PDF with real, selectable text, or a Word file if an employer asks for one. Choose A4 or US Letter.",
        },
      ],
    },
    {
      heading: "What the editor does for you",
      points: [
        {
          title: "Live preview of the real page",
          text: "The preview is the same PDF you download, rendered page by page, so what you see is what the recruiter gets — including page breaks.",
        },
        {
          title: "Undo for everything",
          text: "Typing, imports and accepted AI suggestions can all be undone, so you can experiment with a new layout or wording safely.",
        },
        {
          title: "Wording help, not ghost-writing",
          text: "The assistant only rewrites text you've already written: stronger verbs, shorter bullets, a clearer summary. It can't change employers, titles or dates, and every suggestion waits for your approval.",
        },
        {
          title: "An ATS check that explains itself",
          text: "Every issue comes with the reason it matters and how to fix it — missing dates, vague bullets, multi-column layouts — rather than an unexplained score.",
        },
        {
          title: "Start from your old resume",
          text: "Upload a PDF or Word file and the builder fills in the sections for you to review, so you don't start from a blank page.",
        },
        {
          title: "Private by default",
          text: "Your resume is stored in this browser on this device. It is only sent to our server when you download a file, import a resume or use an AI feature, and it isn't kept there.",
        },
      ],
    },
    {
      heading: "Before you download, check these",
      checklist: [
        "Your name, phone number, email and city are at the top, as plain text.",
        "Every role has a start and end date in the same format.",
        "Most bullets say what changed because of your work, not only what you were responsible for.",
        "The skills you list are ones you could discuss in an interview.",
        "The resume fits on one page early in your career, and no more than two later on.",
      ],
    },
  ],
  templates: {
    heading: "Templates to start with",
    intro: "Single-column templates without photos are the safest choice for job portals. Open any of them to preview it with sample content.",
    ids: ["classic", "minimal", "contact-bar", "split-header", "timeline", "executive"],
    collection: "ats-friendly",
  },
  examples: ["software-engineer", "data-analyst", "fresher", "accountant"],
  faqs: [
    {
      q: "Do I need to create an account?",
      a: "No account is needed to build a resume or run the ATS check. Signing in with Google or GitHub is needed to download a file, and gives you more free AI credits.",
    },
    {
      q: "Can I edit my resume later?",
      a: "Yes, in the same browser on the same device: it is saved there automatically as you type. Clearing your browser data deletes it, so keep a downloaded copy.",
    },
    {
      q: "Will the AI add skills or numbers I don't have?",
      a: "No. It is instructed to reword only what you've written and never to invent facts or figures, and you see the original and the suggestion side by side before anything changes.",
    },
    {
      q: "Is the PDF readable by applicant tracking systems?",
      a: "Yes. Every template exports real text, not an image. Single-column templates marked ATS-safe are the most reliable choice for online application portals.",
    },
  ],
  related: [
    { href: "/resume-templates", label: "Browse all resume templates" },
    { href: "/ats-resume-checker", label: "Free ATS resume checker" },
    { href: "/resume-keyword-checker", label: "Resume keyword checker" },
    { href: "/resume-examples", label: "Resume examples by job" },
    { href: "/career-guides/ats-friendly-resume", label: "How to write an ATS-friendly resume" },
  ],
};

export const RESUME_KEYWORD_CHECKER: LandingPageContent = {
  path: "/resume-keyword-checker",
  breadcrumb: "Resume keyword checker",
  metaTitle: "Resume Keyword Checker for Job Descriptions",
  metaDescription:
    "Paste a job description to see which of its skills and terms your resume already covers and which are missing. Free, runs in your browser, and never suggests skills you don't have.",
  eyebrow: "Keyword checker",
  h1: "See which job keywords your resume is missing",
  lead: "Paste a job description. The checker lists the skills and terms it asks for, marks the ones your resume already mentions, and shows what's missing — so you can add the ones that are genuinely true for you.",
  primaryCta: { label: "Build a resume first", href: "/resume-builder" },
  sections: [
    {
      heading: "How the keyword match works",
      paragraphs: [
        "The checker reads the job description and picks out the terms it asks for: tools, technologies, qualifications, certifications and domain words. Terms the posting calls required, or repeats, count for more than ones it mentions once.",
        "It then looks for each term anywhere in your resume — summary, experience, projects and skills. Common abbreviations count as a match, so a posting that asks for \"Amazon Web Services\" is satisfied by \"AWS\" on your resume.",
        "The score is the share of weighted terms you cover. It is a guide to what you might be under-selling, not a prediction of any employer's decision: every company configures its applicant tracking system differently.",
      ],
    },
    {
      heading: "What to do with missing keywords",
      points: [
        {
          title: "Add it where you used it",
          text: "If you have the skill, mention it in the bullet where you used it — \"Built the reporting pipeline in Airflow\" — rather than only in a skills list.",
        },
        {
          title: "Match the employer's wording",
          text: "If the post says \"stakeholder management\" and your resume says \"worked with business teams\", using their phrase helps both the software and the recruiter.",
        },
        {
          title: "Leave out what isn't true",
          text: "Never add a skill you can't discuss in an interview. A shorter list of real skills beats a long list that falls apart in the first technical round.",
        },
        {
          title: "Don't paste the job description",
          text: "Hidden text and keyword lists copied from the posting are easy for recruiters to spot and can get an application rejected outright.",
        },
      ],
    },
    {
      heading: "Your data stays in your browser",
      paragraphs: [
        "The keyword match runs entirely on your device: neither your resume nor the job description is uploaded to compare them. Only reading an uploaded PDF or Word file, or asking the AI to rewrite text, sends content to our server to process.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is the keyword checker free?",
      a: "Yes, and unlimited. It runs in your browser and uses no AI credits.",
    },
    {
      q: "What's a good match score?",
      a: "There is no universal cut-off. Use the score to compare versions of your own resume against the same job, and focus on required terms you genuinely have but haven't mentioned.",
    },
    {
      q: "Does it work for non-technical jobs?",
      a: "Yes. It picks out qualifications, tools and domain terms in any field — for example GST, Tally and reconciliation for accounts roles, or curriculum planning for teaching posts.",
    },
    {
      q: "How is this different from the ATS check?",
      a: "The ATS check looks at your resume on its own: structure, dates, contact details and writing. The keyword checker compares it with one specific job. Use both before applying.",
    },
  ],
  related: [
    { href: "/career-guides/tailor-resume-to-job-description", label: "How to tailor your resume to a job" },
    { href: "/ats-resume-checker", label: "ATS resume checker" },
    { href: "/resume-examples", label: "Resume examples by job" },
  ],
};

export const RESUME_FOR_FRESHERS: LandingPageContent = {
  path: "/resume-for-freshers",
  breadcrumb: "Resume for freshers",
  metaTitle: "Resume for Freshers — Format, Tips and Templates",
  metaDescription:
    "How to write a fresher resume with no work experience: the right format, what to put in projects and internships, a summary example and free ATS-friendly templates.",
  eyebrow: "For freshers",
  h1: "A fresher resume that gets past the first screen",
  lead: "With little or no work experience, your resume has to prove you can learn fast and finish things. Lead with education, projects and internships, and describe each one by what you built or achieved.",
  primaryCta: { label: "Pick a fresher template", href: "/resume-templates?collection=fresher" },
  secondaryCta: { label: "See a fresher resume example", href: "/resume-examples/fresher" },
  sections: [
    {
      heading: "The right order for a fresher resume",
      steps: [
        { title: "Contact details", text: "Name, phone, a professional email address, city, and LinkedIn or GitHub if they show real work. No photo, date of birth or father's name unless the employer asks." },
        { title: "Summary", text: "Two or three lines: your degree, the role you want, and two strengths you can back up below." },
        { title: "Education", text: "Degree, college, year and CGPA or percentage if it's strong. Add class 12 and 10 only if the employer asks or your degree is still in progress." },
        { title: "Projects and internships", text: "Your evidence. For each one: what it was, your part in it, the tools you used and the result." },
        { title: "Skills", text: "Grouped by type — languages, tools, domain skills — and limited to ones you could be tested on." },
        { title: "Certifications, achievements, activities", text: "Hackathons, competitions, leadership roles, volunteering and courses with a certificate." },
      ],
    },
    {
      heading: "Writing projects when you have no job yet",
      paragraphs: [
        "Recruiters reading fresher resumes look for the same thing they look for in experienced candidates: evidence that you can finish work that matters. A final-year project, an internship or a college fest you helped run is that evidence — if you describe it well.",
        "Start each bullet with what you did, then how, then what came of it. \"Built an attendance app in Flutter and Firebase, used by 3 sections of 60 students\" says more than \"Worked on an attendance app\". If you don't have a number, describe the outcome plainly instead of inventing one.",
      ],
    },
    {
      heading: "Common fresher resume mistakes",
      checklist: [
        "An objective that talks about what you want, instead of a summary of what you offer.",
        "Listing every subject studied instead of the skills a job needs.",
        "Rating your own skills with stars or percentages — they mean nothing to a recruiter.",
        "Two pages of content padded to look experienced. One strong page is better.",
        "Fancy two-column designs for job portals that read text in a single column.",
      ],
    },
  ],
  templates: {
    heading: "Templates that work for freshers",
    intro: "Clean layouts with room for projects and education. The ATS-safe ones are best for campus placement portals and job sites.",
    ids: ["classic", "skill-tags", "minimal", "dashed-divider", "underline-accent", "contact-bar"],
    collection: "fresher",
  },
  examples: ["fresher", "software-engineer", "data-analyst"],
  faqs: [
    {
      q: "Should a fresher resume be one page?",
      a: "Yes, almost always. Recruiters spend seconds on a first read, and one well-organised page with your best projects is easier to scan than two thin ones.",
    },
    {
      q: "Should I include my CGPA?",
      a: "Include it if it's good or if the job post asks for a minimum. If it's low, leave it off and let your projects and skills carry the resume.",
    },
    {
      q: "Can I add personal projects?",
      a: "Yes, they are often the strongest part of a fresher resume. Include a link if the code or result is public and in good shape.",
    },
    {
      q: "What if I have no internship?",
      a: "Lead with academic and personal projects, competitions and certifications. Describe what you built and what you learned, using the same achievement-style bullets as an internship.",
    },
  ],
  related: [
    { href: "/career-guides/fresher-resume-preparation", label: "Resume preparation for freshers" },
    { href: "/resume-examples/fresher", label: "Fresher resume example" },
    { href: "/resume-templates?collection=fresher", label: "Fresher resume templates" },
    { href: "/ats-resume-checker", label: "Check your resume for free" },
  ],
};

export const PROFESSIONAL_RESUME_BUILDER: LandingPageContent = {
  path: "/professional-resume-builder",
  breadcrumb: "Professional resume builder",
  metaTitle: "Professional Resume Builder — Show Your Impact",
  metaDescription:
    "Build a professional resume that shows impact, not just duties: achievement-focused bullets, a tailored summary and polished templates for experienced professionals.",
  eyebrow: "For experienced professionals",
  h1: "A professional resume that shows what changed because of you",
  lead: "After a few years, a list of responsibilities isn't enough. Recruiters want to see the size of what you handled and the difference you made. The builder is designed around exactly that.",
  primaryCta: { label: "Start building", href: "/resume-templates?collection=modern" },
  secondaryCta: { label: "Upload your current resume", href: "/upload" },
  sections: [
    {
      heading: "Turn duties into achievements",
      paragraphs: [
        "Most experienced resumes undersell people by describing the job rather than the work. \"Responsible for vendor management\" is the job. \"Renegotiated three vendor contracts, cutting annual costs by ₹18 lakh\" is the work.",
        "A useful pattern is action, scope, result: what you did, how big it was, and what changed. If you don't have an exact figure, describe the outcome honestly — faster, fewer errors, adopted by another team — rather than guessing a number.",
      ],
    },
    {
      heading: "How the builder helps experienced candidates",
      points: [
        { title: "Projects under each role", text: "Consultants and engineers can list client projects inside a role, each with its own bullets and technologies, instead of one long list." },
        { title: "Tailor without starting over", text: "Paste a job description to see which of its terms you cover, then ask the assistant to emphasise relevant experience. It won't add experience you don't have." },
        { title: "Two pages, cleanly", text: "The preview shows real page breaks and warns you when a resume runs past two pages, so you can cut before you send." },
        { title: "Reorder for the role", text: "Drag skills above experience for a technical role, or certifications up for a regulated one. Hide sections that don't apply without deleting them." },
      ],
    },
    {
      heading: "A quick review before you apply",
      checklist: [
        "Your summary names your level, your field and one result — not a list of adjectives.",
        "The most recent ten years get the most detail; older roles can be one line each.",
        "Each role has three to six bullets, most of them with a result.",
        "Job titles and dates match your LinkedIn profile.",
        "You've removed skills that every candidate lists, like MS Office, unless the post asks for them.",
      ],
    },
  ],
  templates: {
    heading: "Templates for experienced professionals",
    intro: "Polished layouts that keep the focus on your experience. Each one can be switched to another without retyping.",
    ids: ["timeline", "split-header", "contact-bar", "banner-two-column", "two-column-balanced", "compact-technical"],
    collection: "modern",
  },
  examples: ["software-engineer", "sales-executive", "hr-recruiter", "digital-marketing"],
  faqs: [
    {
      q: "How long should an experienced professional's resume be?",
      a: "Two pages is the usual maximum. Put the detail into the last ten years and summarise earlier roles briefly.",
    },
    {
      q: "Should I write a different resume for each application?",
      a: "Keep one complete master resume, then adjust the summary, the order of sections and the emphasis of your bullets for each job. The keyword checker shows what a posting is looking for.",
    },
    {
      q: "Can I import my existing resume?",
      a: "Yes. Upload a PDF or Word file and the builder fills in the sections for you to check and edit. Reading a file uses 2 AI credits.",
    },
  ],
  related: [
    { href: "/career-guides/resume-for-experienced-professionals", label: "Resume writing for experienced professionals" },
    { href: "/executive-resume-builder", label: "Executive resume builder" },
    { href: "/resume-keyword-checker", label: "Resume keyword checker" },
  ],
};

export const EXECUTIVE_RESUME_BUILDER: LandingPageContent = {
  path: "/executive-resume-builder",
  breadcrumb: "Executive resume builder",
  metaTitle: "Executive Resume Builder for Senior Leaders",
  metaDescription:
    "Build an executive resume that leads with scope and results: an executive summary, leadership achievements and understated templates for directors, VPs and senior managers.",
  eyebrow: "For senior leaders",
  h1: "An executive resume that reads like a leadership brief",
  lead: "Senior hiring panels look for scope, judgement and results at the level of the business. Your resume should show the size of what you've led and what changed under your leadership — in one or two calm, well-organised pages.",
  primaryCta: { label: "See executive templates", href: "/resume-templates?collection=executive" },
  secondaryCta: { label: "Upload your current resume", href: "/upload" },
  sections: [
    {
      heading: "What an executive resume needs",
      points: [
        { title: "An executive summary", text: "Three or four lines: your level, the kind of organisations you've led in, your areas of strength and one or two headline results." },
        { title: "Scope for every role", text: "Team size, budget or P&L, geographies and reporting line, in a line under the title, before the bullets begin." },
        { title: "Business-level results", text: "Revenue, margin, cost, risk, customer or people outcomes — the measures the board or leadership team cared about." },
        { title: "Evidence of leadership", text: "Teams built, successors developed, transformations led, and decisions that required judgement rather than effort." },
      ],
    },
    {
      heading: "Keep it concise",
      paragraphs: [
        "Long careers tempt long resumes. Resist it: detail the last 10 to 15 years, list earlier roles with title, company and dates, and cut anything a senior reader would assume — like proficiency in office software.",
        "Use plain, confident language. \"Led\", \"built\", \"turned around\" and \"negotiated\" carry more weight than adjectives such as dynamic or visionary, which every candidate uses.",
      ],
    },
    {
      heading: "Before you send it to a search firm or board",
      checklist: [
        "The first third of page one makes your level and value clear without reading further.",
        "Every role from the last decade shows scope and at least two business results.",
        "Board, advisory and industry roles are in their own section, not mixed into employment.",
        "Titles, dates and employers match your LinkedIn profile exactly.",
        "The design is understated: one accent colour, no photo unless the market expects one.",
      ],
    },
  ],
  templates: {
    heading: "Templates for senior roles",
    intro: "Understated layouts with clear hierarchy. Executive and Centered Serif suit traditional sectors; Split Header and Timeline suit technology and consulting.",
    ids: ["executive", "centered-serif", "bordered-frame", "split-header", "timeline", "slate-header-band"],
    collection: "executive",
  },
  examples: ["sales-executive", "hr-recruiter", "accountant"],
  faqs: [
    {
      q: "Can an executive resume be longer than two pages?",
      a: "Two pages is right for most senior roles. Board appointments and academic leadership roles sometimes expect more detail, but the first page should still stand on its own.",
    },
    {
      q: "Should I include a photo?",
      a: "Not for most roles in India, the UK or the US. Use one only if the employer or market specifically expects it.",
    },
    {
      q: "Can the AI write my executive summary?",
      a: "It can tighten a summary you've drafted, using only facts already in your resume. It won't invent achievements, figures or responsibilities, and you approve every change.",
    },
  ],
  related: [
    { href: "/career-guides/senior-manager-resume", label: "Resume preparation for senior managers" },
    { href: "/professional-resume-builder", label: "Professional resume builder" },
    { href: "/resume-templates?collection=executive", label: "Executive resume templates" },
    { href: "/ats-resume-checker", label: "Check your resume for free" },
  ],
};

export const LANDING_PAGES = [
  RESUME_BUILDER,
  RESUME_KEYWORD_CHECKER,
  RESUME_FOR_FRESHERS,
  PROFESSIONAL_RESUME_BUILDER,
  EXECUTIVE_RESUME_BUILDER,
];
