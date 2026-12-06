import type { Resume } from "@/lib/schema/resume";
import { SECTION_IDS } from "@/lib/schema/resume";
import { getTemplateMeta } from "@/templates/catalog";
import type { ExampleExtras, ExampleRole, ResumeExample } from "./examples/types";
import { ORIGINAL_EXTRAS } from "./examples/originalExtras";
import { DATA_EXAMPLES } from "./examples/data";
import { SOFTWARE_EXAMPLES } from "./examples/software";
import { BUSINESS_EXAMPLES } from "./examples/business";
import { TRANSITION_EXAMPLES } from "./examples/transitions";
import { ENGINEERING_EXAMPLES } from "./examples/engineering";
import { INDUSTRY_EXAMPLES } from "./examples/industry";
import { PROFESSION_EXAMPLES } from "./examples/professions";

// Content for the SEO landing pages at /resume-examples/[slug]. Each entry
// is also loadable into the builder as a starting draft. All people, roles
// and figures are illustrative examples — the page says so.

export type { ResumeExample, ExampleCategory, ExperienceLevel } from "./examples/types";
export { EXAMPLE_CATEGORIES, EXPERIENCE_LEVELS } from "./examples/types";

type BaseExample = Omit<ResumeExample, keyof ExampleExtras>;

// The first ten examples (URLs already indexed); their newer fields are in
// examples/originalExtras.ts.
const ORIGINAL_EXAMPLES: BaseExample[] = [
  {
    slug: "software-engineer",
    title: "Software Engineer Resume Example",
    shortTitle: "Software engineer",
    role: "Software Engineer",
    metaDescription:
      "Software engineer resume example with an ATS-friendly summary, achievement-focused bullets and the technical skills recruiters search for. Free template.",
    intro:
      "Tech recruiters scan for three things: your stack, the scale you've worked at, and measurable impact. Lead with the languages and systems the job asks for, and turn every bullet into what you built and what changed because of it.",
    summary:
      "Software engineer with 4 years of experience building backend services in Java and Spring Boot. Shipped payment and notification features used by 2M+ monthly users, with a focus on reliability, clean APIs and automated testing.",
    experience: {
      role: "Software Engineer",
      company: "Example Fintech Pvt. Ltd.",
      location: "Bengaluru",
      start: "Jul 2021",
      bullets: [
        "Built a UPI payment-status service in Java/Spring Boot handling 1,500 requests per second at peak.",
        "Reduced API p95 latency from 800 ms to 220 ms by adding Redis caching and fixing N+1 queries.",
        "Raised unit-test coverage of the payments module from 45% to 80%, cutting production incidents by a third.",
        "Mentored 2 junior engineers through code reviews and pair programming.",
      ],
    },
    skills: [
      { label: "Languages", items: ["Java", "Python", "SQL", "JavaScript"] },
      { label: "Frameworks", items: ["Spring Boot", "React", "REST APIs"] },
      { label: "Tools & Cloud", items: ["AWS", "Docker", "Kubernetes", "Git", "Jenkins", "PostgreSQL", "Redis"] },
    ],
    education: { degree: "B.Tech", field: "Computer Science", institution: "Example Institute of Technology", end: "2021" },
    keywords: ["Java", "Spring Boot", "microservices", "REST APIs", "SQL", "AWS", "Docker", "CI/CD", "system design", "unit testing"],
    tips: [
      "Put a Skills section near the top, grouped by Languages / Frameworks / Tools, so ATS keyword matching finds your stack immediately.",
      "Quantify scale (users, requests per second, data volume) and outcomes (latency, cost, incidents) — not just tasks.",
      "Link your GitHub only if it shows real, recent work.",
      "Keep it to 1 page under 5 years' experience; 2 pages maximum after that.",
    ],
    templates: ["compact-technical", "minimal", "classic"],
  },
  {
    slug: "data-analyst",
    title: "Data Analyst Resume Example",
    shortTitle: "Data analyst",
    role: "Data Analyst",
    metaDescription:
      "Data analyst resume example showing SQL, Excel, Power BI and Python skills with business-impact bullets. ATS-friendly and free to edit.",
    intro:
      "Hiring managers want proof that your analysis changed a decision. Name the tools (SQL, Excel, Power BI/Tableau, Python), then show the business question, what you found, and what the team did with it.",
    summary:
      "Data analyst with 3 years of experience turning sales and operations data into decisions. Skilled in SQL, Advanced Excel and Power BI; built dashboards used weekly by regional leadership.",
    experience: {
      role: "Data Analyst",
      company: "Example Retail Ltd.",
      location: "Mumbai",
      start: "Jan 2022",
      bullets: [
        "Built a Power BI sales dashboard covering 120 stores, replacing 6 manual Excel reports and saving ~10 hours a week.",
        "Wrote SQL analysis of discount campaigns that showed 2 of 5 offers were loss-making; both were discontinued.",
        "Automated weekly inventory reconciliation in Python (pandas), reducing errors flagged by finance by 40%.",
        "Presented monthly insights to regional heads and translated their questions into tracked KPIs.",
      ],
    },
    skills: [
      { label: "Analysis", items: ["SQL", "Advanced Excel", "Pivot tables", "Statistics", "A/B testing"] },
      { label: "Visualisation", items: ["Power BI", "Tableau", "Data visualization"] },
      { label: "Programming", items: ["Python", "pandas", "Google Sheets"] },
    ],
    education: { degree: "B.Sc.", field: "Statistics", institution: "Example University", end: "2021" },
    keywords: ["SQL", "Excel", "Power BI", "Tableau", "Python", "data analysis", "dashboards", "KPIs", "stakeholder management", "data visualization"],
    tips: [
      "Every bullet should follow question → analysis → decision or saving.",
      "List the exact tools from the job post (Power BI vs Tableau matters to ATS filters).",
      "Add a Projects section with a public dashboard or notebook if you're early in your career.",
    ],
    templates: ["minimal", "underline-accent", "contact-strip"],
  },
  {
    slug: "fresher",
    title: "Fresher Resume Example (No Experience)",
    shortTitle: "Fresher / student",
    role: "Graduate Trainee",
    metaDescription:
      "Fresher resume example for students and recent graduates with no work experience — how to use projects, internships and skills to pass ATS screening.",
    intro:
      "As a fresher, your projects, internships, certifications and college activities are your experience. Recruiters screening freshers look for relevant skills, evidence you can finish things, and clear communication — on one page.",
    summary:
      "Final-year B.Com student with a 6-month accounts internship and hands-on experience in Tally Prime and Advanced Excel. Organised and accurate (zero reconciliation errors during the internship) and keen to start in finance operations.",
    experience: {
      role: "Accounts Intern",
      company: "Example Traders",
      location: "Pune",
      start: "Jan 2026",
      end: "Jun 2026",
      bullets: [
        "Recorded 300+ purchase and sales vouchers a month in Tally Prime with zero reconciliation errors.",
        "Prepared monthly GST summaries for the CA's review, two days ahead of the filing deadline.",
        "Built an Excel tracker for outstanding receivables that helped the owner follow up on ₹4 lakh of overdue payments.",
      ],
    },
    skills: [
      { label: "Accounting", items: ["Tally Prime", "GST basics", "Bank reconciliation", "Bookkeeping"] },
      { label: "Tools", items: ["Advanced Excel", "Google Sheets", "MS Office"] },
      { label: "Languages", items: ["English", "Hindi", "Marathi"] },
    ],
    education: { degree: "B.Com", field: "Accounting & Finance", institution: "Example College of Commerce", end: "2026" },
    keywords: ["internship", "Excel", "communication skills", "teamwork", "problem solving", "certifications", "projects"],
    tips: [
      "Put Education near the top, with your graduation year and score if it's strong.",
      "Treat internships, college projects, volunteering and freelance work as experience — with bullets and results.",
      "Keep it to one page and tailor the skills list to each job.",
      "Avoid generic objectives (\"seeking a challenging role\"); write a 2-line summary of what you offer.",
    ],
    templates: ["classic", "dashed-divider", "skill-tags"],
  },
  {
    slug: "nurse",
    title: "Staff Nurse Resume Example",
    shortTitle: "Nurse",
    role: "Staff Nurse",
    metaDescription:
      "Staff nurse resume example with clinical skills, registrations and patient-care achievements. ATS-friendly format for hospital applications.",
    intro:
      "Hospital recruiters check registration, ward experience and certifications first. Make your nursing council registration, specialty units and BLS/ACLS status impossible to miss.",
    summary:
      "Registered staff nurse (B.Sc. Nursing) with 5 years of experience in medical-surgical and ICU settings at a 400-bed hospital. BLS and ACLS certified, with strong patient-assessment and clinical documentation skills.",
    experience: {
      role: "Staff Nurse — ICU",
      company: "Example Multispeciality Hospital",
      location: "Chennai",
      start: "Mar 2021",
      bullets: [
        "Cared for 3–4 critical patients per shift in a 20-bed ICU, including ventilated and post-operative cases.",
        "Led the unit's switch to electronic health records documentation, training 18 nurses over 6 weeks.",
        "Contributed to an infection-control audit that cut central-line infections on the unit by 30% in a year.",
      ],
    },
    skills: [
      { label: "Clinical", items: ["Patient assessment", "Medication administration", "IV cannulation", "Ventilator care", "Infection control"] },
      { label: "Certifications", items: ["BLS", "ACLS"] },
      { label: "Systems", items: ["Electronic health records", "Clinical documentation"] },
    ],
    education: { degree: "B.Sc.", field: "Nursing", institution: "Example College of Nursing", end: "2020" },
    keywords: ["patient care", "BLS", "ACLS", "ICU", "medication administration", "infection control", "clinical documentation", "electronic health records"],
    tips: [
      "Include your nursing council registration number and state in Certifications.",
      "Name the units you've worked in (ICU, NICU, OT, emergency) — recruiters filter on them.",
      "Single-column templates without photos parse most reliably on hospital job portals.",
    ],
    templates: ["classic", "executive", "contact-bar"],
  },
  {
    slug: "teacher",
    title: "Teacher Resume Example",
    shortTitle: "Teacher",
    role: "Teacher",
    metaDescription:
      "Teacher resume example for school teachers — subjects, boards, classroom results and teaching qualifications presented in an ATS-friendly format.",
    intro:
      "Schools look for subject expertise, board experience (CBSE, ICSE, State), teaching qualifications like B.Ed. and evidence of student outcomes. Show results, not just duties.",
    summary:
      "Mathematics teacher (M.Sc., B.Ed.) with 6 years of experience teaching CBSE classes 8–12. Raised board-exam averages through structured practice and digital tools; experienced coordinator for the school maths olympiad.",
    experience: {
      role: "PGT Mathematics",
      company: "Example Public School",
      location: "Jaipur",
      start: "Jun 2020",
      bullets: [
        "Teach mathematics to 5 sections (≈180 students) across classes 10–12 following the CBSE curriculum.",
        "Raised the class 12 board-exam average in mathematics from 71% to 79% over three years.",
        "Introduced weekly diagnostic quizzes on Google Forms to identify and support struggling students early.",
        "Coordinate the school maths olympiad; 14 students qualified for the regional round last year.",
      ],
    },
    skills: [
      { label: "Teaching", items: ["Lesson planning", "Classroom management", "Student assessment", "Differentiated instruction"] },
      { label: "Curriculum", items: ["CBSE", "NCERT", "Board exam preparation"] },
      { label: "Digital", items: ["Google Classroom", "Google Forms", "Smart boards"] },
    ],
    education: { degree: "M.Sc., B.Ed.", field: "Mathematics", institution: "Example University", end: "2019" },
    keywords: ["lesson planning", "classroom management", "CBSE", "student assessment", "curriculum development", "B.Ed."],
    tips: [
      "Mention the boards and classes you've taught in your summary.",
      "Use numbers you can verify: results, class sizes, competitions, pass rates.",
      "Add CTET/TET qualifications to Certifications.",
    ],
    templates: ["classic", "centered-serif", "soft-card"],
  },
  {
    slug: "sales-executive",
    title: "Sales Executive Resume Example",
    shortTitle: "Sales executive",
    role: "Sales Executive",
    metaDescription:
      "Sales executive resume example with target achievement, pipeline and CRM skills. ATS-friendly sales resume you can edit for free.",
    intro:
      "Sales resumes live or die on numbers: target vs achievement, revenue, accounts won. Lead with your best percentage-to-target and make every bullet a result.",
    summary:
      "B2B sales executive with 4 years of experience selling SaaS to SMEs. Consistently exceeded quarterly targets (average 118%) through structured prospecting, strong discovery and disciplined CRM pipeline management.",
    experience: {
      role: "Sales Executive",
      company: "Example Software Pvt. Ltd.",
      location: "Gurugram",
      start: "Apr 2022",
      bullets: [
        "Achieved 118% of annual quota (₹1.2 crore) in FY25, ranking 2nd of 14 executives.",
        "Generated 40% of own pipeline through outbound calling and LinkedIn prospecting.",
        "Shortened the average sales cycle from 52 to 38 days by introducing a structured demo-to-trial process.",
        "Maintained 100% CRM hygiene in Salesforce, used by management for weekly forecasting.",
      ],
    },
    skills: [
      { label: "Sales", items: ["B2B sales", "Lead generation", "Negotiation", "Key account management", "Cold calling"] },
      { label: "Tools", items: ["Salesforce", "HubSpot", "LinkedIn Sales Navigator", "Excel"] },
    ],
    education: { degree: "BBA", field: "Marketing", institution: "Example University", end: "2021" },
    keywords: ["B2B sales", "lead generation", "target achievement", "CRM", "Salesforce", "negotiation", "pipeline", "key account management"],
    tips: [
      "Show % of target and absolute revenue for each role.",
      "Name the CRM you used — many job posts filter on it.",
      "Rankings (\"2nd of 14\") are powerful context for your numbers.",
    ],
    templates: ["bold-header", "split-header", "contact-strip"],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing Resume Example",
    shortTitle: "Digital marketer",
    role: "Digital Marketing Executive",
    metaDescription:
      "Digital marketing resume example covering SEO, performance marketing and social media, with campaign results recruiters want to see.",
    intro:
      "Marketing managers want channels, budgets and results: traffic, leads, cost per lead, ROAS. Name your platforms (Google Ads, Meta Ads, GA4) and show what improved.",
    summary:
      "Digital marketing executive with 3 years of experience in SEO and performance marketing for D2C brands. Managed ₹5 lakh/month in Google and Meta ads and grew organic traffic 2.5× in 12 months.",
    experience: {
      role: "Digital Marketing Executive",
      company: "Example D2C Brand",
      location: "Remote",
      start: "Feb 2023",
      bullets: [
        "Managed Google Ads and Meta Ads budgets of ₹5 lakh/month, improving ROAS from 2.1 to 3.4.",
        "Grew organic sessions from 40k to 100k/month through technical SEO fixes and a 60-article content plan.",
        "Set up GA4 conversion tracking and weekly reporting used by the founders for budget decisions.",
      ],
    },
    skills: [
      { label: "Channels", items: ["SEO", "Google Ads", "Meta Ads", "Email marketing", "Social media marketing"] },
      { label: "Analytics", items: ["Google Analytics", "Search Console", "Excel"] },
      { label: "Content", items: ["Copywriting", "Canva", "Content marketing"] },
    ],
    education: { degree: "BBA", field: "Marketing", institution: "Example University", end: "2022" },
    keywords: ["SEO", "SEM", "Google Ads", "Meta Ads", "performance marketing", "Google Analytics", "content marketing", "ROAS"],
    tips: [
      "Always pair a channel with a metric (ROAS, CPL, CTR, organic sessions).",
      "Link a portfolio of campaigns or content if you have one.",
      "A modern template is fine — but keep the body single-column for job portals.",
    ],
    templates: ["bold-header", "underline-accent", "monogram"],
  },
  {
    slug: "accountant",
    title: "Accountant Resume Example",
    shortTitle: "Accountant",
    role: "Accountant",
    metaDescription:
      "Accountant resume example with GST, TDS, Tally and reconciliation experience. ATS-friendly accounts resume format for Indian employers.",
    intro:
      "Finance recruiters look for compliance knowledge (GST, TDS, income tax), software (Tally, SAP, Zoho Books) and accuracy. Show the volume you handle and the deadlines you meet.",
    summary:
      "Accountant (M.Com) with 5 years of experience in GST and TDS compliance, month-end closing and audits for a ₹50 crore manufacturing business. Proficient in Tally Prime, SAP FICO and Advanced Excel.",
    experience: {
      role: "Accountant",
      company: "Example Manufacturing Ltd.",
      location: "Ahmedabad",
      start: "May 2021",
      bullets: [
        "Filed monthly GST returns (GSTR-1, GSTR-3B) and quarterly TDS returns with zero late-filing penalties in 4 years.",
        "Closed monthly books within 5 working days, down from 9, by standardising reconciliation checklists.",
        "Reconciled 8 bank accounts and vendor ledgers totalling ₹4 crore a month.",
        "Coordinated statutory audit with external auditors; closed with no material observations.",
      ],
    },
    skills: [
      { label: "Compliance", items: ["GST", "TDS", "Income tax", "Statutory compliance"] },
      { label: "Accounting", items: ["Month-end closing", "Bank reconciliation", "Accounts payable", "Accounts receivable"] },
      { label: "Software", items: ["Tally Prime", "SAP FICO", "Advanced Excel"] },
    ],
    education: { degree: "M.Com", field: "Accounting", institution: "Example University", end: "2020" },
    keywords: ["GST", "TDS", "Tally", "SAP FICO", "bank reconciliation", "accounts payable", "month-end closing", "audit"],
    tips: [
      "Spell out return types (GSTR-1, GSTR-3B) — they're common ATS keywords.",
      "Show volume and accuracy: number of entities, accounts, deadlines met.",
      "Conservative, single-column templates suit finance roles best.",
    ],
    templates: ["classic", "executive", "bordered-frame"],
  },
  {
    slug: "customer-support",
    title: "Customer Support Resume Example",
    shortTitle: "Customer support",
    role: "Customer Support Executive",
    metaDescription:
      "Customer support executive resume example with CSAT, resolution time and ticketing tools. ATS-friendly BPO and SaaS support resume.",
    intro:
      "Support hiring focuses on communication, empathy under pressure and metrics like CSAT, first-response time and resolution rate. Include languages you support in.",
    summary:
      "Customer support executive with 3 years of voice and chat experience for an e-commerce platform. Maintains 94% CSAT across 60+ tickets a day, with fluency in English, Hindi and Tamil.",
    experience: {
      role: "Customer Support Executive",
      company: "Example E-commerce Pvt. Ltd.",
      location: "Chennai",
      start: "Aug 2022",
      bullets: [
        "Resolve 60+ chat and email tickets a day in Freshdesk with a 94% CSAT score.",
        "Cut average first-response time from 6 to 2 minutes by building a library of 40 saved replies.",
        "Trained 12 new joiners on refund and escalation processes.",
      ],
    },
    skills: [
      { label: "Support", items: ["Customer service", "Complaint handling", "Escalation management", "Email and chat support"] },
      { label: "Tools", items: ["Freshdesk", "Zendesk", "CRM", "MS Excel"] },
      { label: "Languages", items: ["English", "Hindi", "Tamil"] },
    ],
    education: { degree: "B.A.", field: "English", institution: "Example College", end: "2022" },
    keywords: ["customer service", "CSAT", "ticketing", "Zendesk", "Freshdesk", "communication skills", "escalation", "problem solving"],
    tips: [
      "Lead with your best metric: CSAT, NPS, AHT or resolution rate.",
      "List every language you can support customers in.",
      "Name the ticketing tools you know.",
    ],
    templates: ["minimal", "contact-bar", "dashed-divider"],
  },
  {
    slug: "hr-recruiter",
    title: "HR Recruiter Resume Example",
    shortTitle: "HR recruiter",
    role: "HR Recruiter",
    metaDescription:
      "HR recruiter resume example with end-to-end recruitment, sourcing and hiring metrics. ATS-friendly talent acquisition resume.",
    intro:
      "Recruiter resumes should read like a hiring report: roles closed, time-to-hire, sourcing channels and offer-acceptance rates. Show the kinds of roles you hire for.",
    summary:
      "HR recruiter with 4 years of end-to-end recruitment experience for IT and operations roles. Closed 150+ positions with an average time-to-hire of 28 days using Naukri, LinkedIn Recruiter and referrals.",
    experience: {
      role: "Talent Acquisition Executive",
      company: "Example IT Services Ltd.",
      location: "Hyderabad",
      start: "Jun 2022",
      bullets: [
        "Closed 150+ positions across developer, QA and support roles, from sourcing to offer.",
        "Reduced average time-to-hire from 41 to 28 days by introducing structured screening scorecards.",
        "Increased offer-acceptance rate to 85% through earlier compensation conversations with candidates.",
        "Ran 6 campus hiring drives, onboarding 70 freshers.",
      ],
    },
    skills: [
      { label: "Recruitment", items: ["End-to-end recruitment", "Sourcing", "Screening", "Campus hiring", "Offer negotiation"] },
      { label: "Platforms", items: ["Naukri", "LinkedIn Recruiter", "ATS tools", "Excel"] },
      { label: "HR", items: ["Onboarding", "Employee engagement", "HR operations"] },
    ],
    education: { degree: "MBA", field: "Human Resources", institution: "Example Business School", end: "2022" },
    keywords: ["talent acquisition", "end-to-end recruitment", "sourcing", "screening", "Naukri", "LinkedIn Recruiter", "onboarding", "time-to-hire"],
    tips: [
      "Quantify roles closed, time-to-hire and offer-acceptance rate.",
      "Say which roles and levels you hire for — tech, non-tech, volume, leadership.",
      "List the job portals and ATS you're fluent in.",
    ],
    templates: ["minimal", "split-header", "classic"],
  },
];

