import type { ResumeExample } from "./types";

// Construction and manufacturing examples. All people, employers and figures
// are fictional and illustrative.

const ADDED = "2026-12-06";

export const INDUSTRY_EXAMPLES: ResumeExample[] = [
  {
    slug: "construction-project-manager",
    category: "construction",
    level: "manager",
    added: ADDED,
    title: "Construction Project Manager Resume Example",
    shortTitle: "Construction project manager",
    role: "Construction Project Manager",
    sampleName: "Vikram Sethi",
    metaDescription:
      "Construction project manager resume example with project value, schedule, cost and safety results, PMP and Primavera, plus summary and bullet examples and FAQs.",
    intro:
      "Construction project managers are judged on delivery: time, cost, quality and safety across projects worth crores. Lead with the size of what you run and how it ended, then show how you handled clients, contractors and risks.",
    summary:
      "Construction project manager (PMP) with 14 years of experience, the last 6 leading commercial and residential projects worth up to ₹420 crore. Delivered 5 projects on or ahead of schedule with 2.1 million safe man-hours, managing teams of 60 engineers and 1,200 workers.",
    experience: {
      role: "Project Manager",
      company: "Example Realty Developers Ltd.",
      location: "Gurugram",
      start: "Mar 2020",
      bullets: [
        "Lead a ₹420 crore, 1.2 million sq ft commercial campus: 60 engineers, 9 contractors and 1,200 workers at peak.",
        "Handed over Phase 1 six weeks early by re-baselining the Primavera schedule and running parallel MEP fit-outs.",
        "Held cost overrun to 1.4% against a 5% contingency through monthly cost-to-complete reviews and change control.",
        "Achieved 2.1 million safe man-hours with weekly safety audits and a near-miss reporting programme.",
      ],
    },
    previousExperience: {
      role: "Senior Project Engineer",
      company: "Example Construction Co. Ltd.",
      location: "Noida",
      start: "Jun 2012",
      end: "Feb 2020",
      bullets: [
        "Managed execution of 3 residential towers (G+24, 640 units) from foundation to handover.",
        "Negotiated subcontract rates for finishing works, saving ₹6.5 crore against budget.",
      ],
    },
    certifications: [{ name: "Project Management Professional (PMP)", issuer: "Project Management Institute", year: "2019" }],
    awards: [{ name: "Project of the Year", issuer: "Example Realty Developers Ltd.", year: "2024", description: "For early handover of Phase 1 with zero lost-time incidents." }],
    skills: [
      { label: "Project delivery", items: ["Planning and scheduling", "Cost control", "Contract management", "Risk management", "Change control"] },
      { label: "Construction", items: ["Commercial and residential buildings", "MEP coordination", "Quality assurance", "HSE management"] },
      { label: "Tools", items: ["Primavera P6", "MS Project", "AutoCAD", "SAP"] },
      { label: "Leadership", items: ["Team leadership", "Client reporting", "Contractor negotiation"] },
    ],
    education: { degree: "B.Tech", field: "Civil Engineering", institution: "Example Technical University", end: "2012" },
    keywords: ["construction project manager", "project delivery", "Primavera P6", "cost control", "contract management", "HSE", "PMP", "MEP coordination", "risk management", "stakeholder management"],
    tips: [
      "Start each role with the project value, size and team you managed.",
      "Show time, cost and safety results — the three numbers clients ask about.",
      "Keep site-level detail for your earlier roles.",
    ],
    templates: ["executive", "classic", "split-header"],
    guidance: [
      {
        heading: "Lead with scale",
        text: "Value, area, team size and number of contractors tell the reader your level in one line. Put them first in each role.",
      },
      {
        heading: "Time, cost, safety, quality",
        text: "Developers and contractors measure project managers on these. Give one result for each where you can: weeks early, overrun held to a percentage, safe man-hours, snag closure.",
      },
      {
        heading: "Show how you handled problems",
        text: "Every project slips somewhere. A bullet on how you recovered a delay or settled a contractor dispute shows judgement better than a list of responsibilities.",
      },
    ],
    summaryExamples: [
      {
        label: "Developer side",
        text: "Construction project manager (PMP) with 14 years in commercial and residential projects up to ₹420 crore, delivering 5 projects on or ahead of schedule with 2.1 million safe man-hours.",
      },
      {
        label: "Contractor side",
        text: "Project manager with 12 years at an EPC contractor, delivering industrial buildings and warehouses worth ₹50–200 crore for multinational clients, with margins protected through tight change control.",
      },
    ],
    bulletExamples: [
      { before: "Managed a commercial project.", after: "Lead a ₹420 crore commercial campus with 60 engineers, 9 contractors and 1,200 workers at peak." },
      { before: "Responsible for schedule.", after: "Handed over Phase 1 six weeks early by re-baselining in Primavera and running parallel MEP fit-outs." },
      { before: "Controlled project cost.", after: "Held overrun to 1.4% against a 5% contingency with monthly cost-to-complete reviews." },
    ],
    mistakes: [
      "No project values or team sizes.",
      "Three pages of site duties from early in your career.",
      "Leaving out safety results.",
      "Calling every project \"successful\" without saying how.",
    ],
    related: ["civil-engineer", "quantity-surveyor", "project-manager"],
    levelAdvice: [
      { level: "fresher", text: "Start as a graduate or site engineer; see the civil engineer fresher example. Show projects, internships and planning tools." },
      { level: "experienced", text: "As a site or project engineer, show the packages you executed, quantities and quality results." },
      { level: "senior", text: "As a senior project engineer, show whole buildings or packages you delivered, contractor management and cost savings." },
      { level: "manager", text: "Lead with portfolio value, teams and delivery against time, cost, safety and quality. Keep technical detail brief." },
    ],
    faq: [
      {
        q: "Is PMP useful for a construction project manager?",
        a: "It helps, especially with developers and multinational clients, and shows you know formal planning and risk methods. Delivery results still matter more.",
      },
      {
        q: "How long should a construction project manager's resume be?",
        a: "Two pages. Give recent projects full detail and summarise roles older than about ten years in a few lines.",
      },
    ],
  },
  {
    slug: "quantity-surveyor",
    category: "construction",
    level: "experienced",
    added: ADDED,
    title: "Quantity Surveyor Resume Example",
    shortTitle: "Quantity surveyor",
    role: "Quantity Surveyor",
    sampleName: "Anil Joseph",
    metaDescription:
      "Quantity surveyor resume example with BOQ preparation, rate analysis, billing and cost control, plus summary and bullet examples, FAQs and ATS-friendly templates.",
    intro:
      "Quantity surveyors protect project budgets. Show the value of the projects you have measured and billed, how accurate your estimates were, and the money you saved or recovered through checks, variations and negotiation.",
    summary:
      "Quantity surveyor with 7 years of experience in building and infrastructure projects up to ₹300 crore. Prepares BOQs, rate analyses and contractor bills, and has saved ₹9 crore through bill checks, variation control and rate negotiation.",
    experience: {
      role: "Quantity Surveyor",
      company: "Example Project Consultants Pvt. Ltd.",
      location: "Bengaluru",
      start: "Feb 2021",
      bullets: [
        "Prepared BOQs and cost estimates for 6 projects worth ₹740 crore, with final costs within 3% of estimate.",
        "Checked 400+ running bills from 12 contractors, rejecting ₹4.2 crore of over-measured or unapproved work.",
        "Valued 85 variation claims and negotiated settlements ₹3.1 crore below the amounts claimed.",
        "Built a monthly cost report in Excel used by the client's finance team to forecast cash flow.",
      ],
    },
    previousExperience: {
      role: "Billing Engineer",
      company: "Example Infrastructure Ltd.",
      location: "Chennai",
      start: "Jun 2019",
      end: "Jan 2021",
      bullets: [
        "Prepared client bills and subcontractor bills for a 22 km road project.",
        "Reconciled materials monthly and reported variances above 2% to the project manager.",
      ],
    },
    certifications: [{ name: "Associate member (AssocRICS)", issuer: "Royal Institution of Chartered Surveyors", year: "2023" }],
    skills: [
      { label: "Cost management", items: ["BOQ preparation", "Rate analysis", "Cost estimation", "Cash-flow forecasting", "Value engineering"] },
      { label: "Contracts", items: ["Running and final bills", "Variation valuation", "Claims", "Tender evaluation"] },
      { label: "Tools", items: ["Excel (advanced)", "AutoCAD (measurement)", "CostX", "SAP"] },
    ],
    education: { degree: "B.E.", field: "Civil Engineering", institution: "Example Engineering College, Chennai", end: "2019" },
    keywords: ["quantity surveyor", "BOQ", "rate analysis", "billing engineer", "cost estimation", "variation claims", "tender evaluation", "cost control", "CostX", "RICS"],
    tips: [
      "Show the total value of projects you have measured and billed.",
      "Give the savings and recoveries you achieved in rupees.",
      "Mention estimate accuracy — it is the core skill of the role.",
    ],
    templates: ["classic", "minimal", "contact-bar"],
    guidance: [
      { heading: "Money is your measure", text: "Every QS bullet can carry a figure: project value, bills checked, savings, recoveries, estimate accuracy. Use them." },
      { heading: "Show both sides of contracts", text: "If you have worked for contractors and consultants, say so — each side values the other's view of billing and claims." },
      { heading: "Tools and standards", text: "Mention measurement standards you work to (IS 1200, CPWD specifications) and tools such as CostX, along with strong Excel skills." },
    ],
    summaryExamples: [
      { label: "Consultant QS", text: "Quantity surveyor with 7 years on building and infrastructure projects up to ₹300 crore, saving clients ₹9 crore through bill checks, variation control and negotiation." },
      { label: "Contractor billing", text: "Billing engineer with 4 years on road and bridge projects, preparing client and subcontractor bills and keeping material reconciliation within 2%." },
    ],
    bulletExamples: [
      { before: "Prepared BOQs.", after: "Prepared BOQs for 6 projects worth ₹740 crore, with final costs within 3% of estimate." },
      { before: "Checked contractor bills.", after: "Checked 400+ running bills, rejecting ₹4.2 crore of over-measured or unapproved work." },
      { before: "Handled variations.", after: "Valued 85 variation claims and settled them ₹3.1 crore below the amounts claimed." },
    ],
    mistakes: [
      "No project values or savings.",
      "Describing billing as data entry instead of cost control.",
      "Leaving out the contract types you know (item-rate, lump-sum, EPC).",
      "Claiming RICS membership you don't hold.",
    ],
    related: ["civil-engineer", "construction-project-manager", "accountant"],
    levelAdvice: [
      { level: "fresher", text: "Show estimation and costing coursework, a project with a full BOQ and any billing internship. Strong Excel helps." },
      { level: "experienced", text: "Show project values, bills checked, savings and estimate accuracy." },
      { level: "senior", text: "Show contract strategy, claims and dispute work, and the juniors you train." },
      { level: "manager", text: "Lead with portfolio cost management, commercial results and the team you run." },
    ],
    faq: [
      {
        q: "Is a billing engineer the same as a quantity surveyor?",
        a: "The roles overlap. Billing engineers focus on bills and measurements; quantity surveyors also estimate, value variations and control cost. Use the title the job post uses where it honestly fits your work.",
      },
      {
        q: "Do I need RICS to work as a quantity surveyor in India?",
        a: "No, but RICS membership is valued by international consultants and Gulf employers. List it only if you hold it.",
      },
    ],
  },
  {
    slug: "quality-engineer",
    category: "manufacturing",
    level: "experienced",
    added: ADDED,
    title: "Quality Engineer Resume Example",
    shortTitle: "Quality engineer",
    role: "Quality Engineer",
    sampleName: "Meera Iyer",
    metaDescription:
      "Quality engineer resume example for manufacturing with IATF 16949, PPAP, SPC, 8D and customer complaint reduction, plus summary and bullet examples and FAQs.",
    intro:
      "Quality engineers are hired to reduce defects and keep customers and auditors satisfied. Show defect and complaint rates before and after your work, the audits you passed and the quality tools you use every day.",
    summary:
      "Quality engineer with 5 years of experience in automotive manufacturing. Cut customer complaints by 60% and internal rejection from 2.4% to 0.9% using SPC, 8D and poka-yoke, and leads IATF 16949 internal audits.",
    experience: {
      role: "Quality Engineer",
      company: "Example Auto Systems Pvt. Ltd.",
      location: "Pune",
      start: "Jan 2022",
      bullets: [
        "Reduced customer complaints from 25 to 10 a year by leading 8D investigations and fixing root causes.",
        "Brought internal rejection on the machining line from 2.4% to 0.9% with SPC charts and 6 poka-yoke devices.",
        "Prepared PPAP files for 18 new parts, all approved by customers on first submission.",
        "Led IATF 16949 internal audits across 7 processes; the plant passed its surveillance audit with no major findings.",
      ],
    },
    previousExperience: {
      role: "Quality Inspector",
      company: "Example Forgings Ltd.",
      location: "Rajkot",
      start: "Jul 2020",
      end: "Dec 2021",
      bullets: [
        "Inspected forged parts with CMM, gauges and hardness testers against control plans.",
        "Maintained calibration records for 300 instruments.",
      ],
    },
    certifications: [
      { name: "IATF 16949 Internal Auditor", issuer: "Example Certification Body", year: "2022" },
      { name: "Lean Six Sigma Green Belt", issuer: "Example Quality Institute", year: "2023" },
    ],
    skills: [
      { label: "Quality tools", items: ["SPC", "8D", "PFMEA", "Control plans", "MSA", "Poka-yoke"] },
      { label: "Systems and standards", items: ["IATF 16949", "ISO 9001", "PPAP", "APQP", "Internal audits"] },
      { label: "Inspection", items: ["CMM", "Gauges", "Hardness testing", "Calibration"] },
      { label: "Software", items: ["Minitab", "Excel", "SAP QM"] },
    ],
    education: { degree: "B.E.", field: "Mechanical Engineering", institution: "Example Engineering College, Rajkot", end: "2020" },
    keywords: ["quality engineer", "IATF 16949", "PPAP", "APQP", "SPC", "8D", "PFMEA", "MSA", "customer complaints", "internal audit"],
    tips: [
      "Show defect, rejection and complaint rates before and after.",
      "List the standards and core tools (APQP, PPAP, FMEA, MSA, SPC) you use.",
      "Audits passed are strong evidence — include them.",
    ],
    templates: ["classic", "compact-technical", "underline-accent"],
    guidance: [
      { heading: "Before and after numbers", text: "Quality work is measurable: PPM, rejection %, complaints, cost of poor quality. Give the starting and ending figure." },
      { heading: "Core tools are keywords", text: "Automotive employers search for APQP, PPAP, FMEA, MSA and SPC. Use the exact terms and show each in a real example." },
      { heading: "Customer and audit facing", text: "Mention customer audits, complaint handling and certification audits — they show you can represent the plant." },
    ],
    summaryExamples: [
      { label: "Automotive quality", text: "Quality engineer with 5 years in automotive manufacturing, cutting complaints by 60% and rejection from 2.4% to 0.9% with SPC, 8D and poka-yoke." },
      { label: "Supplier quality", text: "Supplier quality engineer with 6 years developing 40 suppliers, approving PPAPs and bringing incoming defects from 1,800 to 400 PPM." },
    ],
    bulletExamples: [
      { before: "Handled customer complaints.", after: "Cut customer complaints from 25 to 10 a year by leading 8D investigations." },
      { before: "Worked on rejection reduction.", after: "Brought rejection from 2.4% to 0.9% with SPC and 6 poka-yoke devices." },
      { before: "Prepared PPAP documents.", after: "Prepared PPAP files for 18 new parts, all approved on first submission." },
    ],
    mistakes: [
      "Listing standards without any audit or improvement result.",
      "Describing inspection work only, with no problem-solving.",
      "Using PPM and percentages inconsistently.",
      "Leaving out the industry (automotive, pharma, electronics) you know.",
    ],
    related: ["production-supervisor", "mechanical-engineer", "mechanical-engineer-fresher"],
    levelAdvice: [
      { level: "fresher", text: "Show your degree, quality-related projects and training (SPC, Six Sigma Yellow Belt), and any inspection internship." },
      { level: "experienced", text: "Show defect and complaint reductions, PPAP and audit results, and the tools you use." },
      { level: "senior", text: "Show ownership of plant quality systems, customer relationships and supplier development." },
      { level: "manager", text: "Lead with the plant or business quality you run, certification results and cost of poor quality reduced." },
    ],
    faq: [
      { q: "Which certifications help a quality engineer?", a: "Lean Six Sigma Green Belt, internal auditor training for ISO 9001 or IATF 16949, and ASQ certifications such as CQE are widely recognised." },
      { q: "How do I show quality results on a resume?", a: "Give the measure and the change: \"rejection from 2.4% to 0.9%\" or \"complaints from 25 to 10 a year\", and the tool or action that achieved it." },
    ],
  },
  {
    slug: "production-supervisor",
    category: "manufacturing",
    level: "senior",
    added: ADDED,
    title: "Production Supervisor Resume Example",
    shortTitle: "Production supervisor",
    role: "Production Supervisor",
    sampleName: "Suresh Patil",
    metaDescription:
      "Production supervisor resume example with output, OEE, safety and team leadership results in manufacturing, plus summary and bullet examples, FAQs and templates.",
    intro:
      "Production supervisors are measured on output, quality, safety and the people on their shift. Show the line or area you run, the team size, and how output, OEE, scrap and safety moved under you.",
    summary:
      "Production supervisor with 10 years of experience in FMCG and packaging plants. Runs a 3-line packaging area with 65 operators across shifts; raised OEE from 68% to 81% and achieved 900 days without a lost-time injury.",
    experience: {
      role: "Production Supervisor",
      company: "Example Consumer Products Ltd.",
      location: "Baddi",
      start: "May 2019",
      bullets: [
        "Lead 65 operators and 4 line leaders across 3 shifts on three packaging lines producing 2.4 lakh cases a month.",
        "Raised OEE from 68% to 81% with SMED changeovers, autonomous maintenance and daily loss reviews.",
        "Cut packaging material waste by 30%, saving ₹48 lakh a year.",
        "Achieved 900 days without a lost-time injury through daily safety talks and a near-miss programme.",
      ],
    },
    previousExperience: {
      role: "Shift In-charge",
      company: "Example Packaging Industries",
      location: "Chandigarh",
      start: "Aug 2016",
      end: "Apr 2019",
      bullets: [
        "Ran a 20-person shift on two printing and lamination lines.",
        "Trained 30 new operators on standard work and 5S.",
      ],
    },
    certifications: [{ name: "Lean Six Sigma Green Belt", issuer: "Example Quality Institute", year: "2021" }],
    training: [{ name: "Total Productive Maintenance (TPM)", issuer: "Example Productivity Council", year: "2020" }],
    skills: [
      { label: "Production", items: ["Shift planning", "OEE improvement", "SMED", "Standard work", "Line balancing"] },
      { label: "Lean and quality", items: ["5S", "TPM", "Kaizen", "GMP", "Root-cause analysis"] },
      { label: "People", items: ["Team leadership", "Operator training", "Shift handovers", "Union-site relations"] },
      { label: "Systems", items: ["SAP PP", "Excel"] },
    ],
    education: { degree: "Diploma", field: "Mechanical Engineering", institution: "Example Polytechnic, Chandigarh", end: "2014" },
    keywords: ["production supervisor", "OEE", "shift supervisor", "lean manufacturing", "5S", "TPM", "SMED", "kaizen", "GMP", "team leadership"],
    tips: [
      "Give team size, lines and output volume first.",
      "Show OEE, waste and safety numbers.",
      "Mention lean methods by name with a result.",
    ],
    templates: ["classic", "contact-bar", "timeline"],
    guidance: [
      { heading: "Your shift in numbers", text: "Operators, lines, shifts and monthly output set your level. Put them in the first bullet." },
      { heading: "Show improvement", text: "OEE, changeover time, waste and rework are what plant managers watch. Give before and after figures." },
      { heading: "People and safety", text: "Training operators, keeping attendance steady and running a safe shift are core to the job. Give each a line with a figure." },
    ],
    summaryExamples: [
      { label: "FMCG packaging", text: "Production supervisor with 10 years in FMCG packaging, leading 65 operators across 3 lines; raised OEE from 68% to 81% with 900 days without a lost-time injury." },
      { label: "Engineering plant", text: "Production supervisor with 8 years on machining and assembly lines, meeting 98% of daily schedules and cutting rework by 40%." },
    ],
    bulletExamples: [
      { before: "Supervised production.", after: "Lead 65 operators across 3 shifts on lines producing 2.4 lakh cases a month." },
      { before: "Improved efficiency.", after: "Raised OEE from 68% to 81% with SMED, autonomous maintenance and daily loss reviews." },
      { before: "Ensured safety.", after: "Achieved 900 days without a lost-time injury through daily safety talks and near-miss reporting." },
    ],
    mistakes: [
      "No output, OEE or waste figures.",
      "Listing duties like \"ensured discipline on shop floor\".",
      "Leaving out safety results.",
      "Hiding a diploma; it is a respected route into production roles.",
    ],
    related: ["quality-engineer", "mechanical-engineer", "logistics-coordinator"],
    levelAdvice: [
      { level: "fresher", text: "Show your diploma or degree, plant training and any shop-floor internship, with safety and 5S training." },
      { level: "experienced", text: "As a line leader or shift in-charge, show output, quality and the operators you train." },
      { level: "senior", text: "Show the area you run across shifts, OEE and waste results, and safety records." },
      { level: "manager", text: "As production manager, lead with plant output, cost, OEE and the supervisors you lead." },
    ],
    faq: [
      { q: "Can a diploma holder become a production supervisor?", a: "Yes. Many supervisors start with a diploma and grow through shift roles. Show your results and lean training clearly." },
      { q: "What is OEE and should I mention it?", a: "Overall Equipment Effectiveness combines availability, performance and quality. If your plant tracks it, give your before and after figures." },
    ],
  },
];
