import type { ResumeExample } from "./types";

// All people, employers and figures are fictional and illustrative.
export const TRANSITION_EXAMPLES: ResumeExample[] = [
  {
    slug: "mba-fresher",
    category: "early-career",
    level: "fresher",
    title: "MBA Fresher Resume Example",
    shortTitle: "MBA fresher",
    role: "Management Trainee",
    sampleName: "Tanvi Bhatt",
    metaDescription:
      "MBA fresher resume example for final placements: summer internship, live projects, case competitions and skills, with summary and bullet examples and templates.",
    intro:
      "An MBA fresher resume is read in a few seconds during placements. Lead with your specialisation and summer internship, show results from live projects and competitions, and keep everything to one page.",
    summary:
      "MBA (Marketing) candidate graduating in 2027, with a summer internship in rural distribution at an FMCG company and a national case-competition win. Strong in market research, Excel modelling and presenting to senior leaders.",
    experience: {
      role: "Summer Intern — Sales and Distribution",
      company: "Example Foods Ltd.",
      location: "Indore",
      start: "Apr 2026",
      end: "Jun 2026",
      bullets: [
        "Surveyed 120 rural retailers across 3 districts to find why a new snack range wasn't being stocked.",
        "Recommended a smaller pack and a retailer margin change; a pilot in 40 outlets raised weekly sales by 18%.",
        "Presented findings to the regional sales head; the recommendation was extended to 2 more districts.",
      ],
    },
    previousExperience: {
      role: "Analyst",
      company: "Example IT Services Ltd.",
      location: "Pune",
      start: "Aug 2022",
      end: "Jun 2025",
      bullets: [
        "Prepared weekly delivery reports for a retail client's support team of 25.",
        "Automated a ticket-ageing report in Excel, saving the team lead 3 hours a week.",
      ],
    },
    projects: [
      {
        name: "National Marketing Case Competition — Winner",
        bullets: ["Led a team of 3 to first place among 180 teams with a go-to-market plan for an electric two-wheeler."],
      },
      {
        name: "Live project: pricing study for a D2C skincare brand",
        bullets: ["Analysed competitor pricing for 60 products and proposed bundle prices adopted in the brand's festive sale."],
      },
    ],
    skills: [
      { label: "Marketing", items: ["Market research", "Go-to-market strategy", "Consumer insights", "Sales and distribution"] },
      { label: "Analysis", items: ["Advanced Excel", "Financial modelling basics", "SPSS", "Power BI"] },
      { label: "Communication", items: ["PowerPoint storytelling", "Presenting to leadership", "Team leadership"] },
    ],
    education: { degree: "MBA", field: "Marketing", institution: "Example Institute of Management", end: "2027" },
    keywords: ["MBA", "management trainee", "summer internship", "market research", "go-to-market", "sales and distribution", "Excel", "case competition", "consumer insights", "presentation skills"],
    tips: [
      "Keep it to one page in your institute's format if it has one.",
      "Quantify your summer internship outcome.",
      "Include work experience before the MBA, even if unrelated.",
    ],
    templates: ["classic", "split-header", "dashed-divider"],
    guidance: [
      {
        heading: "The summer internship is your centrepiece",
        text: "Recruiters at final placements read your summer internship first. Describe the problem, what you did and the result, ideally with something the company adopted.",
      },
      {
        heading: "Pre-MBA experience counts",
        text: "Even unrelated work before your MBA shows maturity and workplace skills. Give it two bullets with results, and don't apologise for it.",
      },
      {
        heading: "Competitions and live projects",
        text: "Case competitions, live projects and leadership roles in clubs are evidence of initiative. Include rankings and the size of the field to give them weight.",
      },
    ],
    summaryExamples: [
      {
        label: "Marketing",
        text: "MBA (Marketing) candidate graduating in 2027, with a summer internship in rural distribution at an FMCG company and a national case-competition win. Strong in market research and presenting to senior leaders.",
      },
      {
        label: "Finance",
        text: "MBA (Finance) candidate with a summer internship in corporate banking, where I built credit notes for 6 mid-market borrowers. Two years of prior experience as a business analyst; CFA Level I cleared.",
      },
    ],
    bulletExamples: [
      {
        before: "Did a project on rural distribution.",
        after: "Surveyed 120 rural retailers across 3 districts to find why a new snack range wasn't being stocked.",
      },
      {
        before: "Gave recommendations to the company.",
        after: "Recommended a smaller pack and margin change; a 40-outlet pilot raised weekly sales by 18%.",
      },
      {
        before: "Participated in case competitions.",
        after: "Led a team of 3 to first place among 180 teams in a national marketing case competition.",
      },
    ],
    mistakes: [
      "More than one page during placements.",
      "Listing every course and certificate instead of your best evidence.",
      "Leaving out pre-MBA work because it feels unrelated.",
      "Claiming results from a group project as solely yours.",
    ],
    related: ["fresher", "business-analyst", "financial-analyst"],
  },
  {
    slug: "engineering-fresher",
    category: "early-career",
    level: "fresher",
    title: "Engineering Fresher Resume Example",
    shortTitle: "Engineering fresher",
    role: "Graduate Engineer Trainee",
    sampleName: "Aditya Kumar",
    metaDescription:
      "Engineering fresher resume example for B.Tech and B.E. graduates: projects, internships, skills and achievements for campus placements and off-campus jobs.",
    intro:
      "As an engineering fresher, your projects and internship are your experience. Show what you built, the tools you used and what it achieved, and make your core skills easy to confirm in seconds.",
    summary:
      "B.Tech Computer Science graduate (2026, CGPA 8.4) with a software internship at a fintech start-up and two full-stack projects in production use. Strong in Java, data structures and SQL; 400+ problems solved on coding platforms.",
    experience: {
      role: "Software Engineering Intern",
      company: "Example Fintech Start-up",
      location: "Bengaluru",
      start: "Jan 2026",
      end: "Jun 2026",
      bullets: [
        "Built an internal admin page in React and Spring Boot that support agents use to resolve 200 refund requests a week.",
        "Wrote 45 unit tests for the payouts service, finding 2 rounding bugs before release.",
        "Presented my work at the company's demo day to 60 engineers.",
      ],
    },
    projects: [
      {
        name: "Campus canteen ordering app",
        bullets: [
          "Built with Flutter and Firebase; used by about 800 students to pre-order meals, cutting queue times at lunch.",
          "Added order analytics that helped the canteen reduce food waste on slow days.",
        ],
      },
      {
        name: "Final-year project: crop-disease detection",
        bullets: ["Trained an image classifier on 12,000 leaf photos with 91% accuracy and deployed it as a simple web app for a local farmers' group."],
      },
    ],
    certifications: [{ name: "Oracle Certified Associate, Java SE Programmer", issuer: "Oracle", year: "2025" }],
    skills: [
      { label: "Programming", items: ["Java", "Python", "JavaScript", "SQL", "Data structures and algorithms"] },
      { label: "Frameworks", items: ["Spring Boot", "React", "Flutter", "Firebase"] },
      { label: "Tools", items: ["Git", "Linux", "Postman", "MySQL"] },
    ],
    education: { degree: "B.Tech", field: "Computer Science and Engineering", institution: "Example Institute of Technology", end: "2026" },
    keywords: ["fresher", "B.Tech", "Java", "Python", "SQL", "data structures", "internship", "projects", "Spring Boot", "React"],
    tips: [
      "Put projects above skills; they're your evidence.",
      "Include CGPA if it's above your target companies' cut-off.",
      "Link GitHub only if the projects are finished and documented.",
    ],
    templates: ["classic", "skill-tags", "underline-accent"],
    guidance: [
      {
        heading: "Projects are your experience",
        text: "Choose two or three projects that show different skills and describe them like work: what it does, your part, the stack, and who used it or what it achieved. A project with real users beats three tutorials.",
      },
      {
        heading: "Make skills checkable",
        text: "Campus recruiters and online assessments check core skills quickly. Group your languages, frameworks and tools, and keep the list to what you'd be comfortable being tested on.",
      },
      {
        heading: "For non-CS branches",
        text: "Mechanical, civil and electrical graduates can use the same structure: core-branch projects, internships, software tools (AutoCAD, SolidWorks, MATLAB) and any coding you've done if you're applying to IT roles.",
      },
    ],
    summaryExamples: [
      {
        label: "Computer science",
        text: "B.Tech Computer Science graduate (2026, CGPA 8.4) with a fintech internship and two full-stack projects in use. Strong in Java, data structures and SQL.",
      },
      {
        label: "Mechanical engineering",
        text: "B.E. Mechanical graduate (2026) with a 6-month internship in production planning at an auto-components plant and a final-year project on fixture design in SolidWorks.",
      },
    ],
    bulletExamples: [
      {
        before: "Made a canteen app.",
        after: "Built a Flutter and Firebase ordering app used by about 800 students to pre-order meals.",
      },
      {
        before: "Did an internship in software development.",
        after: "Built an admin page in React and Spring Boot that support agents use for 200 refunds a week.",
      },
      {
        before: "Wrote test cases.",
        after: "Wrote 45 unit tests for the payouts service, finding 2 rounding bugs before release.",
      },
    ],
    mistakes: [
      "Listing every language from your syllabus, including ones you haven't used since the first year.",
      "Tutorial projects described as if they were original products.",
      "Including school marks and personal details that take up space.",
      "Two pages for a fresher resume.",
    ],
    related: ["fresher", "software-engineer", "python-developer"],
  },
  {
    slug: "career-change",
    category: "career-change",
    level: "experienced",
    title: "Career Change Resume Example",
    shortTitle: "Career change",
    role: "Instructional Designer",
    sampleName: "Shalini Menon",
    metaDescription:
      "Career change resume example: a teacher moving into instructional design, with transferable skills, retraining, a portfolio and a summary explaining the move.",
    intro:
      "When you change careers, your resume has to answer one question quickly: why should someone hire you for work you haven't done under this title? Lead with the target role, show transferable results, and prove you've already started.",
    summary:
      "Former high-school science teacher moving into instructional design, with 8 years of designing lessons for mixed-ability learners. Certified in instructional design, with a portfolio of 3 e-learning modules built in Articulate Storyline.",
    experience: {
      role: "Freelance Instructional Designer",
      company: "Self-employed",
      location: "Kochi",
      start: "Sep 2025",
      bullets: [
        "Designed a 45-minute compliance e-learning module for a 300-employee logistics company in Articulate Storyline.",
        "Rewrote a software company's onboarding course using scenario-based learning; quiz pass rates rose from 64% to 88%.",
        "Built storyboards, scripts and assessments with subject-matter experts in 2 review cycles.",
      ],
    },
    previousExperience: {
      role: "Science Teacher (Classes 9–12)",
      company: "Example International School",
      location: "Kochi",
      start: "Jun 2017",
      end: "Aug 2025",
      bullets: [
        "Designed lesson plans and assessments for 150 students a year across physics and chemistry.",
        "Created a blended-learning unit with videos and online quizzes that other teachers in the department adopted.",
        "Trained 12 colleagues on Google Classroom when the school moved online.",
      ],
    },
    projects: [
      {
        name: "Portfolio: three e-learning modules",
        bullets: ["Workplace safety, customer data privacy and a product onboarding course, each with storyboard and SCORM build."],
      },
    ],
    certifications: [{ name: "Professional Certificate in Instructional Design", issuer: "Example Learning Institute", year: "2025" }],
    skills: [
      { label: "Learning design", items: ["Instructional design", "ADDIE", "Storyboarding", "Assessment design", "Scenario-based learning"] },
      { label: "Tools", items: ["Articulate Storyline", "Articulate Rise", "Canva", "Camtasia", "SCORM"] },
      { label: "Transferable", items: ["Facilitation", "Stakeholder communication", "Content writing", "Learner analysis"] },
    ],
    education: { degree: "M.Sc., B.Ed.", field: "Physics", institution: "Example University", end: "2017" },
    keywords: ["instructional design", "e-learning", "Articulate Storyline", "ADDIE", "storyboarding", "learning and development", "assessment design", "SCORM", "training", "content development"],
    tips: [
      "Put your target role in the headline, not your old title.",
      "Show recent work in the new field, even freelance or volunteer.",
      "Translate old achievements into the new field's language.",
    ],
    templates: ["minimal", "underline-accent", "soft-card"],
    guidance: [
      {
        heading: "Lead with where you're going",
        text: "Your headline and summary should name the role you want, then connect your background to it in one sentence. A reader should never have to guess why a teacher is applying for a design role.",
      },
      {
        heading: "Show you've already started",
        text: "A course, a certification, freelance or volunteer work and a portfolio all show commitment. Put recent work in the new field above your previous career, even if it's smaller.",
      },
      {
        heading: "Translate, don't repeat",
        text: "Rewrite your old achievements in the language of the new field. \"Designed assessments for 150 students\" becomes evidence of learner analysis and assessment design.",
      },
    ],
    summaryExamples: [
      {
        label: "Teacher to instructional design",
        text: "Former science teacher moving into instructional design, with 8 years of designing lessons for mixed-ability learners. Certified in instructional design, with a portfolio of 3 e-learning modules.",
      },
      {
        label: "Engineer to product management",
        text: "Software engineer of 6 years moving into product management, having run discovery and written specs for 3 features alongside my engineering work. Completed a product management certificate in 2025.",
      },
    ],
    bulletExamples: [
      {
        before: "Taught science to high school students.",
        after: "Designed lessons and assessments for 150 learners a year with different abilities and goals.",
      },
      {
        before: "Made some e-learning courses.",
        after: "Rewrote an onboarding course with scenario-based learning; quiz pass rates rose from 64% to 88%.",
      },
      {
        before: "Helped teachers with technology.",
        after: "Trained 12 colleagues on Google Classroom during the school's move online.",
      },
    ],
    mistakes: [
      "Keeping your old job title as the headline.",
      "Listing old duties in the old field's jargon.",
      "No evidence of training or work in the new field.",
      "Apologising for the change instead of explaining what you bring.",
    ],
    related: ["career-gap", "teacher", "project-manager"],
  },
  {
    slug: "career-gap",
    category: "career-change",
    level: "experienced",
    title: "Returning After a Career Break: Resume Example",
    shortTitle: "Returning after a break",
    role: "Marketing Manager",
    sampleName: "Farah Siddiqui",
    metaDescription:
      "Resume example for professionals returning after a career break: how to show the gap honestly, keep skills current and lead with your strongest experience.",
    intro:
      "A career break is common and increasingly understood. Name it briefly and honestly, show how you've kept your skills current, and let your earlier achievements carry the resume.",
    summary:
      "Marketing manager with 7 years of experience in B2B technology marketing, returning after a 3-year career break for family care. Led demand generation that sourced 40% of a SaaS company's pipeline; recently certified in GA4 and marketing automation.",
    experience: {
      role: "Career break — family care",
      company: "Planned break",
      location: "Hyderabad",
      start: "Jun 2023",
      end: "Sep 2026",
      bullets: [
        "Completed Google Analytics 4 and HubSpot Marketing Hub certifications in 2026.",
        "Volunteered as communications lead for a local school's fundraising drive, raising ₹6 lakh through email and social campaigns.",
      ],
    },
    previousExperience: {
      role: "Marketing Manager — Demand Generation",
      company: "Example SaaS Pvt. Ltd.",
      location: "Hyderabad",
      start: "Apr 2019",
      end: "May 2023",
      bullets: [
        "Led a team of 4 running webinars, paid search and email programmes that sourced 40% of the sales pipeline.",
        "Cut cost per qualified lead by 35% by moving budget from broad display ads to account-based campaigns.",
        "Launched the company's customer-story programme: 18 published case studies used in sales conversations.",
      ],
    },
    certifications: [
      { name: "Google Analytics Certification", issuer: "Google", year: "2026" },
      { name: "HubSpot Marketing Hub Software Certification", issuer: "HubSpot Academy", year: "2026" },
    ],
    skills: [
      { label: "Marketing", items: ["Demand generation", "Account-based marketing", "Content marketing", "Email marketing", "Webinars"] },
      { label: "Tools", items: ["HubSpot", "Google Analytics 4", "Google Ads", "LinkedIn Campaign Manager", "Salesforce"] },
      { label: "Leadership", items: ["Team management", "Budget ownership", "Sales alignment"] },
    ],
    education: { degree: "MBA", field: "Marketing", institution: "Example Business School", end: "2016" },
    keywords: ["marketing manager", "demand generation", "B2B marketing", "account-based marketing", "HubSpot", "Google Analytics", "lead generation", "content marketing", "career break", "returnship"],
    tips: [
      "Name the break in one line; no long explanations.",
      "Show recent learning or volunteer work during or after the break.",
      "Consider returnship programmes, which many large employers run.",
    ],
    templates: ["minimal", "contact-bar", "timeline"],
    guidance: [
      {
        heading: "Name the gap, briefly",
        text: "A dated entry such as \"Career break — family care\" answers the question before it's asked. You don't owe more detail on paper; save it for the interview, where a calm one-sentence explanation is enough.",
      },
      {
        heading: "Show you're current",
        text: "Recent certifications, courses, volunteer work or freelance projects show your skills haven't stood still. Put them under the break entry or in a dated certifications section.",
      },
      {
        heading: "Let your best work lead",
        text: "Your summary should start with the professional you were and are, not the gap. Strong earlier results remain strong evidence.",
      },
    ],
    summaryExamples: [
      {
        label: "Marketing returner",
        text: "Marketing manager with 7 years in B2B technology marketing, returning after a 3-year career break for family care. Led demand generation that sourced 40% of pipeline; recently certified in GA4 and HubSpot.",
      },
      {
        label: "Software returner",
        text: "Software tester with 5 years of experience in banking applications, returning after a 2-year break. Completed a test-automation course in Selenium and Java during the break and built a sample framework on GitHub.",
      },
    ],
    bulletExamples: [
      {
        before: "Took a break for personal reasons.",
        after: "Career break — family care (Jun 2023 – Sep 2026); completed GA4 and HubSpot certifications in 2026.",
      },
      {
        before: "Did some volunteer work.",
        after: "Led communications for a school fundraising drive, raising ₹6 lakh through email and social campaigns.",
      },
      {
        before: "Handled lead generation.",
        after: "Led a team of 4 whose webinar, search and email programmes sourced 40% of the sales pipeline.",
      },
    ],
    mistakes: [
      "Hiding the gap by removing months from dates; it reads as evasive.",
      "Long personal explanations on the resume.",
      "Out-of-date tool names that show the break (for example, Universal Analytics).",
      "Underselling your experience because of the time away.",
    ],
    related: ["career-change", "digital-marketing", "nurse"],
  },
];