export const RESUME_EXAMPLES: ResumeExample[] = [
  ...ORIGINAL_EXAMPLES.map((e) => ({ ...e, ...ORIGINAL_EXTRAS[e.slug] })),
  ...SOFTWARE_EXAMPLES,
  ...DATA_EXAMPLES,
  ...BUSINESS_EXAMPLES,
  ...TRANSITION_EXAMPLES,
  ...ENGINEERING_EXAMPLES,
  ...INDUSTRY_EXAMPLES,
  ...PROFESSION_EXAMPLES,
];

/**
 * The template an example opens in and is previewed with: its first
 * recommended template without a photo slot (a sample shouldn't show a
 * placeholder face).
 */
export function exampleTemplateId(e: Pick<ResumeExample, "templates">): string {
  return e.templates.find((id) => !getTemplateMeta(id).photo) ?? "classic";
}

export function getResumeExample(slug: string): ResumeExample | undefined {
  return RESUME_EXAMPLES.find((e) => e.slug === slug);
}

function toEntry(slug: string, i: number, r: ExampleRole) {
  return {
    id: `ex-${slug}-${i}`,
    company: r.company,
    role: r.role,
    location: r.location,
    startDate: r.start,
    endDate: r.end,
    current: !r.end,
    bullets: r.bullets,
    projects: [],
  };
}

