import type { ExampleExtras } from "./types";

// Fields added to the first ten examples. All names are fictional.
export const ORIGINAL_EXTRAS: Record<string, ExampleExtras> = {
  "software-engineer": {
    category: "software",
    level: "experienced",
    popular: true,
    sampleName: "Arjun Mehta",
    guidance: [
      {
        heading: "Lead with your stack, then prove it",
        text: "Put a grouped Skills section near the top so a recruiter (and an ATS filter) can confirm your languages and frameworks in seconds. Then make sure every major skill appears again in a bullet that shows what you built with it.",
      },
      {
        heading: "Show scale and reliability",
        text: "Engineering managers want to know the size of the systems you've worked on: users, requests per second, data volume, team size. Pair scale with an outcome — latency, uptime, cost, incidents — so the reader sees judgement, not just activity.",
      },
      {
        heading: "Projects matter until about year three",
        text: "Early in your career, a well-described side project or open-source contribution can carry as much weight as a job. After a few years, keep only projects that show something your work experience doesn't.",
      },
    ],
    summaryExamples: [
      {
        label: "Mid-level backend",
        text: "Backend engineer with 4 years of experience in Java and Spring Boot, building payment and notification services for 2M+ monthly users. Focused on reliable APIs, observability and automated testing.",
      },
      {
        label: "Frontend focus",
        text: "Frontend engineer with 3 years of experience in React and TypeScript. Rebuilt a checkout flow used by 500k shoppers a month and improved its Lighthouse performance score from 52 to 91.",
      },
    ],
    bulletExamples: [
      {
        before: "Worked on the payments service.",
        after: "Built a UPI payment-status service in Spring Boot handling 1,500 requests per second at peak.",
      },
      {
        before: "Responsible for improving performance.",
        after: "Cut API p95 latency from 800 ms to 220 ms by adding Redis caching and fixing N+1 queries.",
      },
      {
        before: "Did code reviews for the team.",
        after: "Reviewed 15–20 pull requests a week and wrote the team's review checklist, adopted by two other squads.",
      },
    ],
    mistakes: [
      "Listing every technology you've touched; keep to what you could be interviewed on.",
      "Bullets that describe the product (\"an e-commerce platform for…\") instead of your part in it.",
      "Skill bars or star ratings, which ATS can't read and recruiters ignore.",
      "Linking a GitHub profile with no recent or finished work.",
    ],
    related: ["full-stack-developer", "java-developer", "python-developer"],
  },
  "data-analyst": {
    category: "data",
    level: "experienced",
    sampleName: "Sneha Kulkarni",
    guidance: [
      {
        heading: "Every analysis needs a decision",
        text: "The strongest data analyst bullets follow the same arc: the business question, the analysis, and what the team did as a result. A dashboard nobody used is not an achievement; a dashboard that replaced six manual reports is.",
      },
      {
        heading: "Name your tools exactly",
        text: "Job posts filter on specific tools — Power BI and Tableau are not interchangeable to an ATS. Use the employer's names for the tools you actually know, and show the level: \"window functions and CTEs in SQL\" says more than \"SQL\".",
      },
      {
        heading: "Show you can communicate",
        text: "Analysts are hired to change minds. Mention who used your work — regional heads, finance, product managers — and how you presented it.",
      },
    ],
    summaryExamples: [
      {
        label: "Business analytics",
        text: "Data analyst with 3 years of experience turning sales and operations data into decisions. Skilled in SQL, Advanced Excel and Power BI; built dashboards used weekly by regional leadership.",
      },
      {
        label: "Product analytics",
        text: "Product analyst with 2 years of experience in SQL, Python and Mixpanel. Designed funnel and retention analyses that shaped three onboarding experiments for a fintech app.",
      },
    ],
    bulletExamples: [
      {
        before: "Created dashboards in Power BI.",
        after: "Built a Power BI sales dashboard covering 120 stores, replacing 6 manual Excel reports and saving about 10 hours a week.",
      },
      {
        before: "Analysed discount campaign data.",
        after: "Showed through SQL analysis that 2 of 5 discount offers were loss-making; both were discontinued the next quarter.",
      },
      {
        before: "Handled data cleaning.",
        after: "Automated weekly inventory reconciliation in Python (pandas), cutting errors flagged by finance by 40%.",
      },
    ],
    mistakes: [
      "Listing tools without saying what you analysed with them.",
      "Describing dashboards by their charts instead of the decision they supported.",
      "Claiming \"advanced\" Python or statistics you couldn't demonstrate in a take-home task.",
      "Leaving out the size of the data — rows, stores, users — that gives your work context.",
    ],
    related: ["data-scientist", "business-analyst", "data-engineer"],
  },
  fresher: {
    category: "early-career",
    level: "fresher",
    popular: true,
    sampleName: "Priya Deshmukh",
    guidance: [
      {
        heading: "Your education is your headline",
        text: "With little work history, recruiters read your degree, college and year first. Put Education near the top with your score if it's strong, and leave out school marks unless the employer asks.",
      },
      {
        heading: "Treat internships like jobs",
        text: "Give an internship the same structure as a full-time role: what you did, how much, and what came of it. Even a short internship can show accuracy, initiative or a skill the job needs.",
      },
      {
        heading: "Keep it to one page",
        text: "A fresher resume that runs to two pages usually means padding. One page with your strongest internship, two projects and a focused skills list reads as confident.",
      },
    ],
    summaryExamples: [
      {
        label: "Commerce graduate",
        text: "Final-year B.Com student with a 6-month accounts internship and hands-on experience in Tally Prime and Advanced Excel. Organised and accurate, and keen to start in finance operations.",
      },
      {
        label: "Arts graduate",
        text: "B.A. English graduate with a content internship at a publishing start-up and a college magazine I edited for two years. Looking for an entry-level role in content or communications.",
      },
    ],
    bulletExamples: [
      {
        before: "Did data entry during my internship.",
        after: "Recorded 300+ purchase and sales vouchers a month in Tally Prime with zero reconciliation errors.",
      },
      {
        before: "Helped with GST work.",
        after: "Prepared monthly GST summaries for the CA's review, two days ahead of the filing deadline.",
      },
      {
        before: "Member of the college fest committee.",
        after: "Managed a ₹2 lakh sponsorship budget for the college fest and tracked every expense in a shared sheet.",
      },
    ],
    mistakes: [
      "Opening with an objective about what you want rather than what you offer.",
      "Listing hobbies and personal details (father's name, religion, marital status) that employers don't need.",
      "Copying a senior professional's template and leaving sections half-empty.",
      "Generic skills like \"hard-working\" and \"team player\" with no evidence anywhere on the page.",
    ],
    related: ["engineering-fresher", "mba-fresher", "accountant"],
  },
  nurse: {
    category: "healthcare",
    level: "experienced",
    popular: true,
    sampleName: "Divya Thomas",
    previousExperience: {
      role: "Staff Nurse — Medical-Surgical Ward",
      company: "Example General Hospital",
      location: "Chennai",
      start: "Jul 2020",
      end: "Feb 2021",
      bullets: [
        "Cared for 8–10 patients per shift on a 30-bed medical-surgical ward.",
        "Prepared patients for surgery and monitored post-operative recovery and pain management.",
      ],
    },
    certifications: [
      { name: "Registered Nurse and Registered Midwife", issuer: "State Nursing Council", year: "2020" },
      { name: "Basic Life Support (BLS)", issuer: "Example Resuscitation Council", year: "2025" },
      { name: "Advanced Cardiovascular Life Support (ACLS)", issuer: "Example Resuscitation Council", year: "2025" },
    ],
    guidance: [
      {
        heading: "Registration and certifications first",
        text: "Hospital recruiters check your nursing council registration and life-support certifications before anything else. Give them their own section near the top, with the issuing body and year, and keep them current.",
      },
      {
        heading: "Name your units and patient load",
        text: "\"Staff nurse\" covers very different jobs. Say which units you've worked in — ICU, NICU, emergency, OT, oncology — and how many patients you cared for per shift. Recruiters filter on these.",
      },
      {
        heading: "Show contribution beyond the shift",
        text: "Audits, training juniors, documentation projects and quality initiatives show you're ready for a senior or charge role.",
      },
    ],
    summaryExamples: [
      {
        label: "ICU nurse",
        text: "Registered staff nurse (B.Sc. Nursing) with 5 years of experience in medical-surgical and ICU settings at a 400-bed hospital. BLS and ACLS certified, with strong patient-assessment and documentation skills.",
      },
      {
        label: "New graduate nurse",
        text: "B.Sc. Nursing graduate registered with the State Nursing Council, with clinical rotations in medicine, surgery, paediatrics and obstetrics. BLS certified and keen to begin in critical care.",
      },
    ],
    bulletExamples: [
      {
        before: "Took care of ICU patients.",
        after: "Cared for 3–4 critical patients per shift in a 20-bed ICU, including ventilated and post-operative cases.",
      },
      {
        before: "Helped with the EHR rollout.",
        after: "Led the unit's switch to electronic health records documentation, training 18 nurses over 6 weeks.",
      },
      {
        before: "Followed infection-control protocols.",
        after: "Contributed to an infection-control audit that cut central-line infections on the unit by 30% in a year.",
      },
    ],
    mistakes: [
      "Leaving out your registration number, state or expiry dates.",
      "Listing routine duties every nurse performs instead of your units, load and contributions.",
      "Using a photo-heavy or two-column template for hospital job portals.",
      "Letting BLS or ACLS lapse and still listing it without a date.",
    ],
    related: ["teacher", "customer-support", "career-gap"],
  },
  teacher: {
    category: "education",
    level: "experienced",
    popular: true,
    sampleName: "Kavita Sharma",
    certifications: [{ name: "Central Teacher Eligibility Test (CTET)", issuer: "CBSE", year: "2019" }],
    guidance: [
      {
        heading: "Boards, classes and subjects up front",
        text: "Schools hire for a specific board, level and subject. Say which boards you've taught (CBSE, ICSE, state boards, IB), which classes, and your subjects in the first two lines.",
      },
      {
        heading: "Results you can verify",
        text: "Board-exam averages, pass rates, olympiad qualifiers and improvement in weak students are the evidence principals look for. Use figures the school could confirm.",
      },
      {
        heading: "Beyond the classroom",
        text: "Coordinating events, mentoring new teachers, curriculum work and parent communication all show you can take on more than a timetable.",
      },
    ],
    summaryExamples: [
      {
        label: "Senior secondary teacher",
        text: "Mathematics teacher (M.Sc., B.Ed.) with 6 years of experience teaching CBSE classes 8–12. Raised board-exam averages through structured practice and digital tools; coordinator for the school maths olympiad.",
      },
      {
        label: "Primary teacher",
        text: "Primary teacher (B.Ed., CTET qualified) with 4 years of experience teaching classes 1–5 in an ICSE school. Uses activity-based learning and regular parent communication to support early readers.",
      },
    ],
    bulletExamples: [
      {
        before: "Taught mathematics to senior classes.",
        after: "Teach mathematics to 5 sections (about 180 students) across classes 10–12 following the CBSE curriculum.",
      },
      {
        before: "Improved student results.",
        after: "Raised the class 12 board-exam average in mathematics from 71% to 79% over three years.",
      },
      {
        before: "In charge of the maths olympiad.",
        after: "Coordinate the school maths olympiad; 14 students qualified for the regional round last year.",
      },
    ],
    mistakes: [
      "Not mentioning the board or the classes you've taught.",
      "Writing a list of duties (\"taught\", \"checked copies\") with no outcomes.",
      "Leaving out B.Ed., CTET or TET qualifications that schools screen for.",
      "A decorative template that's hard to read when printed in black and white.",
    ],
    related: ["nurse", "career-gap", "fresher"],
  },
  "sales-executive": {
    category: "sales-marketing",
    level: "experienced",
    popular: true,
    sampleName: "Rohan Malhotra",
    guidance: [
      {
        heading: "Numbers first, adjectives never",
        text: "Sales managers read target versus achievement before anything else. Give the percentage of quota, the absolute value and, if you can, your ranking in the team for each year.",
      },
      {
        heading: "Show how you sell",
        text: "Your process matters too: outbound or inbound, deal size, sales cycle, the kind of customers. It tells a hiring manager whether your results will transfer to their market.",
      },
      {
        heading: "Name your CRM",
        text: "Salesforce, HubSpot, Zoho and LeadSquared are common filters in job posts. Mention the tools you used and how you kept your pipeline accurate.",
      },
    ],
    summaryExamples: [
      {
        label: "B2B SaaS sales",
        text: "B2B sales executive with 4 years of experience selling SaaS to SMEs. Consistently exceeded quarterly targets (average 118%) through structured prospecting, strong discovery and disciplined CRM pipeline management.",
      },
      {
        label: "Field sales",
        text: "Field sales executive with 3 years of experience in FMCG distribution across 140 retail outlets in Lucknow. Grew territory revenue 32% and added 25 new outlets in FY25.",
      },
    ],
    bulletExamples: [
      {
        before: "Achieved sales targets.",
        after: "Achieved 118% of annual quota (₹1.2 crore) in FY25, ranking 2nd of 14 executives.",
      },
      {
        before: "Did cold calling and lead generation.",
        after: "Generated 40% of own pipeline through outbound calling and LinkedIn prospecting.",
      },
      {
        before: "Improved the sales process.",
        after: "Shortened the average sales cycle from 52 to 38 days by introducing a structured demo-to-trial process.",
      },
    ],
    mistakes: [
      "No target, quota or revenue figures anywhere on the page.",
      "Describing the product you sold instead of how you sold it.",
      "Words like \"go-getter\" and \"result-oriented\" in place of results.",
      "Hiding a short tenure; explain it briefly instead (\"team restructured after acquisition\").",
    ],
    related: ["digital-marketing", "customer-support", "mba-fresher"],
  },
  "digital-marketing": {
    category: "sales-marketing",
    level: "experienced",
    sampleName: "Neha Iyer",
    guidance: [
      {
        heading: "Channel plus metric, every time",
        text: "A marketing bullet without a metric reads as a task. Pair every channel with the number it moved: ROAS, cost per lead, organic sessions, conversion rate or email open rate.",
      },
      {
        heading: "Show budget and ownership",
        text: "Say how much spend you managed and what you owned — strategy, execution, or both. It tells the employer what level of role you're ready for.",
      },
      {
        heading: "Link real work",
        text: "A portfolio with campaigns, landing pages or content you wrote is often more persuasive than the resume itself. Link it from your contact line.",
      },
    ],
    summaryExamples: [
      {
        label: "Performance marketing",
        text: "Digital marketing executive with 3 years of experience in SEO and performance marketing for D2C brands. Managed ₹5 lakh a month in Google and Meta ads and grew organic traffic 2.5× in 12 months.",
      },
      {
        label: "Content and social",
        text: "Content marketer with 2 years of experience running Instagram and LinkedIn for a B2B software company. Grew LinkedIn followers from 3k to 18k and produced 40 long-form articles a year.",
      },
    ],
    bulletExamples: [
      {
        before: "Ran Google and Meta ads.",
        after: "Managed Google Ads and Meta Ads budgets of ₹5 lakh a month, improving ROAS from 2.1 to 3.4.",
      },
      {
        before: "Worked on SEO.",
        after: "Grew organic sessions from 40k to 100k a month through technical SEO fixes and a 60-article content plan.",
      },
      {
        before: "Made reports for management.",
        after: "Set up GA4 conversion tracking and weekly reporting used by the founders for budget decisions.",
      },
    ],
    mistakes: [
      "Vanity metrics (likes, impressions) without any link to leads or sales.",
      "Listing every platform you've logged into rather than the ones you've run campaigns on.",
      "A highly designed resume with no portfolio link to back it up.",
      "Using the old Universal Analytics name when the posting asks for GA4.",
    ],
    related: ["sales-executive", "mba-fresher", "business-analyst"],
  },
  accountant: {
    category: "finance",
    level: "experienced",
    popular: true,
    sampleName: "Suresh Patel",
    certifications: [{ name: "GST Practitioner course", issuer: "Example Institute of Taxation", year: "2021" }],
    guidance: [
      {
        heading: "Compliance is the headline",
        text: "Indian employers screen accountants on compliance first: GST, TDS, income tax, and the return types you've filed. Spell them out (GSTR-1, GSTR-3B, 24Q, 26Q) — they're common ATS keywords.",
      },
      {
        heading: "Volume, accuracy and deadlines",
        text: "Show the scale you handle (entities, accounts, monthly value) and your record: on-time filings, closing days, audit observations.",
      },
      {
        heading: "Software matters",
        text: "Tally Prime, SAP FICO, Zoho Books and Advanced Excel are filtered on separately. List the ones you've used for real work, not just in training.",
      },
    ],
    summaryExamples: [
      {
        label: "Experienced accountant",
        text: "Accountant (M.Com) with 5 years of experience in GST and TDS compliance, month-end closing and audits for a ₹50 crore manufacturing business. Proficient in Tally Prime, SAP FICO and Advanced Excel.",
      },
      {
        label: "Accounts executive",
        text: "Accounts executive (B.Com) with 2 years of experience in bookkeeping, bank reconciliation and GST filing for a chain of 6 retail stores, using Tally Prime and Excel.",
      },
    ],
    bulletExamples: [
      {
        before: "Handled GST and TDS returns.",
        after: "Filed monthly GST returns (GSTR-1, GSTR-3B) and quarterly TDS returns with zero late-filing penalties in 4 years.",
      },
      {
        before: "Responsible for month-end closing.",
        after: "Closed monthly books within 5 working days, down from 9, by standardising reconciliation checklists.",
      },
      {
        before: "Coordinated with auditors.",
        after: "Coordinated the statutory audit with external auditors; it closed with no material observations.",
      },
    ],
    mistakes: [
      "Writing \"knowledge of GST\" without saying which returns you've actually filed.",
      "Leaving out the size of the business or the volume you handle.",
      "Colourful or creative templates for conservative finance employers.",
      "Typos in figures — in an accounting resume, they cost you the interview.",
    ],
    related: ["financial-analyst", "fresher", "mba-fresher"],
  },
  "customer-support": {
    category: "customer-service",
    level: "experienced",
    sampleName: "Meera Pillai",
    guidance: [
      {
        heading: "Lead with your metrics",
        text: "Support teams run on numbers: CSAT, NPS, first-response time, average handling time, resolution rate. Put your best two in your summary and repeat them in your bullets.",
      },
      {
        heading: "Languages and channels",
        text: "List every language you can support customers in and the channels you've worked — voice, chat, email, social. Many employers hire for a specific language mix.",
      },
      {
        heading: "Show you improve the process",
        text: "Saved replies, knowledge-base articles and training new joiners show you're ready for a team lead or quality role.",
      },
    ],
    summaryExamples: [
      {
        label: "Chat and email support",
        text: "Customer support executive with 3 years of voice and chat experience for an e-commerce platform. Maintains 94% CSAT across 60+ tickets a day, fluent in English, Hindi and Tamil.",
      },
      {
        label: "Technical support",
        text: "Technical support associate with 2 years of experience resolving software and account issues for a SaaS product, with a 91% first-contact resolution rate in Zendesk.",
      },
    ],
    bulletExamples: [
      {
        before: "Handled customer queries.",
        after: "Resolve 60+ chat and email tickets a day in Freshdesk with a 94% CSAT score.",
      },
      {
        before: "Created templates for the team.",
        after: "Cut average first-response time from 6 to 2 minutes by building a library of 40 saved replies.",
      },
      {
        before: "Trained new joiners.",
        after: "Trained 12 new joiners on refund and escalation processes.",
      },
    ],
    mistakes: [
      "No metrics at all — every support team tracks them.",
      "Forgetting to list the languages you support customers in.",
      "Calling yourself \"customer-obsessed\" without a CSAT figure to show it.",
      "Two pages for a first or second support role.",
    ],
    related: ["sales-executive", "hr-recruiter", "career-change"],
  },
  "hr-recruiter": {
    category: "hr",
    level: "experienced",
    sampleName: "Aditi Banerjee",
    guidance: [
      {
        heading: "Write it like a hiring report",
        text: "Hiring managers want the same numbers you'd report: positions closed, time-to-hire, offer-acceptance rate, sourcing mix and quality-of-hire signals.",
      },
      {
        heading: "Say what you hire for",
        text: "Tech and non-tech, volume and leadership, campus and lateral hiring are different skills. Name the roles and levels you've recruited for.",
      },
      {
        heading: "Tools and platforms",
        text: "Naukri, LinkedIn Recruiter, iimjobs and the ATS you've used (Greenhouse, Zoho Recruit, Darwinbox) are common filters.",
      },
    ],
    summaryExamples: [
      {
        label: "Tech recruiter",
        text: "HR recruiter with 4 years of end-to-end recruitment experience for IT and operations roles. Closed 150+ positions with an average time-to-hire of 28 days using Naukri, LinkedIn Recruiter and referrals.",
      },
      {
        label: "HR generalist",
        text: "HR generalist with 3 years of experience across recruitment, onboarding and employee engagement for a 400-person manufacturing company. Introduced an onboarding programme that cut 90-day attrition by a third.",
      },
    ],
    bulletExamples: [
      {
        before: "Did end-to-end recruitment.",
        after: "Closed 150+ positions across developer, QA and support roles, from sourcing to offer.",
      },
      {
        before: "Improved the hiring process.",
        after: "Reduced average time-to-hire from 41 to 28 days by introducing structured screening scorecards.",
      },
      {
        before: "Managed campus hiring.",
        after: "Ran 6 campus hiring drives, onboarding 70 freshers.",
      },
    ],
    mistakes: [
      "No hiring numbers in a role that's measured on them.",
      "Listing HR theory (\"knowledge of labour laws\") without saying how you applied it.",
      "Not mentioning the type and level of roles you've hired for.",
      "A resume with typos — recruiters judge recruiters harshly on this.",
    ],
    related: ["customer-support", "mba-fresher", "project-manager"],
  },
};
