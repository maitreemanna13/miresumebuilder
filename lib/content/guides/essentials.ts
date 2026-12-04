import type { Guide } from "./types";

export const ESSENTIAL_GUIDES: Guide[] = [
  {
    slug: "ats-friendly-resume",
    title: "How to Write an ATS-Friendly Resume",
    description:
      "What applicant tracking systems actually do with your resume, and how to format, structure and word it so it's read correctly by software and people.",
    published: "2026-12-04",
    updated: "2026-12-04",
    intro:
      "Most medium and large employers collect applications in an applicant tracking system (ATS). The software stores your resume, pulls out its text and lets recruiters search and filter candidates. An ATS-friendly resume is simply one whose text comes through cleanly and whose content matches what the recruiter is searching for. There are no secret tricks — just a handful of habits that remove avoidable problems.",
    takeaways: [
      "An ATS reads text. Use a real text PDF or Word file, never a scanned image.",
      "A single-column layout with standard section headings is the most reliable choice.",
      "Put dates, job titles and employers in a consistent, simple format.",
      "Use the job description's wording for skills you genuinely have — in context, not in a list of keywords.",
      "No format guarantees an interview; the content still has to persuade a person.",
    ],
    sections: [
      {
        heading: "What an ATS does with your resume",
        blocks: [
          {
            type: "p",
            text: "When you apply online, the ATS extracts the text of your resume and usually tries to split it into fields: name, contact details, employers, titles, dates, education and skills. Recruiters then search that database with keywords, filter by criteria such as experience or location, and open the resumes that look relevant.",
          },
          {
            type: "p",
            text: "Two things can go wrong. The software may misread your resume — merging columns, losing text inside images, or failing to find dates — so your profile looks incomplete. Or the text may come through perfectly but not contain the terms the recruiter searched for. A good resume avoids both problems.",
          },
          {
            type: "tip",
            text: "Every employer configures its ATS differently, and many recruiters still read every application. Treat ATS-friendliness as removing obstacles, not as gaming a machine.",
          },
        ],
      },
      {
        heading: "Formatting that reads cleanly",
        blocks: [
          {
            type: "list",
            items: [
              "Use a single-column layout for online applications. Two-column designs can be read out of order.",
              "Keep your name and contact details in the main body, not in the page header or footer, which some systems skip.",
              "Use standard headings: Summary, Experience, Education, Skills, Projects, Certifications.",
              "Avoid text inside images, icons, charts, text boxes and tables.",
              "Use common fonts and a normal size (10–12 pt for body text).",
              "Export a PDF with selectable text, or a Word file if the employer asks for one. If you can't select the text in your PDF, neither can the ATS.",
            ],
          },
        ],
      },
      {
        heading: "Structure: make each entry easy to parse",
        blocks: [
          {
            type: "p",
            text: "For each role, keep the same order every time: job title, employer, location, and start and end dates. Write dates in one consistent format, such as \"Jul 2022 – Present\". Systems use these dates to work out your years of experience, so missing or inconsistent dates can understate it.",
          },
          {
            type: "p",
            text: "Group skills into a few labelled lines — for example Languages, Tools, Domain — rather than a long comma-separated list or a cloud of tags. Skill bars and star ratings mean nothing to software and little to recruiters.",
          },
        ],
      },
      {
        heading: "Keywords: match the job honestly",
        blocks: [
          {
            type: "p",
            text: "Recruiters search for the skills, tools and qualifications in the job description. If you have them, use the employer's exact wording at least once — \"Power BI\" rather than \"BI dashboards\", \"stakeholder management\" rather than \"worked with business teams\".",
          },
          {
            type: "p",
            text: "The best place for a keyword is inside a bullet that shows you using it. A skills line confirms the term; a bullet proves it.",
          },
          {
            type: "example",
            label: "Keyword in context",
            before: "Skills: Airflow, Snowflake, dbt",
            after: "Built Airflow pipelines that load order data into Snowflake, with dbt tests catching bad data before it reaches dashboards.",
          },
          {
            type: "p",
            text: "Never copy the job description into your resume, add hidden white text or list skills you don't have. Recruiters notice, and the first technical interview will expose it.",
          },
        ],
      },
      {
        heading: "A quick check before you apply",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Open your PDF and try selecting the text. Copy it into a plain text editor and check it reads in the right order.",
              "Confirm every role has a title, employer and dates.",
              "Compare your resume with the job description and note required skills you have but haven't mentioned.",
              "Read it once as a recruiter would, in 30 seconds: is your level and fit obvious from the top third of the first page?",
            ],
          },
        ],
      },
    ],
    relatedGuides: ["tailor-resume-to-job-description", "resume-mistakes-to-avoid", "one-page-vs-two-page-resume"],
    relatedExamples: ["software-engineer", "data-analyst", "accountant"],
    cta: { label: "Check your resume for free", href: "/ats-resume-checker" },
  },
  {
    slug: "tailor-resume-to-job-description",
    title: "How to Tailor Your Resume to a Job Description",
    metaTitle: "How to Tailor a Resume to a Job Description",
    description:
      "A practical 20-minute method for adapting your resume to each job: read the posting, map it to your experience and change the right parts.",
    published: "2026-12-04",
    updated: "2026-12-04",
    intro:
      "Sending the same resume to every job is easy, but a resume adjusted for one posting is easier for a recruiter to say yes to. Tailoring doesn't mean rewriting your career for each application. It means making the evidence for this particular job easy to find — usually in about 20 minutes.",
    takeaways: [
      "Keep a complete master resume and tailor a copy for each application.",
      "Read the posting for must-haves, nice-to-haves and the problems the team needs solved.",
      "Change the summary, the order of bullets and the skills wording first.",
      "Use the employer's terms for skills you really have; never add ones you don't.",
    ],
    sections: [
      {
        heading: "Start from a master resume",
        blocks: [
          {
            type: "p",
            text: "Keep one longer document with every role, project, result and skill you might want to use. It's your library. For each application you copy it, then cut and reorder — which is much faster than writing from scratch, and stops you forgetting good material.",
          },
        ],
      },
      {
        heading: "Read the job description in three passes",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Must-haves: qualifications, years of experience, tools and certifications the post says are required or mandatory.",
              "Nice-to-haves: skills described as preferred, a plus or desirable.",
              "The real job: the problems the team is trying to solve. Phrases like \"scale our data platform\" or \"open new distributor accounts\" tell you which of your results to lead with.",
            ],
          },
          {
            type: "tip",
            text: "Terms that appear several times, or in the first few lines, usually matter most to the hiring manager.",
          },
        ],
      },
      {
        heading: "Map the posting to your experience",
        blocks: [
          {
            type: "p",
            text: "Make a quick two-column list: what the job asks for, and your best evidence for each. Where you have strong evidence, make sure it's on the first page. Where you have the skill but no evidence on the resume, add a bullet. Where you don't have it, leave it out and be ready to talk about how you'd learn it.",
          },
        ],
      },
      {
        heading: "What to change, in order",
        blocks: [
          {
            type: "list",
            items: [
              "Headline and summary: name the role and lead with the two or three strengths the posting emphasises.",
              "Bullet order: within each role, move the most relevant achievements to the top.",
              "Wording: use the employer's terms for the same skill — \"customer success\" instead of \"account management\" if that's what they call it.",
              "Skills section: put the posting's required tools first and drop unrelated ones that take up space.",
              "Section order: for a technical role, Skills may belong above Experience; for a fresher, Projects above Education.",
            ],
          },
          {
            type: "example",
            label: "Summary tailored to a posting that stresses stakeholder management",
            before: "Business analyst with 5 years of experience in requirements gathering and process mapping.",
            after: "Business analyst with 5 years of experience leading discovery with operations, compliance and engineering teams, and turning their needs into requirements that shipped.",
          },
        ],
      },
      {
        heading: "What not to change",
        blocks: [
          {
            type: "p",
            text: "Titles, employers, dates and results should be identical in every version, and should match your LinkedIn profile. Recruiters compare them, and inconsistencies raise doubts that no amount of tailoring can fix.",
          },
        ],
      },
    ],
    relatedGuides: ["ats-friendly-resume", "write-professional-summary", "quantify-resume-achievements"],
    relatedExamples: ["business-analyst", "data-engineer", "sales-executive"],
    cta: { label: "Compare your resume with a job post", href: "/resume-keyword-checker" },
  },
  {
    slug: "resume-mistakes-to-avoid",
    title: "Resume Mistakes to Avoid",
    description:
      "Fourteen common resume mistakes in content, format and honesty that cost interviews, and what to do instead, with before-and-after examples.",
    published: "2026-12-04",
    updated: "2026-12-04",
    intro:
      "Recruiters reject most resumes for simple, fixable reasons: they can't quickly see what you've achieved, something looks careless, or a claim doesn't hold up. Here are fourteen of the most common, grouped by kind, with what to do instead.",
    takeaways: [
      "Replace duties with results: what changed because of your work.",
      "Proofread names, dates and figures — careless errors are read as carelessness.",
      "Keep personal details to what an employer needs to contact you.",
      "Never claim skills, titles or numbers you can't back up in an interview.",
    ],
    sections: [
      {
        heading: "Content mistakes",
        blocks: [
          {
            type: "list",
            items: [
              "Listing duties instead of achievements. \"Responsible for vendor payments\" describes the job; \"Cleared a 3-month vendor payment backlog in 5 weeks\" describes you.",
              "A vague objective. \"Seeking a challenging role in a reputed organisation\" tells a recruiter nothing. Write a two- or three-line summary of what you offer.",
              "Buzzwords without proof. \"Dynamic\", \"passionate\" and \"result-oriented\" are on most resumes; evidence is on few.",
              "Every skill you've ever touched. A long list dilutes your real strengths and invites questions you can't answer.",
              "No context for numbers. \"Managed ₹2 crore\" — of what, over what period, with what result?",
            ],
          },
          {
            type: "example",
            before: "Handled customer complaints and escalations.",
            after: "Resolved 60 support tickets a day with 94% customer satisfaction, and cut escalations by a third with a new refund checklist.",
          },
        ],
      },
      {
        heading: "Format mistakes",
        blocks: [
          {
            type: "list",
            items: [
              "Inconsistent dates and formatting, which make a resume look rushed.",
              "A heavily designed two-column template for job portals, where text may be read out of order.",
              "A photo, date of birth, father's name, religion or marital status — rarely needed and space you could use for evidence.",
              "Dense paragraphs instead of bullets. Recruiters scan; help them.",
              "A file named \"resume_final_v3.pdf\". Use your name and the role.",
            ],
          },
        ],
      },
      {
        heading: "Accuracy and honesty mistakes",
        blocks: [
          {
            type: "list",
            items: [
              "Typos in your name, email, phone number, employers or figures.",
              "Titles or dates that don't match your LinkedIn profile or experience letters.",
              "Inflated numbers or invented results. Background checks and interviews find them, and they end offers.",
              "Claiming a certification you're still preparing for. Write \"CFA Level II candidate (Aug 2026)\" instead.",
            ],
          },
          {
            type: "tip",
            text: "No exact figure? Say what changed in words — a backlog cleared, a process another team adopted — and keep guesses off the page.",
          },
        ],
      },
    ],
    relatedGuides: ["quantify-resume-achievements", "ats-friendly-resume", "explain-career-gap"],
    relatedExamples: ["fresher", "customer-support", "project-manager"],
    cta: { label: "Run a free ATS check", href: "/ats-resume-checker" },
  },
  {
    slug: "one-page-vs-two-page-resume",
    title: "One-Page vs Two-Page Resume: Which Should You Use?",
    metaTitle: "One-Page vs Two-Page Resume",
    description:
      "When a one-page resume is right, when two pages are better, and how to cut or expand your resume without losing what matters. Practical rules by career stage.",
    published: "2026-12-04",
    updated: "2026-12-04",
    intro:
      "There's no universal rule, but there is a sensible default: one page early in your career, up to two pages once you have more relevant experience than fits on one. What matters is not the page count but whether every line earns its place.",
    takeaways: [
      "Freshers and people with under about five years of experience: one page.",
      "Experienced professionals: two pages is normal; rarely more.",
      "Senior leaders and some academic or government roles may justify more detail.",
      "Cut by relevance and age, not by shrinking the font.",
    ],
    sections: [
      {
        heading: "When one page is right",
        blocks: [
          {
            type: "p",
            text: "If you're a student, a fresher or a few years into your career, one page is almost always enough. Recruiters screening early-career candidates look for a few strong signals — education, a relevant internship or project, core skills — and a single, well-organised page makes them easy to find. Two thin pages look padded.",
          },
        ],
      },
      {
        heading: "When two pages are better",
        blocks: [
          {
            type: "p",
            text: "Once you have several relevant roles, meaningful achievements in each and perhaps certifications or projects, forcing everything onto one page usually means cutting your best evidence or shrinking text until it's hard to read. Two pages are normal for experienced professionals, provided the first page stands on its own.",
          },
          {
            type: "tip",
            text: "Put your strongest, most relevant material on the first page. Many readers decide whether to turn the page from what they see there.",
          },
        ],
      },
      {
        heading: "How to cut a resume down",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Shorten older roles: anything more than about ten years old can be one line with title, employer and dates.",
              "Remove bullets that repeat the same skill or describe routine duties.",
              "Merge or drop sections that add little: hobbies, a long list of school marks, outdated certifications.",
              "Tighten wording: most bullets fit in one or two lines.",
              "Only then adjust margins and spacing — and never below a comfortable font size.",
            ],
          },
        ],
      },
      {
        heading: "How to fill a page honestly",
        blocks: [
          {
            type: "p",
            text: "If your resume looks thin, add evidence rather than words: a project with its outcome, a relevant course, a leadership role in a club, volunteering or freelance work. Avoid stretching bullets or adding generic skills to fill space.",
          },
        ],
      },
    ],
    relatedGuides: ["resume-mistakes-to-avoid", "resume-for-experienced-professionals", "fresher-resume-preparation"],
    relatedExamples: ["fresher", "engineering-manager", "data-architect"],
    cta: { label: "See resume templates", href: "/resume-templates" },
  },
];
