import type { ExperienceLevel, ResumeExample } from "./types";

// Core engineering examples. All people, employers and figures are fictional
// and illustrative; employers use "Example …" names so none can be mistaken
// for a real company.

const ADDED = "2026-12-06";

const CIVIL_LEVELS: { level: ExperienceLevel; text: string }[] = [
  {
    level: "fresher",
    text: "Lead with your degree, final-year project and site internship. Name the software you have actually used (AutoCAD, STAAD.Pro) and the tests you have done in the lab or on site.",
  },
  {
    level: "experienced",
    text: "Lead with the projects you have worked on: type, value and your part in them. Show quantities, quality results and time saved, not just duties.",
  },
  {
    level: "senior",
    text: "Show the packages you own end to end: design reviews, contractor coordination, approvals and handover. Mention the juniors you guide and the problems you have solved on site.",
  },
  {
    level: "manager",
    text: "Lead with portfolio size — projects, value, teams and sites — and with delivery against time, cost, safety and quality. Keep technical detail for recent, relevant work.",
  },
];

const MECH_LEVELS: { level: ExperienceLevel; text: string }[] = [
  {
    level: "fresher",
    text: "Put your degree, projects and industrial training first. Show the CAD and analysis tools you have used and what you designed, built or tested with them.",
  },
  {
    level: "experienced",
    text: "Show the products or lines you work on and measurable results: cycle time, scrap, downtime, cost per part. Name the methods you use (FMEA, root-cause analysis, GD&T).",
  },
  {
    level: "senior",
    text: "Show ownership of a product, line or plant area, the improvement programmes you have led and the engineers you mentor.",
  },
  {
    level: "manager",
    text: "Lead with the scope you run — plant, department, budget, headcount — and the results: output, OEE, safety and cost. Keep tool lists short.",
  },
];

