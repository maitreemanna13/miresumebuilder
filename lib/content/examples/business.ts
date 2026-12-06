import type { ResumeExample } from "./types";

// All people, employers and figures are fictional and illustrative.
export const BUSINESS_EXAMPLES: ResumeExample[] = [
  {
    slug: "business-analyst",
    category: "business",
    level: "experienced",
    title: "Business Analyst Resume Example",
    shortTitle: "Business analyst",
    role: "Business Analyst",
    sampleName: "Nikhil Saxena",
    metaDescription:
      "Business analyst resume example with requirements, process mapping, SQL and stakeholder management, plus summary and bullet examples and templates.",
    intro:
      "Business analysts are hired to turn unclear problems into clear, deliverable requirements — and to make sure the result solves the problem. Show the problems you've framed, the requirements you've written and the outcomes after go-live.",
    summary:
      "Business analyst with 5 years of experience in banking operations and digital lending. Writes clear requirements and process maps, works fluently with SQL and Jira, and has delivered 8 projects from discovery to go-live.",
    experience: {
      role: "Business Analyst",
      company: "Example Finance Technology Pvt. Ltd.",
      location: "Pune",
      start: "Apr 2022",
      bullets: [
        "Led discovery for a loan-onboarding redesign: 30 user interviews, current-state process maps and 85 user stories in Jira.",
        "The redesigned journey cut average onboarding time from 4 days to 1 and reduced drop-offs by 22%.",
        "Wrote SQL queries to size problems before projects began, which stopped one low-value project and saved a quarter of team effort.",
        "Facilitated sprint reviews and user-acceptance testing with operations, compliance and engineering.",
      ],
    },
    previousExperience: {
      role: "Operations Analyst",
      company: "Example Bank Ltd.",
      location: "Mumbai",
      start: "Jul 2020",
      end: "Mar 2022",
      bullets: [
        "Mapped the account-opening process across 4 teams and identified 6 manual hand-offs to automate.",
        "Built weekly service-level reports in Excel for the operations head.",
      ],
    },
    skills: [
      { label: "Analysis", items: ["Requirements gathering", "User stories", "Process mapping (BPMN)", "Gap analysis", "UAT"] },
      { label: "Tools", items: ["Jira", "Confluence", "SQL", "Excel", "Power BI", "Figma (reviewing)"] },
      { label: "Ways of working", items: ["Agile/Scrum", "Stakeholder management", "Workshop facilitation"] },
    ],
    education: { degree: "MBA", field: "Operations", institution: "Example School of Management", end: "2020" },
    keywords: ["business analyst", "requirements gathering", "user stories", "process mapping", "stakeholder management", "SQL", "Jira", "UAT", "agile", "gap analysis"],
    tips: [
      "Show outcomes after go-live, not just documents produced.",
      "Mention the domain you know: banking, insurance, retail, healthcare.",
      "SQL and data skills set BAs apart; include them if you have them.",
    ],
    templates: ["classic", "split-header", "minimal"],
    guidance: [
      {
        heading: "Outcomes, not artefacts",
        text: "BRDs, user stories and process maps are means, not ends. For each project, give the result after go-live — time saved, errors reduced, revenue gained — so readers see the value of your analysis.",
      },
      {
        heading: "Domain knowledge sells",
        text: "Business analysts are often hired for what they know about a domain: lending, insurance claims, supply chain, healthcare. Make your domain obvious in the summary and in your role descriptions.",
      },
      {
        heading: "Data literacy is a differentiator",
        text: "BAs who can query data themselves size problems faster and win arguments with evidence. If you use SQL or build dashboards, show it with an example.",
      },
    ],
    summaryExamples: [
      {
        label: "Fintech BA",
        text: "Business analyst with 5 years of experience in banking operations and digital lending. Writes clear requirements and process maps, uses SQL and Jira daily, and has delivered 8 projects from discovery to go-live.",
      },
      {
        label: "IT services BA",
        text: "Business analyst with 3 years of experience gathering requirements for insurance clients at an IT services company, bridging client teams and offshore developers through 4 releases.",
      },
    ],
    bulletExamples: [
      {
        before: "Gathered requirements from stakeholders.",
        after: "Led discovery for a loan-onboarding redesign: 30 interviews, process maps and 85 user stories.",
      },
      {
        before: "Worked on process improvement.",
        after: "The redesigned journey cut onboarding from 4 days to 1 and reduced drop-offs by 22%.",
      },
      {
        before: "Did data analysis.",
        after: "Sized problems with SQL before projects began, stopping one low-value project and saving a quarter of team effort.",
      },
    ],
    mistakes: [
      "Listing documents (BRD, FRD, SRS) as achievements.",
      "No domain mentioned, so you look interchangeable.",
      "\"Liaised with stakeholders\" in every bullet with no outcome.",
      "Calling yourself a product manager or Scrum Master without having done the role.",
    ],
    related: ["project-manager", "data-analyst", "mba-fresher"],
  },
  {
    slug: "project-manager",
    category: "business",
    level: "senior",
    title: "Project Manager Resume Example",
    shortTitle: "Project manager",
    role: "Project Manager",
    sampleName: "Ritu Chawla",
    metaDescription:
      "Project manager resume example with delivery, budgets, risk and stakeholder management, plus PMP and agile, summary and bullet examples and templates.",
    intro:
      "Project managers are judged on delivery: scope, time, budget and quality. Show the size of what you ran — budget, team, duration — and how it ended, including the problems you handled along the way.",
    summary:
      "Project manager (PMP) with 9 years of experience delivering IT and operations projects for a retail group. Has run programmes of up to ₹12 crore and 40 people, with 11 of 12 projects delivered on time and within budget.",
    experience: {
      role: "Senior Project Manager",
      company: "Example Retail Group",
      location: "Bengaluru",
      start: "Jun 2021",
      bullets: [
        "Delivered a ₹12 crore point-of-sale replacement across 260 stores in 9 months, 3% under budget.",
        "Ran a team of 40 across 3 vendors and 2 internal departments, with weekly steering reports to the COO.",
        "Introduced a risk register and stage gates that caught a vendor data-migration gap 6 weeks before cut-over.",
        "Moved two internal teams from waterfall to Scrum, shortening release cycles from quarterly to fortnightly.",
      ],
    },
    previousExperience: {
      role: "Project Manager",
      company: "Example Logistics Ltd.",
      location: "Chennai",
      start: "Apr 2017",
      end: "May 2021",
      bullets: [
        "Delivered 6 warehouse-automation projects worth a combined ₹8 crore.",
        "Negotiated a change-request process with vendors that cut scope disputes by half.",
      ],
    },
    certifications: [
      { name: "Project Management Professional (PMP)", issuer: "Project Management Institute", year: "2020" },
      { name: "Professional Scrum Master I (PSM I)", issuer: "Scrum.org", year: "2022" },
    ],
    skills: [
      { label: "Delivery", items: ["Project planning", "Budget management", "Risk management", "Vendor management", "Change control"] },
      { label: "Methods", items: ["PMP", "Agile/Scrum", "Waterfall", "Stage-gate governance"] },
      { label: "Tools", items: ["MS Project", "Jira", "Confluence", "Excel", "Power BI"] },
    ],
    education: { degree: "B.E.", field: "Mechanical Engineering", institution: "Example Engineering College", end: "2014" },
    keywords: ["project management", "PMP", "budget management", "risk management", "stakeholder management", "agile", "Scrum", "vendor management", "delivery", "MS Project"],
    tips: [
      "Give budget, team size and duration for your main projects.",
      "State the outcome against plan: on time, on budget, scope delivered.",
      "Show a risk you caught or a recovery you led.",
    ],
    templates: ["classic", "timeline", "executive"],
    guidance: [
      {
        heading: "Size and outcome for every project",
        text: "Readers want to know how big your projects were and how they finished. Budget, team, duration and result against plan should appear for each major piece of work.",
      },
      {
        heading: "Show how you handle trouble",
        text: "Every project has problems. A bullet about a risk you spotted early or a failing project you recovered is often more persuasive than a list of on-time deliveries.",
      },
      {
        heading: "Methods are a means",
        text: "PMP, PRINCE2 and Scrum certifications get you through filters, but interviews focus on how you used them. Tie your methods to results.",
      },
    ],
    summaryExamples: [
      {
        label: "Senior PM",
        text: "Project manager (PMP) with 9 years of experience delivering IT and operations projects for a retail group, up to ₹12 crore and 40 people, with 11 of 12 projects on time and within budget.",
      },
      {
        label: "Agile delivery",
        text: "Delivery manager with 6 years of experience running Scrum teams in a SaaS company, coordinating 4 squads and fortnightly releases for a product used by 2,000 businesses.",
      },
    ],
    bulletExamples: [
      {
        before: "Managed the POS project.",
        after: "Delivered a ₹12 crore point-of-sale replacement across 260 stores in 9 months, 3% under budget.",
      },
      {
        before: "Responsible for risk management.",
        after: "Introduced a risk register and stage gates that caught a data-migration gap 6 weeks before cut-over.",
      },
      {
        before: "Coordinated with vendors.",
        after: "Ran a team of 40 across 3 vendors and 2 departments, reporting weekly to the COO.",
      },
    ],
    mistakes: [
      "No budgets, team sizes or durations anywhere.",
      "Claiming every project was perfect; credible resumes show recovery too.",
      "A methodology lecture instead of results.",
      "Listing PMP without the year or while still preparing for it.",
    ],
    related: ["engineering-manager", "business-analyst", "career-change"],
  },
  {
    slug: "financial-analyst",
    category: "finance",
    level: "experienced",
    title: "Financial Analyst Resume Example",
    shortTitle: "Financial analyst",
    role: "Financial Analyst",
    sampleName: "Harsh Vardhan",
    metaDescription:
      "Financial analyst resume example with FP&A, financial modelling, variance analysis and Excel, plus summary and bullet examples, mistakes and templates.",
    intro:
      "Financial analysts are hired for accurate numbers and useful judgement. Show the models and reports you own, the decisions they informed, and your command of Excel and the finance systems the employer uses.",
    summary:
      "Financial analyst (CFA Level II candidate) with 4 years in FP&A for a ₹900 crore consumer-goods business. Owns the monthly forecast and variance reporting, and built the pricing model used in the annual plan.",
    experience: {
      role: "Financial Analyst — FP&A",
      company: "Example Consumer Products Ltd.",
      location: "Mumbai",
      start: "May 2022",
      bullets: [
        "Own the monthly rolling forecast for 4 business units; forecast accuracy improved from ±9% to ±3% in a year.",
        "Built a driver-based pricing and margin model used to set prices for 300 products in the annual plan.",
        "Prepare variance analysis and commentary for the CFO's monthly business review.",
        "Automated the management-reporting pack with Power Query, cutting preparation from 4 days to 1.",
      ],
    },
    previousExperience: {
      role: "Analyst — Audit",
      company: "Example & Associates, Chartered Accountants",
      location: "Mumbai",
      start: "Jul 2020",
      end: "Apr 2022",
      bullets: [
        "Audited revenue and inventory for 8 manufacturing and retail clients.",
        "Tested controls and prepared working papers for statutory audits.",
      ],
    },
    skills: [
      { label: "Finance", items: ["FP&A", "Financial modelling", "Forecasting", "Budgeting", "Variance analysis", "Valuation"] },
      { label: "Tools", items: ["Advanced Excel", "Power Query", "Power BI", "SAP", "PowerPoint"] },
      { label: "Accounting", items: ["Ind AS", "Financial statements", "Management reporting"] },
    ],
    education: { degree: "MBA", field: "Finance", institution: "Example Business School", end: "2020" },
    keywords: ["financial analyst", "FP&A", "financial modelling", "forecasting", "budgeting", "variance analysis", "Excel", "Power BI", "management reporting", "valuation"],
    tips: [
      "Show forecast accuracy or reporting time you improved.",
      "Name the decisions your models informed.",
      "List CFA or CA progress honestly, with the level and year.",
    ],
    templates: ["classic", "executive", "centered-serif"],
    guidance: [
      {
        heading: "Accuracy and speed",
        text: "Finance leaders value analysts who make the numbers more reliable and arrive sooner. Forecast accuracy, closing time and reporting turnaround are strong, specific measures.",
      },
      {
        heading: "Models that mattered",
        text: "Describe the models you own by the decision they supported — pricing, capital investment, a new market — and who used them.",
      },
      {
        heading: "Qualifications, stated precisely",
        text: "CFA, CA, CMA and FRM status is read carefully. Write the exact level and year, such as \"CFA Level II candidate (Aug 2026)\", never a vague \"pursuing CFA\".",
      },
    ],
    summaryExamples: [
      {
        label: "FP&A analyst",
        text: "Financial analyst with 4 years in FP&A for a ₹900 crore consumer-goods business. Owns the monthly forecast and variance reporting, and built the pricing model used in the annual plan.",
      },
      {
        label: "Equity research",
        text: "Equity research associate with 2 years of experience covering 12 mid-cap industrial companies, building three-statement models and writing initiation reports.",
      },
    ],
    bulletExamples: [
      {
        before: "Prepared monthly forecasts.",
        after: "Own the monthly forecast for 4 business units; accuracy improved from ±9% to ±3% in a year.",
      },
      {
        before: "Built financial models.",
        after: "Built a driver-based pricing model used to set prices for 300 products in the annual plan.",
      },
      {
        before: "Made MIS reports.",
        after: "Automated the management pack with Power Query, cutting preparation from 4 days to 1.",
      },
    ],
    mistakes: [
      "Vague qualification status (\"pursuing CFA\").",
      "Describing reports by name instead of the decisions they supported.",
      "Any arithmetic or formatting error — in finance, it's disqualifying.",
      "Inflating model complexity; interviewers will ask you to walk through it.",
    ],
    related: ["accountant", "mba-fresher", "business-analyst"],
  },
];
