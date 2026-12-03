import type { Guide } from "./types";

export const WRITING_GUIDES: Guide[] = [
  {
    slug: "write-professional-summary",
    title: "How to Write a Professional Summary for Your Resume",
    metaTitle: "How to Write a Resume Summary (With Examples)",
    description:
      "A simple formula for a resume summary that recruiters actually read, with examples for freshers, experienced professionals, career changers and senior leaders.",
    published: "2026-12-04",
    updated: "2026-12-04",
    intro:
      "The summary is the first thing a recruiter reads and often the only thing they read before deciding whether to continue. In two to four sentences it should say who you are professionally, what you're good at, and one piece of evidence — in words that fit the job you want.",
    takeaways: [
      "Two to four sentences, roughly 40–80 words.",
      "Formula: role and level, years and field, top strengths, one proof point.",
      "Write it last, after your experience section, so you can pick your best evidence.",
      "Tailor the first sentence to each job; avoid adjectives you can't prove.",
    ],
    sections: [
      {
        heading: "A formula that works",
        blocks: [
          {
            type: "list",
            ordered: true,
            items: [
              "Who you are: your role or target role and level — \"Data engineer\", \"Final-year B.Com student\", \"Marketing manager\".",
              "Your experience: years and the field or industry — \"with 4 years in consumer fintech\".",
              "Your strengths: two or three skills the job asks for — \"building streaming pipelines with Spark and Kafka\".",
              "Your proof: one result already on your resume — \"cut reporting lag from 2 days to 2 hours\".",
            ],
          },
          {
            type: "tip",
            text: "Write the summary after the rest of your resume. Then you can choose the strongest proof point instead of inventing one.",
          },
        ],
      },
      {
        heading: "Examples by career stage",
        blocks: [
          {
            type: "example",
            label: "Fresher",
            before: "Hard-working and passionate fresher seeking a challenging opportunity to grow my skills.",
            after: "B.Tech Computer Science graduate (2026) with a fintech internship and two full-stack projects in use by students. Strong in Java, SQL and data structures.",
          },
          {
            type: "example",
            label: "Experienced professional",
            before: "Experienced accountant with excellent knowledge of accounting and taxation.",
            after: "Accountant (M.Com) with 5 years in GST and TDS compliance and month-end closing for a ₹50 crore manufacturer. Closes books in 5 working days with no late filings in 4 years.",
          },
          {
            type: "example",
            label: "Career changer",
            before: "Teacher looking to switch to corporate training.",
            after: "Former science teacher moving into instructional design, with 8 years of designing lessons for mixed-ability learners and a portfolio of 3 e-learning modules built in Storyline.",
          },
          {
            type: "p",
            text: "Figures in these examples are illustrative. Use your own, or describe a result without a number if you don't have an exact one.",
          },
        ],
      },
      {
        heading: "Summary, objective or profile?",
        blocks: [
          {
            type: "p",
            text: "An objective says what you want; a summary says what you offer. Employers care about the second. The only time an objective-style line helps is when the target role isn't obvious from your history — and even then, make it one clause inside a summary: \"…moving into product management\".",
          },
        ],
      },
      {
        heading: "Common summary mistakes",
        blocks: [
          {
            type: "list",
            items: [
              "Strings of adjectives: dynamic, passionate, detail-oriented.",
              "Writing in the first person with \"I am…\" — it's fine to drop the pronoun.",
              "A paragraph longer than five lines.",
              "Claims that appear nowhere else on the resume.",
            ],
          },
        ],
      },
    ],
    relatedGuides: ["tailor-resume-to-job-description", "quantify-resume-achievements", "resume-for-experienced-professionals"],
    relatedExamples: ["accountant", "career-change", "engineering-fresher"],
    cta: { label: "Write your summary in the builder", href: "/resume-builder" },
  },
  {
    slug: "quantify-resume-achievements",
    title: "How to Quantify Achievements on Your Resume",
    metaTitle: "How to Quantify Resume Achievements",
    description:
      "How to add numbers to resume bullets when you think you have none: where to find figures, what to measure in any role and how to stay accurate.",
    published: "2026-12-04",
    updated: "2026-12-04",
    intro:
      "Numbers make achievements concrete. \"Improved the process\" could mean anything; \"cut processing time from 4 days to 1\" can be pictured, compared and remembered. Most people have more numbers than they think — and where they don't, there are honest ways to show impact without them.",
    takeaways: [
      "Measure scale (how much), change (before and after) and frequency (how often).",
      "Look for figures in reports, reviews, dashboards, targets and emails.",
      "Use honest ranges or approximations (\"about\", \"over\") when you can't be exact.",
      "Never invent a number. Describe the outcome in words instead.",
    ],
    sections: [
      {
        heading: "Three kinds of numbers",
        blocks: [
          {
            type: "list",
            items: [
              "Scale — how big was it? Customers served, budget managed, team size, data volume, number of stores or accounts.",
              "Change — what moved? Time saved, errors reduced, revenue grown, cost cut, scores improved. Before and after is the strongest form.",
              "Frequency — how often? Reports a week, tickets a day, releases a month, audits a year.",
            ],
          },
          {
            type: "example",
            label: "Adding scale and change",
            before: "Prepared monthly MIS reports.",
            after: "Automated the monthly management report for 4 business units, cutting preparation from 4 days to 1.",
          },
        ],
      },
      {
        heading: "Where to find your numbers",
        blocks: [
          {
            type: "list",
            items: [
              "Performance reviews and appraisal forms.",
              "Targets and incentive statements, for sales and service roles.",
              "Dashboards, reports and tickets you worked on.",
              "Emails thanking you for a result, or announcing a launch.",
              "Your own estimates of volume: how many per day, week or month.",
            ],
          },
          {
            type: "tip",
            text: "Keep a simple running list of results as they happen. It makes your next resume — and your next appraisal — much easier.",
          },
        ],
      },
      {
        heading: "Ideas for roles that seem hard to measure",
        blocks: [
          {
            type: "list",
            items: [
              "Teaching: class sizes, pass rates, board-exam averages, competition qualifiers.",
              "HR: positions closed, time-to-hire, offer acceptance, attrition.",
              "Operations: turnaround time, backlog cleared, error rates, cost per unit.",
              "Support: tickets per day, satisfaction scores, first-response time.",
              "Engineering: users, latency, uptime, incidents, deployment frequency.",
            ],
          },
        ],
      },
      {
        heading: "Staying accurate",
        blocks: [
          {
            type: "p",
            text: "Use approximations you could defend: \"about 200 a week\", \"over 40%\", \"roughly a third\". If a number is confidential, use a percentage or a relative description. If you genuinely don't know, describe the outcome — \"adopted by two other teams\", \"used for the annual plan\" — rather than guessing. Interviewers will ask how you measured it.",
          },
          {
            type: "example",
            label: "An honest outcome without a figure",
            before: "Improved the onboarding process.",
            after: "Rewrote the onboarding checklist that the operations team now uses for every new client.",
          },
        ],
      },
    ],
    relatedGuides: ["resume-mistakes-to-avoid", "write-professional-summary", "resume-for-experienced-professionals"],
    relatedExamples: ["sales-executive", "teacher", "financial-analyst"],
    cta: { label: "Improve your bullets in the builder", href: "/resume-builder" },
  },
  {
    slug: "explain-career-gap",
    title: "How to Explain a Career Gap on Your Resume",
    metaTitle: "How to Explain a Career Gap on a Resume",
    description:
      "How to show a career break on your resume honestly — for caregiving, health, study, relocation or a job search — and how to discuss it in interviews.",
    published: "2026-12-04",
    updated: "2026-12-04",
    intro:
      "Career breaks are common: caring for children or parents, health, further study, relocation, a long job search. Employers increasingly understand them, and many run return-to-work programmes. The best approach is to be brief and honest on paper, show that your skills are current, and keep the focus on what you bring.",
    takeaways: [
      "Name the gap in one dated line; you don't owe details on the resume.",
      "Show recent learning, volunteering or freelance work if you have it.",
      "Never hide a gap by changing dates — it looks worse when discovered.",
      "Prepare one calm sentence for interviews, then move on to your strengths.",
    ],
    sections: [
      {
        heading: "Show it, briefly",
        blocks: [
          {
            type: "p",
            text: "For a gap of more than a few months, add a dated entry in your experience section, such as \"Career break — family care, Jun 2023 – Sep 2026\". It answers the question before a recruiter asks it and stops them guessing. Shorter gaps between jobs often need nothing at all, especially if you show years rather than months.",
          },
          {
            type: "example",
            label: "A career break entry",
            before: "(Two-and-a-half years missing between roles, no explanation)",
            after: "Career break — family care (Jun 2023 – Sep 2026). Completed Google Analytics 4 and HubSpot certifications; led communications for a school fundraising drive.",
          },
        ],
      },
      {
        heading: "Common reasons and how to word them",
        blocks: [
          {
            type: "list",
            items: [
              "Caregiving: \"Career break — family care\" or \"— parental leave\".",
              "Health: \"Career break — health (fully recovered)\" or simply \"Planned career break\". You don't have to give medical details.",
              "Study: name the course or qualification as education or as the break entry.",
              "Relocation: \"Relocation to Pune; job search\" — short and factual.",
              "Layoff and job search: state your last role's end date honestly, and show what you did meanwhile.",
            ],
          },
        ],
      },
      {
        heading: "Show that you're current",
        blocks: [
          {
            type: "p",
            text: "Recent certifications, courses, freelance projects or volunteer work show your skills haven't stood still. Put them under the career break entry or in a dated Certifications section. Update tool names too: an old version of a tool can quietly signal how long you've been away.",
          },
        ],
      },
      {
        heading: "In the interview",
        blocks: [
          {
            type: "p",
            text: "Prepare one or two sentences: the reason, that it's resolved or planned, and why you're ready now. Then return to your experience. Interviewers mostly want to know that you're committed and up to date, not the details of your personal life.",
          },
          {
            type: "tip",
            text: "Many large employers in India run returnship programmes for people coming back after a break. They're worth searching for alongside regular roles.",
          },
        ],
      },
    ],
    relatedGuides: ["write-professional-summary", "resume-mistakes-to-avoid", "resume-for-experienced-professionals"],
    relatedExamples: ["career-gap", "career-change", "nurse"],
    cta: { label: "See the career break resume example", href: "/resume-examples/career-gap" },
  },
];