export const ENGINEERING_EXAMPLES: ResumeExample[] = [
  {
    slug: "civil-engineer",
    category: "engineering",
    level: "experienced",
    popular: true,
    added: ADDED,
    title: "Civil Engineer Resume Example",
    shortTitle: "Civil engineer",
    role: "Civil Engineer",
    sampleName: "Rohan Deshmukh",
    metaDescription:
      "Civil engineer resume example with site execution, quantity and quality control, AutoCAD and STAAD.Pro, plus summary and bullet examples, FAQs and ATS-friendly templates.",
    intro:
      "Civil engineering recruiters want to know what you have built, how big it was and how well it went. Name the project type and value, your part in it, and the results on quantities, quality, safety and schedule.",
    summary:
      "Civil engineer with 5 years of experience in residential and commercial building projects. Has executed structures up to G+14 worth ₹85 crore, managing quantities, quality checks and subcontractors on site, and is skilled in AutoCAD, STAAD.Pro and MS Project.",
    experience: {
      role: "Civil Engineer — Site Execution",
      company: "Example Infra Projects Ltd.",
      location: "Pune",
      start: "Jun 2022",
      bullets: [
        "Executed RCC works for two G+14 residential towers (₹85 crore), coordinating 4 subcontractors and a site team of 120.",
        "Reconciled steel and concrete quantities every month against BOQ, cutting material wastage from 4.5% to 2.8%.",
        "Ran cube tests, slump checks and pour cards for 9,000 m³ of concrete with no failed structural member.",
        "Recovered a 3-week delay on the podium slab by re-sequencing formwork cycles, handing over on the revised date.",
      ],
    },
    previousExperience: {
      role: "Junior Engineer",
      company: "Example Builders Pvt. Ltd.",
      location: "Nashik",
      start: "Jul 2020",
      end: "May 2022",
      bullets: [
        "Supervised brickwork, plastering and finishing for a 220-unit housing project.",
        "Prepared daily progress reports and measurement sheets for subcontractor billing.",
      ],
    },
    certifications: [{ name: "Autodesk Certified Professional: AutoCAD for Design and Drafting", issuer: "Autodesk", year: "2023" }],
    training: [{ name: "Primavera P6 Project Planning", issuer: "Example Training Institute", year: "2024" }],
    skills: [
      { label: "Site execution", items: ["RCC structures", "Formwork planning", "Quantity surveying", "BOQ reconciliation", "Bar bending schedules"] },
      { label: "Quality and safety", items: ["Concrete testing", "Pour cards", "Checklists and ITPs", "Toolbox talks"] },
      { label: "Software", items: ["AutoCAD", "STAAD.Pro", "MS Project", "Excel"] },
      { label: "Working with people", items: ["Subcontractor coordination", "Client and consultant meetings", "Site team supervision"] },
    ],
    education: { degree: "B.E.", field: "Civil Engineering", institution: "Example College of Engineering, Pune", end: "2020" },
    keywords: ["civil engineer", "site execution", "RCC", "BOQ", "quantity surveying", "AutoCAD", "STAAD.Pro", "quality control", "bar bending schedule", "MS Project"],
    tips: [
      "Name each project's type, size and value in the first bullet of the role.",
      "Show quantities and quality results: wastage, test results, rework avoided.",
      "List site software and planning tools you actually use.",
    ],
    templates: ["classic", "contact-bar", "underline-accent"],
    guidance: [
      {
        heading: "Size and type of project first",
        text: "\"Residential towers, G+14, ₹85 crore\" tells a recruiter more in one line than a paragraph of duties. Give the project type, height or length, value and your role for every major project.",
      },
      {
        heading: "Show control, not just supervision",
        text: "Everyone on site supervises. Stand out with what you controlled: material wastage, concrete quality, subcontractor billing, rework, delays recovered. Numbers make this believable.",
      },
      {
        heading: "Safety is part of the job",
        text: "Contractors and developers screen for safety. Mention toolbox talks, permits, incident-free hours or audits you have been part of — briefly, with a figure if you have one.",
      },
    ],
    summaryExamples: [
      {
        label: "Site execution",
        text: "Civil engineer with 5 years of experience executing residential and commercial buildings up to G+14 (₹85 crore). Strong in RCC works, quantity reconciliation and quality control, with a record of on-time handovers.",
      },
      {
        label: "Infrastructure (roads)",
        text: "Civil engineer with 4 years on state highway and rural road projects, covering earthwork, GSB, WMM and bituminous layers. Handles levels, lab tests and contractor measurements for 30 km of road a year.",
      },
      {
        label: "Design office",
        text: "Structural design engineer with 3 years of experience analysing and detailing RCC buildings in STAAD.Pro and AutoCAD to IS 456 and IS 1893, with 40+ buildings designed and approved.",
      },
    ],
    bulletExamples: [
      { before: "Responsible for site work.", after: "Executed RCC works for two G+14 towers (₹85 crore), coordinating 4 subcontractors and 120 workers." },
      { before: "Checked material usage.", after: "Reconciled steel and concrete monthly against BOQ, cutting wastage from 4.5% to 2.8%." },
      { before: "Did quality checks.", after: "Ran cube tests and pour cards for 9,000 m³ of concrete with no failed structural member." },
    ],
    mistakes: [
      "Listing duties (\"supervision of site work\") without any project size or result.",
      "Leaving out the project value, type or your exact role.",
      "Long lists of software you used once in college.",
      "No mention of quality or safety, which every site employer checks.",
    ],
    related: ["civil-engineer-fresher", "construction-project-manager", "quantity-surveyor"],
    levelAdvice: CIVIL_LEVELS,
    faq: [
      {
        q: "Should a civil engineer list every project on their resume?",
        a: "List your main projects with type, size, value and your role, most recent first. Group small or similar jobs into one line so the important projects stand out.",
      },
      {
        q: "Which software matters most on a civil engineer resume?",
        a: "AutoCAD is expected for most roles. Site and planning roles also look for MS Project or Primavera; design roles for STAAD.Pro, ETABS or similar. List only tools you can use confidently.",
      },
    ],
  },
  {
    slug: "civil-engineer-fresher",
    category: "engineering",
    level: "fresher",
    added: ADDED,
    title: "Civil Engineer Fresher Resume Example",
    shortTitle: "Civil engineer fresher",
    role: "Graduate Civil Engineer",
    sampleName: "Sneha Kulkarni",
    metaDescription:
      "Civil engineer fresher resume example with B.E./B.Tech projects, site internship, AutoCAD and STAAD.Pro skills, plus a summary, bullet examples and FAQs.",
    intro:
      "As a civil engineering graduate, your projects, internships and lab work are your experience. Show what you designed, tested or observed on site, which software you used, and what you learned that an employer can use from day one.",
    summary:
      "Civil engineering graduate (B.E., 2026, CGPA 8.1) with a 6-week site internship on a G+7 residential building. Designed a G+3 RCC frame in STAAD.Pro for the final-year project and is trained in AutoCAD, concrete testing and quantity estimation.",
    experience: {
      role: "Site Engineering Intern",
      company: "Example Constructions Pvt. Ltd.",
      location: "Pune",
      start: "Jun 2025",
      end: "Jul 2025",
      bullets: [
        "Assisted the site engineer on a G+7 residential building, checking reinforcement against drawings before 6 slab pours.",
        "Took part in slump and cube tests and recorded results in the site quality register.",
        "Prepared a bar bending schedule for one floor's beams, checked and used by the site team.",
      ],
    },
    projects: [
      {
        name: "Final-year project: G+3 RCC residential building design",
        bullets: [
          "Analysed and designed the frame in STAAD.Pro to IS 456 and IS 875, and detailed beams and columns in AutoCAD.",
          "Estimated quantities and cost (₹1.2 crore) and compared two slab systems for cost and speed.",
        ],
      },
      {
        name: "Mini project: use of fly ash in M25 concrete",
        bullets: ["Cast and tested 36 cubes with 0–30% fly ash; 20% replacement kept strength within 5% at 28 days."],
      },
    ],
    training: [
      { name: "AutoCAD 2D and 3D", issuer: "Example CAD Training Centre", year: "2024" },
      { name: "STAAD.Pro for building design", issuer: "Example CAD Training Centre", year: "2025" },
    ],
    skills: [
      { label: "Technical", items: ["RCC design basics", "Quantity estimation", "Bar bending schedules", "Concrete testing", "Surveying (total station)"] },
      { label: "Software", items: ["AutoCAD", "STAAD.Pro", "MS Excel", "MS Project (basic)"] },
      { label: "Strengths", items: ["Willing to work on site", "Clear reporting", "Teamwork"] },
    ],
    education: {
      degree: "B.E.",
      field: "Civil Engineering",
      institution: "Example Institute of Technology, Pune",
      end: "2026",
      detail: "CGPA 8.1 / 10. Relevant subjects: structural analysis, RCC design, geotechnical engineering, estimation and costing.",
    },
    keywords: ["civil engineer fresher", "graduate engineer trainee", "AutoCAD", "STAAD.Pro", "site internship", "quantity estimation", "bar bending schedule", "concrete testing", "IS 456", "surveying"],
    tips: [
      "Put Education and Projects above the internship; they are your strongest sections.",
      "Describe the final-year project like a job: what you designed, which tools and codes, what result.",
      "Say you are willing to work on site or relocate if it is true — many employers screen for it.",
    ],
    templates: ["classic", "minimal", "contact-bar"],
    guidance: [
      {
        heading: "Treat projects as experience",
        text: "Your design project, lab tests and surveying camp show real engineering skills. Give each one a line on what you did, the tool or code used and the result, just as you would for a job.",
      },
      {
        heading: "Make the internship specific",
        text: "Even a six-week internship gives you concrete examples: slabs checked, tests recorded, schedules prepared. Use numbers where you have them and avoid \"observed site work\".",
      },
      {
        heading: "Tools and codes",
        text: "Employers hiring graduate engineers look for AutoCAD first, then design or planning software. Mentioning the Indian Standard codes you have applied (IS 456, IS 875) shows you can work to them.",
      },
    ],
    summaryExamples: [
      {
        label: "Site-focused fresher",
        text: "Civil engineering graduate (2026) with a 6-week site internship on a G+7 building. Trained in AutoCAD, concrete testing and bar bending schedules, and keen to start in site execution.",
      },
      {
        label: "Design-focused fresher",
        text: "Civil engineering graduate (CGPA 8.1) who designed a G+3 RCC frame in STAAD.Pro to IS 456 for the final-year project. Looking for a graduate role in a structural design office.",
      },
    ],
    bulletExamples: [
      { before: "Did internship at a construction company.", after: "Checked reinforcement against drawings before 6 slab pours on a G+7 residential building." },
      { before: "Final-year project on building design.", after: "Designed a G+3 RCC frame in STAAD.Pro to IS 456 and estimated its cost at ₹1.2 crore." },
      { before: "Learned concrete testing.", after: "Cast and tested 36 cubes; 20% fly ash kept strength within 5% of the control mix." },
    ],
    mistakes: [
      "A career objective that talks about what you want instead of what you offer.",
      "Listing every subject you studied instead of the ones that match the job.",
      "Internship bullets that only say \"observed\" or \"learned\".",
      "Adding hobbies and personal details (date of birth, father's name) instead of projects.",
    ],
    related: ["civil-engineer", "engineering-fresher", "quantity-surveyor"],
    levelAdvice: CIVIL_LEVELS,
    faq: [
      {
        q: "What should a civil engineering fresher write in the summary?",
        a: "Two or three lines: your degree and year, your strongest project or internship with one result, and the tools you know. End with the kind of role you want, such as site execution or design.",
      },
      {
        q: "Is a one-page resume enough for a civil engineering fresher?",
        a: "Yes. One well-filled page with education, projects, internship and skills is ideal. Leave out school marks below Class 12 unless an employer asks for them.",
      },
    ],
  },
  {
    slug: "mechanical-engineer",
    category: "engineering",
    level: "experienced",
    popular: true,
    added: ADDED,
    title: "Mechanical Engineer Resume Example",
    shortTitle: "Mechanical engineer",
    role: "Mechanical Engineer",
    sampleName: "Karthik Subramanian",
    metaDescription:
      "Mechanical engineer resume example for design and manufacturing roles with SolidWorks, GD&T, FMEA and process improvement, plus summary and bullet examples and FAQs.",
    intro:
      "Mechanical engineering employers want to see what you designed or improved and what changed: cost, cycle time, reliability, scrap. Name the products or processes, the tools and methods you used, and the measurable result.",
    summary:
      "Mechanical engineer with 6 years of experience in product design and manufacturing for automotive components. Designs in SolidWorks with GD&T, leads DFMEA and root-cause analysis, and has cut part cost by ₹1.8 crore a year through design changes.",
    experience: {
      role: "Mechanical Design Engineer",
      company: "Example Auto Components Ltd.",
      location: "Chennai",
      start: "Aug 2022",
      bullets: [
        "Redesigned a cast brake bracket for machining-free assembly, saving ₹1.8 crore a year across 6 lakh parts.",
        "Led DFMEA for a new pump housing with suppliers and quality, closing 14 high-risk items before tooling release.",
        "Ran FEA in ANSYS to cut bracket weight by 18% while keeping a safety factor of 2.0.",
        "Released 120+ drawings with GD&T and managed engineering changes in Teamcenter.",
      ],
    },
    previousExperience: {
      role: "Production Engineer",
      company: "Example Precision Engineering Pvt. Ltd.",
      location: "Coimbatore",
      start: "Jul 2020",
      end: "Jul 2022",
      bullets: [
        "Reduced CNC cycle time on a shaft line by 22% by changing fixtures and tool paths.",
        "Brought scrap on a gear line down from 3.1% to 1.4% using Pareto and why-why analysis.",
      ],
    },
    certifications: [
      { name: "Certified SOLIDWORKS Professional (CSWP)", issuer: "Dassault Systèmes", year: "2023" },
      { name: "Lean Six Sigma Green Belt", issuer: "Example Quality Institute", year: "2022" },
    ],
    skills: [
      { label: "Design", items: ["SolidWorks", "AutoCAD", "GD&T (ASME Y14.5)", "Tolerance stack-up", "Design for manufacture"] },
      { label: "Analysis", items: ["ANSYS (static, modal)", "DFMEA / PFMEA", "Root-cause analysis", "8D"] },
      { label: "Manufacturing", items: ["CNC machining", "Casting", "Sheet metal", "Fixture design", "PPAP"] },
      { label: "Systems", items: ["Teamcenter PLM", "SAP (engineering change)", "Excel"] },
    ],
    education: { degree: "B.E.", field: "Mechanical Engineering", institution: "Example College of Engineering, Coimbatore", end: "2020" },
    keywords: ["mechanical engineer", "SolidWorks", "GD&T", "DFMEA", "FEA", "ANSYS", "design for manufacture", "root-cause analysis", "PPAP", "cost reduction"],
    tips: [
      "Lead with the products or processes you own, then the result in money, time or quality.",
      "Name the methods (DFMEA, 8D, GD&T) — they are common search keywords.",
      "Group skills by design, analysis and manufacturing so they scan fast.",
    ],
    templates: ["compact-technical", "classic", "split-header"],
    guidance: [
      {
        heading: "Results in cost, time and quality",
        text: "Mechanical roles are judged on what improves: part cost, weight, cycle time, scrap, warranty claims. Put the result in the same bullet as the change you made.",
      },
      {
        heading: "Show the method, not only the tool",
        text: "SolidWorks or ANSYS on its own says little. \"Ran FEA to cut weight by 18% at a safety factor of 2.0\" shows judgement. Name DFMEA, tolerance stack-ups or design for manufacture where you used them.",
      },
      {
        heading: "Design or plant: pick your angle",
        text: "If you have done both design and production, tilt the summary towards the job you are applying for, and move the most relevant role's bullets up.",
      },
    ],
    summaryExamples: [
      {
        label: "Design engineer",
        text: "Mechanical design engineer with 6 years in automotive components. Designs in SolidWorks with GD&T, leads DFMEA, and has saved ₹1.8 crore a year through design-for-manufacture changes.",
      },
      {
        label: "Maintenance engineer",
        text: "Maintenance engineer with 5 years in a continuous-process plant. Runs preventive and predictive maintenance for 140 machines, and raised equipment availability from 91% to 96%.",
      },
    ],
    bulletExamples: [
      { before: "Worked on product design.", after: "Redesigned a brake bracket for machining-free assembly, saving ₹1.8 crore a year." },
      { before: "Did FEA analysis.", after: "Ran FEA in ANSYS to cut bracket weight by 18% at a safety factor of 2.0." },
      { before: "Reduced scrap.", after: "Brought gear-line scrap from 3.1% to 1.4% using Pareto and why-why analysis." },
    ],
    mistakes: [
      "Listing software without what you designed or analysed with it.",
      "No figures at all, even where cost, time or scrap changed.",
      "Mixing design and plant work so the reader can't tell which role you want.",
      "Pasting confidential drawings or customer part numbers.",
    ],
    related: ["mechanical-engineer-fresher", "quality-engineer", "production-supervisor"],
    levelAdvice: MECH_LEVELS,
    faq: [
      {
        q: "Should a mechanical engineer include a portfolio?",
        a: "For design roles, a short portfolio link with renders or drawings you are allowed to share helps. Never include an employer's confidential drawings; recreate a similar part or use personal projects.",
      },
      {
        q: "Which certifications help a mechanical engineer?",
        a: "A CAD certification such as CSWA or CSWP for design roles, and Lean Six Sigma for manufacturing roles, are widely recognised. They support, but don't replace, results from real work.",
      },
    ],
  },
  {
    slug: "mechanical-engineer-fresher",
    category: "engineering",
    level: "fresher",
    added: ADDED,
    title: "Mechanical Engineer Fresher Resume Example",
    shortTitle: "Mechanical engineer fresher",
    role: "Graduate Engineer Trainee — Mechanical",
    sampleName: "Aman Verma",
    metaDescription:
      "Mechanical engineer fresher resume example with B.Tech projects, industrial training, SolidWorks and CATIA skills, plus a summary, bullet examples and FAQs.",
    intro:
      "Fresh mechanical engineers are hired on potential: what you have designed, built or tested in projects, competitions and industrial training. Show those with numbers, and name the tools you can use without help.",
    summary:
      "Mechanical engineering graduate (B.Tech, 2026, CGPA 7.9) with 8 weeks of industrial training at an auto-parts plant and a BAJA SAE vehicle build. Designs in SolidWorks and CATIA and is trained in GD&T basics and CNC programming.",
    experience: {
      role: "Industrial Trainee",
      company: "Example Auto Parts Ltd.",
      location: "Pune",
      start: "May 2025",
      end: "Jul 2025",
      bullets: [
        "Studied a crankshaft machining line and mapped cycle times for 9 operations, finding the bottleneck station.",
        "Proposed a fixture change for that station that the line team trialled, cutting its cycle time by 12%.",
        "Learned shop-floor safety, 5S and daily quality checks with the production supervisor.",
      ],
    },
    projects: [
      {
        name: "BAJA SAE India — suspension lead",
        bullets: [
          "Designed the front double-wishbone suspension in SolidWorks and checked loads in ANSYS.",
          "Team finished 14th of 90 overall and passed technical inspection on the first attempt.",
        ],
      },
      {
        name: "Final-year project: solar-powered grain dryer",
        bullets: ["Built and tested a prototype that dried 20 kg of grain 35% faster than open-sun drying."],
      },
    ],
    certifications: [{ name: "Certified SOLIDWORKS Associate (CSWA)", issuer: "Dassault Systèmes", year: "2025" }],
    skills: [
      { label: "Design", items: ["SolidWorks", "CATIA V5", "AutoCAD", "GD&T basics"] },
      { label: "Analysis and manufacturing", items: ["ANSYS (basic)", "CNC programming (G-code)", "Welding and fabrication", "5S"] },
      { label: "Strengths", items: ["Hands-on building", "Team leadership", "Clear reporting"] },
    ],
    education: {
      degree: "B.Tech",
      field: "Mechanical Engineering",
      institution: "Example Institute of Technology",
      end: "2026",
      detail: "CGPA 7.9 / 10. Relevant subjects: machine design, manufacturing processes, thermodynamics, strength of materials.",
    },
    keywords: ["mechanical engineer fresher", "graduate engineer trainee", "SolidWorks", "CATIA", "AutoCAD", "GD&T", "BAJA SAE", "industrial training", "CNC", "ANSYS"],
    tips: [
      "Competitions such as BAJA, SUPRA or robotics count as real engineering — describe your part and the result.",
      "Turn industrial training into findings or improvements, not a list of departments visited.",
      "A CAD certification (CSWA) helps you pass screening for design roles.",
    ],
    templates: ["classic", "compact-technical", "minimal"],
    guidance: [
      {
        heading: "Projects and competitions are your experience",
        text: "Recruiters for graduate trainee roles read projects closely. Say what you designed, which tool you used and how it performed: tests passed, rank, weight, efficiency.",
      },
      {
        heading: "Make industrial training count",
        text: "Instead of \"underwent training in the machining department\", write what you studied and what you found: a bottleneck, a cycle time, a defect cause. One improvement idea, even if only trialled, stands out.",
      },
      {
        heading: "Be honest about tool levels",
        text: "Write \"ANSYS (basic)\" if that is true. Interviews for freshers often include a quick test on the tools you list.",
      },
    ],
    summaryExamples: [
      {
        label: "Design-focused",
        text: "Mechanical engineering graduate with a CSWA and a BAJA SAE suspension design behind me. Looking for a graduate design role in automotive or machinery.",
      },
      {
        label: "Manufacturing-focused",
        text: "B.Tech mechanical graduate (2026) with 8 weeks of training on a crankshaft line, where a fixture change I proposed cut one station's cycle time by 12%. Looking for a graduate role in production or quality.",
      },
    ],
    bulletExamples: [
      { before: "Underwent industrial training.", after: "Mapped cycle times for 9 operations on a crankshaft line and found the bottleneck station." },
      { before: "Member of BAJA team.", after: "Designed the front suspension in SolidWorks; team finished 14th of 90 in BAJA SAE India." },
      { before: "Made a solar dryer.", after: "Built a solar grain dryer prototype that dried grain 35% faster than open-sun drying." },
    ],
    mistakes: [
      "A long objective statement and no projects on the first half of the page.",
      "Listing every software you have opened once.",
      "Personal details such as religion, marital status or a full home address.",
      "Writing \"good communication skills\" instead of showing them in a project.",
    ],
    related: ["mechanical-engineer", "engineering-fresher", "quality-engineer"],
    levelAdvice: MECH_LEVELS,
    faq: [
      {
        q: "What projects should a mechanical engineering fresher include?",
        a: "Your final-year project, competition builds and any mini projects related to the job. Two or three well-described projects beat a long list.",
      },
      {
        q: "Should I mention my CGPA?",
        a: "Yes, if it is 7 or above, or if the employer sets a cut-off. Put it on the same line as your degree.",
      },
    ],
  },
  {
    slug: "electrical-engineer",
    category: "engineering",
    level: "experienced",
    popular: true,
    added: ADDED,
    title: "Electrical Engineer Resume Example",
    shortTitle: "Electrical engineer",
    role: "Electrical Engineer",
    sampleName: "Priya Nair",
    metaDescription:
      "Electrical engineer resume example with HT/LT systems, substations, PLC and energy savings, plus summary and bullet examples, FAQs and ATS-friendly templates.",
    intro:
      "Electrical engineering employers look for the systems you are responsible for, how reliable and safe they are, and what you improved. Give voltage levels, loads and equipment, and show uptime, energy and safety results.",
    summary:
      "Electrical engineer with 6 years of experience in plant electrical maintenance and projects. Responsible for a 33 kV substation and 8 MW of connected load; cut energy cost by ₹1.1 crore a year and raised power availability to 99.7%.",
    experience: {
      role: "Electrical Engineer — Maintenance and Projects",
      company: "Example Steel Processing Ltd.",
      location: "Vadodara",
      start: "Apr 2021",
      bullets: [
        "Run maintenance for a 33/11 kV substation, 14 transformers and 260 motors with a team of 9 technicians.",
        "Raised power availability from 98.2% to 99.7% through thermography, relay testing and a spares plan.",
        "Led a VFD and power-factor project that saved ₹1.1 crore a year in energy and demand charges.",
        "Executed a 2 MW rooftop solar installation from design review to commissioning and grid connection.",
      ],
    },
    previousExperience: {
      role: "Graduate Engineer",
      company: "Example Power Solutions Pvt. Ltd.",
      location: "Ahmedabad",
      start: "Jul 2019",
      end: "Mar 2021",
      bullets: [
        "Tested and commissioned LT panels and MCCs for 12 industrial clients.",
        "Prepared single-line diagrams and cable schedules in AutoCAD Electrical.",
      ],
    },
    certifications: [{ name: "Certified Energy Auditor", issuer: "Bureau of Energy Efficiency", year: "2024" }],
    training: [{ name: "Electrical safety and permit-to-work", issuer: "Example Safety Council", year: "2023" }],
    skills: [
      { label: "Power systems", items: ["HT/LT distribution", "Substations (33 kV)", "Transformers", "Protection relays", "Power-factor correction"] },
      { label: "Automation", items: ["PLC (Siemens S7)", "VFDs", "SCADA basics", "Motor control"] },
      { label: "Maintenance", items: ["Preventive maintenance", "Thermography", "Root-cause analysis", "Spares planning"] },
      { label: "Tools", items: ["AutoCAD Electrical", "ETAP (basic)", "SAP PM", "Excel"] },
    ],
    education: { degree: "B.E.", field: "Electrical Engineering", institution: "Example Engineering College, Vadodara", end: "2019" },
    keywords: ["electrical engineer", "HT/LT", "substation", "protection relays", "PLC", "VFD", "energy audit", "preventive maintenance", "AutoCAD Electrical", "solar"],
    tips: [
      "Give voltage levels, loads and equipment counts so readers can judge scope.",
      "Show availability, energy savings and safety results with numbers.",
      "Name the PLC, SCADA and design tools you have used.",
    ],
    templates: ["classic", "compact-technical", "contact-bar"],
    guidance: [
      {
        heading: "Scope in numbers",
        text: "\"33 kV substation, 14 transformers, 260 motors\" sets your level immediately. Add the size of your team and any sites you cover.",
      },
      {
        heading: "Reliability, energy and safety",
        text: "These are what electrical managers are measured on. Show uptime or availability, energy saved in units or rupees, and incident-free records or audits.",
      },
      {
        heading: "Projects alongside maintenance",
        text: "If you have commissioned equipment or led a solar, VFD or automation project, give it its own bullet with size and outcome — it shows you can deliver, not only maintain.",
      },
    ],
    summaryExamples: [
      {
        label: "Plant maintenance",
        text: "Electrical engineer with 6 years in plant maintenance, responsible for a 33 kV substation and 8 MW load. Raised power availability to 99.7% and saved ₹1.1 crore a year in energy.",
      },
      {
        label: "Projects and commissioning",
        text: "Electrical project engineer with 4 years of testing and commissioning LT panels, MCCs and rooftop solar plants up to 2 MW for industrial clients.",
      },
    ],
    bulletExamples: [
      { before: "Handled substation maintenance.", after: "Run maintenance for a 33/11 kV substation, 14 transformers and 260 motors with 9 technicians." },
      { before: "Worked on energy saving.", after: "Led a VFD and power-factor project saving ₹1.1 crore a year in energy and demand charges." },
      { before: "Reduced breakdowns.", after: "Raised power availability from 98.2% to 99.7% with thermography, relay testing and a spares plan." },
    ],
    mistakes: [
      "No voltage levels or equipment sizes, so the reader can't judge your experience.",
      "Leaving out safety, permits and statutory inspections.",
      "Listing PLC brands without any automation work described.",
      "Two pages of duties with no results.",
    ],
    related: ["electrician", "mechanical-engineer", "engineering-fresher"],
    levelAdvice: [
      { level: "fresher", text: "Lead with your degree, final-year project and industrial training. Show lab and project work with panels, PLCs or machines, and the safety training you have done." },
      { level: "experienced", text: "Show the systems you run (voltage, load, equipment) and results in uptime, energy and safety. Add projects you have commissioned." },
      { level: "senior", text: "Show ownership of a plant's electrical systems or a project portfolio, statutory compliance and the engineers and technicians you lead." },
      { level: "manager", text: "Lead with sites, budgets and teams, and with reliability, energy and safety results across them. Keep equipment detail short." },
    ],
    faq: [
      {
        q: "Should an electrical engineer mention licences?",
        a: "Yes. If you hold a state electrical supervisor licence or a similar authorisation, list it under certifications with the issuing authority, because many employers require one.",
      },
      {
        q: "How do I show energy savings on a resume?",
        a: "Give the change you made and the saving in units (kWh) or rupees per year, for example \"VFDs on 20 pumps saved 9 lakh kWh a year\". Use figures you can explain in an interview.",
      },
    ],
  },
];