/** The sample person's fictional email: first.last@example.com (a domain reserved for examples). */
export function sampleEmail(e: Pick<ResumeExample, "sampleName">): string {
  return `${e.sampleName.toLowerCase().replace(/[^a-z ]/g, "").trim().replace(/\s+/g, ".")}@example.com`;
}

/** Fictional phone number used on every example draft. */
export const SAMPLE_PHONE = "+91 98765 43210";

/**
 * Turns an example into a full resume draft the builder can load. The draft
 * carries the example's fictional person and contact details; the editor
 * flags them (and every other untouched sample field) until they're replaced.
 */
export function exampleToResume(e: ResumeExample): Resume {
  // Freshers lead with education and projects; everyone else with experience.
  const sectionOrder = e.level === "fresher"
    ? (["summary", "education", "projects", "experience", "skills", "certifications", "awards", "custom", "languages"] as const)
    : SECTION_IDS;
  return {
    schemaVersion: 1,
    contact: {
      fullName: e.sampleName,
      headline: e.role,
      email: sampleEmail(e),
      phone: SAMPLE_PHONE,
      location: e.experience.location === "Remote" ? "Your City" : e.experience.location,
    },
    summary: e.summary,
    experience: [e.experience, e.previousExperience]
      .filter((r): r is ExampleRole => r !== undefined)
      .map((r, i) => toEntry(e.slug, i + 1, r)),
    education: [
      {
        id: `ed-${e.slug}-1`,
        institution: e.education.institution,
        degree: e.education.degree,
        fieldOfStudy: e.education.field,
        endDate: e.education.end,
        bullets: e.education.detail ? [e.education.detail] : [],
      },
    ],
    skills: e.skills.map((s, i) => ({ id: `sk-${e.slug}-${i}`, label: s.label, items: s.items })),
    projects: (e.projects ?? []).map((p, i) => ({ id: `pr-${e.slug}-${i}`, name: p.name, description: "", bullets: p.bullets, technologies: [] })),
    certifications: (e.certifications ?? []).map((c, i) => ({ id: `ce-${e.slug}-${i}`, name: c.name, issuer: c.issuer, date: c.year })),
    awards: (e.awards ?? []).map((a, i) => ({ id: `aw-${e.slug}-${i}`, name: a.name, issuer: a.issuer, date: a.year, description: a.description })),
    languages: [],
    customSection: e.training?.length
      ? {
          title: "Training",
          items: e.training.map((t, i) => ({ id: `tr-${e.slug}-${i}`, title: t.name, subtitle: t.issuer, date: t.year, bullets: [] })),
        }
      : { title: "", items: [] },
    sectionOrder: [...sectionOrder],
    hiddenSections: [],
  };
}
