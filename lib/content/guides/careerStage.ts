import type { Guide } from "./types";

export const CAREER_STAGE_GUIDES: Guide[] = [
  {
    slug: "resume-for-experienced-professionals",
    title: "How to Write a Resume for Experienced Professionals",
    metaTitle: "Resume Writing for Experienced Professionals",
    description:
      "How experienced professionals should structure their resume: what to emphasise, how to handle a long history, and how to show progression, scope and results.",
    published: "2026-12-04",
    updated: "2026-12-04",
    intro:
      "With five, ten or fifteen years behind you, the challenge is no longer filling a page — it's choosing. Your resume should show progression, the scope you've handled and the results you've delivered, with the most recent and relevant work given the most room.",
    takeaways: [
      "Give the last ten years the most detail; summarise older roles.",
      "Show progression: promotions, growing scope and responsibility.",
      "Give scope for each role — team, budget, customers, systems.",
      "Two pages is normal; the first page must stand on its own.",
    ],
    sections: [
      {
        heading: "Structure for an experienced resume",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Summary: your level, field and two or three headline strengths with one result.",
              "Experience: most recent first, with three to six bullets for recent roles.",
              "Skills: grouped, and limited to what's relevant now.",
              "Education and certifications: short. Your degree matters less as your experience grows.",
            ],
          },
        ],
      },
      {
        heading: "Show progression",
        blocks: [
          {
            type: "p",
            text: "If you've been promoted within one employer, show each title with its own dates under the company name. It's one of the clearest signals of performance, and it's often lost when people list only their current title.",
          },
          {
            type: "example",
            label: "Showing promotions at one employer",
            before: "Example Bank — Assistant Manager to Senior Manager, 2016 – Present",
            after: "Example Bank: Senior Manager, Operations (2022 – Present); Manager (2019 – 2022); Assistant Manager (2016 – 2019), each with its own results.",
          },
        ],
      },
      {
        heading: "Lead with scope and results",
        blocks: [
          {
            type: "p",
            text: "Experienced readers want to know how big your responsibilities were and what changed because of you. Open each recent role with its scope — team size, budget, region, products or systems — and make most bullets about results: revenue, cost, time, quality, risk, customers or people.",
          },
        ],
      },
      {
        heading: "Handling a long history",
        blocks: [
          {
            type: "list",
            items: [
              "Roles older than about ten years: title, employer and dates, with one line of highlights if relevant.",
              "Early-career jobs that no longer matter: group them under \"Earlier experience\" or leave them off.",
              "Outdated technologies and certifications: remove them unless the job asks for them.",
              "Graduation year: you can leave it off if you're concerned about age bias; the degree is what matters.",
            ],
          },
        ],
      },
    ],
    relatedGuides: ["senior-manager-resume", "explain-career-gap", "one-page-vs-two-page-resume"],
    relatedExamples: ["senior-data-engineer", "project-manager", "java-developer"],
    cta: { label: "Professional resume builder", href: "/professional-resume-builder" },
  },
  {
    slug: "fresher-resume-preparation",
    title: "Resume Preparation for Freshers: A Step-by-Step Plan",
    metaTitle: "Resume Preparation for Freshers: Step by Step",
    description:
      "A step-by-step plan for freshers preparing a resume for campus placements or off-campus jobs: what to collect, how to draft it and who should review it.",
    published: "2026-12-04",
    updated: "2026-12-04",
    intro:
      "A good fresher resume is easier to write when you prepare for it, ideally a few months before placements or graduation. This plan takes you from collecting material to a reviewed, tailored resume you can send with confidence.",
    takeaways: [
      "Start by collecting everything: courses, projects, internships, roles, certificates.",
      "Pick your strongest three or four pieces of evidence for the jobs you want.",
      "Draft on one page, then get it reviewed by someone who hires.",
      "Keep a campus version and adapt it for each off-campus application.",
    ],
    sections: [
      {
        heading: "Step 1: Collect your material",
        blocks: [
          {
            type: "p",
            text: "Before writing, make a rough list of everything you might use: degree and scores, academic and personal projects, internships, part-time work, competitions, college clubs and events, volunteering, courses and certificates. For each one, note what you did and any result — even small ones.",
          },
        ],
      },
      {
        heading: "Step 2: Decide what you're applying for",
        blocks: [
          {
            type: "p",
            text: "A resume for software roles, core engineering, finance or sales should look different. Choose one or two target roles, read five job postings for each, and note the skills they share. These decide which projects and skills make the page.",
          },
        ],
      },
      {
        heading: "Step 3: Draft on one page",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Contact details: name, phone, professional email, city, LinkedIn or GitHub if useful.",
              "A two-line summary naming your degree, target role and two strengths.",
              "Education with your current score if it's strong.",
              "Your two or three best projects or internships, each with two or three bullets.",
              "A grouped skills section you'd be comfortable being tested on.",
              "Achievements, certifications and activities, briefly.",
            ],
          },
          {
            type: "example",
            label: "A project bullet",
            before: "Made an attendance app as a college project.",
            after: "Built an attendance app in Flutter and Firebase, used by 3 sections of 60 students for a semester.",
          },
        ],
      },
      {
        heading: "Step 4: Get it reviewed",
        blocks: [
          {
            type: "p",
            text: "Ask a senior who recently got placed, a faculty member or a professional in your target field to spend ten minutes on it. Ask them two questions: what would make them shortlist you, and what made them doubt you. Fix those first. Then run an ATS check to catch missing dates or contact details.",
          },
        ],
      },
      {
        heading: "Step 5: Campus and off-campus versions",
        blocks: [
          {
            type: "p",
            text: "Many placement cells have a fixed resume format — follow it exactly for campus drives. For off-campus applications, adapt your own version for each role: reorder projects, adjust the summary and use the posting's terms for skills you have.",
          },
          {
            type: "tip",
            text: "Save each version with the company name in the file name, so you know which one an interviewer has in front of them.",
          },
        ],
      },
    ],
    relatedGuides: ["one-page-vs-two-page-resume", "write-professional-summary", "ats-friendly-resume"],
    relatedExamples: ["fresher", "engineering-fresher", "mba-fresher"],
    cta: { label: "How to write a fresher resume", href: "/resume-for-freshers" },
  },
  {
    slug: "senior-manager-resume",
    title: "Resume Preparation for Senior Managers",
    metaTitle: "Resume Preparation for Senior Managers",
    description:
      "How senior managers and directors should prepare a resume: positioning, an achievement inventory, working with search firms, references and LinkedIn.",
    published: "2026-12-04",
    updated: "2026-12-04",
    intro:
      "At senior level, your resume is read by search consultants, CHROs, CEOs and sometimes boards — often after a conversation, not before. It has to position you clearly for the next role, back that positioning with business results, and match everything else they'll check. Preparation matters as much as writing.",
    takeaways: [
      "Decide your positioning first: the role, sector and problem you're best placed to solve.",
      "Build an inventory of results before you write, with scope and evidence.",
      "Keep the resume, LinkedIn profile and search-firm brief consistent.",
      "Line up references early; they're checked at this level.",
    ],
    sections: [
      {
        heading: "Start with positioning",
        blocks: [
          {
            type: "p",
            text: "Before writing a word, answer three questions: which roles you're targeting, in which kinds of organisations, and what problem you're known for solving — turning around a business unit, scaling operations, building a function from scratch. Your summary and the order of your achievements should follow from those answers.",
          },
        ],
      },
      {
        heading: "Build an achievement inventory",
        blocks: [
          {
            type: "p",
            text: "List your significant results from the last 10 to 15 years. For each, note the situation, your decisions, the scale (P&L, budget, team, geography) and the outcome, plus how it could be verified. Then pick the ones that best support your positioning. The rest stay in your notes for interviews.",
          },
          {
            type: "example",
            label: "From responsibility to result",
            before: "Head of operations for the western region.",
            after: "Led western-region operations (9 plants, 2,400 people); improved on-time delivery from 82% to 95% while cutting logistics cost per unit by 11% over two years.",
          },
          {
            type: "p",
            text: "Figures here are illustrative; yours should be ones you can explain and evidence.",
          },
        ],
      },
      {
        heading: "Working with search firms",
        blocks: [
          {
            type: "list",
            items: [
              "Search consultants often rewrite or summarise your profile for clients. Give them a clear, factual resume they can work from.",
              "Keep one master resume and let consultants know before you change your positioning.",
              "Be accurate about compensation, notice period and reasons for moving — they will be checked.",
              "Tell consultants which organisations you've already applied to, to avoid duplicate submissions.",
            ],
          },
        ],
      },
      {
        heading: "Consistency and references",
        blocks: [
          {
            type: "p",
            text: "Your LinkedIn profile, published bios and resume will be compared. Titles, dates and the story of each move should match. Identify three or four referees — a former manager, a peer and someone who reported to you — and ask them early, with a short note on what you're targeting.",
          },
          {
            type: "tip",
            text: "Keep board, advisory and industry-body roles in their own section; they add credibility without cluttering your employment history.",
          },
        ],
      },
    ],
    relatedGuides: ["resume-for-experienced-professionals", "quantify-resume-achievements", "write-professional-summary"],
    relatedExamples: ["engineering-manager", "data-architect", "project-manager"],
    cta: { label: "Executive resume builder", href: "/executive-resume-builder" },
  },
];
