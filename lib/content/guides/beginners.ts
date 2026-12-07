import type { Guide } from "./types";

// Guides for people writing a resume for the first time, often outside IT,
// who may not use AI tools at all.
export const BEGINNER_GUIDES: Guide[] = [
  {
    slug: "write-resume-without-ai",
    title: "How to Write a Resume Without AI: A Simple Guide for Every Profession",
    metaTitle: "How to Create a Resume Without AI (Any Profession)",
    description:
      "A step-by-step resume format for engineers, teachers, nurses, accountants, sales staff, tradespeople and freshers: what to write in each section, with no AI or prompts needed.",
    published: "2026-12-06",
    updated: "2026-12-06",
    intro:
      "You don't need AI, a design tool or a professional writer to make a good resume. A recruiter wants to know four things: what you do, where you've done it, how well, and what qualifies you. This guide walks through each section in plain language, with the same format working for a site engineer, a teacher, a nurse or a fresh graduate. If you'd rather not start from a blank page, start from a resume example for your profession and change it to your own details.",
    takeaways: [
      "Use a simple order: contact details, summary, experience, education, skills, then certifications.",
      "Write short lines that start with an action word, and add a number where you honestly can.",
      "Use the words from the job advert for skills you really have.",
      "Starting from an example for your profession saves time, but every detail must end up being yours.",
      "AI can help polish wording, but it is optional; it can't know your achievements unless you tell it.",
    ],
    sections: [
      {
        heading: "The resume format that works for most jobs",
        blocks: [
          {
            type: "p",
            text: "Whatever your field, a clear one- or two-page resume in this order is accepted almost everywhere, including by applicant tracking systems that read resumes automatically:",
          },
          {
            type: "list",
            ordered: true,
            items: [
              "Contact details: name, phone, email, city. A LinkedIn link if you use it.",
              "Professional summary: two or three sentences about who you are professionally.",
              "Work experience: your jobs, most recent first.",
              "Education: your highest qualification first.",
              "Skills: grouped, so they are quick to scan.",
              "Certifications, licences and training, if you have them.",
            ],
          },
          {
            type: "tip",
            text: "Freshers can move Education and Projects above Experience, because those are their strongest sections.",
          },
          {
            type: "p",
            text: "You don't need a photo, date of birth, religion, marital status or your parents' names. Employers in India still sometimes ask for these on application forms, but they don't belong on a modern resume.",
          },
        ],
      },
      {
        heading: "Write your summary in three sentences",
        blocks: [
          {
            type: "p",
            text: "The summary is the first thing a recruiter reads. Answer three questions: what is your job and experience, what are you good at, and what is one result you're proud of?",
          },
          {
            type: "example",
            label: "Teacher",
            before: "Hardworking and dedicated teacher seeking a challenging position.",
            after: "Mathematics teacher with 6 years of experience teaching Classes 8–10 (CBSE). Known for clear explanations and regular practice tests; my Class 10 students' average rose from 68% to 79% over two years.",
          },
          {
            type: "example",
            label: "Site engineer",
            before: "Civil engineer with good knowledge of construction.",
            after: "Civil engineer with 5 years on residential projects up to G+14. Handles RCC works, quantities and subcontractors on site, and recovered a 3-week delay on my last project.",
          },
        ],
      },
      {
        heading: "Describe your experience as results, not duties",
        blocks: [
          {
            type: "p",
            text: "For each job, write three to five short lines. Start each line with an action word such as managed, built, trained, reduced, sold, treated or prepared. Then say what changed because of your work.",
          },
          {
            type: "list",
            items: [
              "How many: patients, students, customers, machines, shipments, accounts.",
              "How much: rupees saved or earned, budget handled, sales against target.",
              "How fast or how well: time saved, error rate, test results, complaints reduced.",
              "Who with: team size you led, departments or contractors you coordinated.",
            ],
          },
          {
            type: "example",
            label: "Nurse",
            before: "Responsible for patient care in the ward.",
            after: "Cared for 8–10 patients per shift on a 30-bed medical ward, with zero medication errors in the last audit year.",
          },
          {
            type: "tip",
            text: "If you don't have an exact number, describe the outcome honestly instead (\"handed over on the revised date\"). Never invent figures; interviewers ask about them.",
          },
        ],
      },
      {
        heading: "Education, skills and certifications",
        blocks: [
          {
            type: "list",
            items: [
              "Education: degree or diploma, subject, institution and year. Add marks or a final-year project if you are a fresher.",
              "Skills: group them, for example \"Technical\", \"Software\" and \"People skills\". Use the job advert's words where they are true for you.",
              "Certifications and licences: exact name, issuing body and year. Registrations such as nursing, pharmacy or electrical licences matter a lot in those jobs, so put them where they are easy to find.",
            ],
          },
        ],
      },
      {
        heading: "Start from an example for your profession",
        blocks: [
          {
            type: "p",
            text: "The hardest part of a resume is the blank page. A resume example written for your profession shows you what to include and how it should sound. On MiResumeBuilder you can open an example in the editor, then replace the sample name, employers and figures with your own. The editor marks any sample text you haven't changed yet and asks you to confirm your resume is accurate before you download it.",
          },
          {
            type: "p",
            text: "Opening and editing an example is free and doesn't use AI. If you later want help rewording a line, the AI assistant is optional and only rephrases what you've written.",
          },
        ],
      },
      {
        heading: "A final check before you send it",
        blocks: [
          {
            type: "list",
            items: [
              "Every name, date, employer and number is yours and correct.",
              "Your phone number and email work, and the email looks professional.",
              "No spelling mistakes: read it aloud, or ask someone to read it.",
              "It fits on one page (freshers) or two pages (experienced).",
              "You download it as a PDF unless the employer asks for Word.",
            ],
          },
        ],
      },
    ],
    relatedGuides: ["write-professional-summary", "quantify-resume-achievements", "fresher-resume-preparation"],
    relatedExamples: ["civil-engineer", "teacher", "nurse", "accountant", "fresher"],
    cta: { label: "Find a resume for my profession", href: "/resume-examples" },
  },
];
