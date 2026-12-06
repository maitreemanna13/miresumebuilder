import type { ResumeExample } from "./types";

// Non-technical professions. All people, employers and figures are fictional
// and illustrative.

const ADDED = "2026-12-06";

export const PROFESSION_EXAMPLES: ResumeExample[] = [
  {
    slug: "pharmacist",
    category: "healthcare",
    level: "experienced",
    added: ADDED,
    title: "Pharmacist Resume Example",
    shortTitle: "Pharmacist",
    role: "Pharmacist",
    sampleName: "Fatima Shaikh",
    metaDescription:
      "Pharmacist resume example for hospital and retail pharmacy with dispensing accuracy, counselling and inventory control, plus summary and bullet examples and FAQs.",
    intro:
      "Pharmacy employers look for safe, accurate dispensing first, then counselling, stock control and compliance. Show your registration, the volume you handle, your accuracy and what you improved for patients and the pharmacy.",
    summary:
      "Registered pharmacist with 5 years of experience in hospital and retail pharmacy. Dispenses 300+ prescriptions a day with a 99.9% accuracy record, counsels patients on chronic medicines, and cut expired stock by 70% through better inventory control.",
    experience: {
      role: "Pharmacist",
      company: "Example Multispeciality Hospital",
      location: "Hyderabad",
      start: "Mar 2022",
      bullets: [
        "Dispense and check 300+ inpatient and outpatient prescriptions a day with a 99.9% accuracy record.",
        "Flagged 120+ drug interactions and dosing errors a year to doctors before medicines reached patients.",
        "Counsel diabetes and heart patients at discharge; readmissions for medicine errors fell in the pilot ward.",
        "Introduced first-expiry-first-out checks that cut expired stock write-offs by 70%.",
      ],
    },
    previousExperience: {
      role: "Retail Pharmacist",
      company: "Example Pharmacy Chain",
      location: "Hyderabad",
      start: "Jul 2020",
      end: "Feb 2022",
      bullets: [
        "Ran the counter at a store serving 250 customers a day and kept Schedule H and H1 registers audit-ready.",
        "Raised store sales of generic medicines by 25% through patient counselling.",
      ],
    },
    certifications: [{ name: "Registered Pharmacist", issuer: "State Pharmacy Council", year: "2020" }],
    training: [{ name: "Basic Life Support (BLS)", issuer: "Example Hospital Training Centre", year: "2024" }],
    skills: [
      { label: "Pharmacy practice", items: ["Prescription checking", "Dispensing", "Drug interactions", "Patient counselling", "Clinical pharmacy basics"] },
      { label: "Compliance", items: ["Schedule H / H1 / X registers", "Cold-chain storage", "Narcotics control", "NABH documentation"] },
      { label: "Operations", items: ["Inventory control", "FEFO", "Purchase orders", "Pharmacy software (HIS)"] },
    ],
    education: { degree: "B.Pharm", field: "Pharmacy", institution: "Example College of Pharmacy, Hyderabad", end: "2020" },
    keywords: ["pharmacist", "registered pharmacist", "dispensing", "patient counselling", "drug interactions", "inventory control", "Schedule H", "hospital pharmacy", "NABH", "B.Pharm"],
    tips: [
      "Put your pharmacy council registration near the top.",
      "Show volume and accuracy — the first things a pharmacy manager checks.",
      "Mention compliance registers and audits you keep ready.",
    ],
    templates: ["classic", "minimal", "contact-bar"],
    guidance: [
      { heading: "Safety and accuracy first", text: "Dispensing accuracy, errors caught and interactions flagged show the care employers need. Give numbers where you can." },
      { heading: "Counselling counts", text: "Pharmacists who counsel well improve adherence and sales of the right products. Give an example with a result." },
      { heading: "Hospital or retail", text: "Tilt your summary to the setting you are applying to: clinical checks and ward work for hospitals; counter service, stock and sales for retail." },
    ],
    summaryExamples: [
      { label: "Hospital pharmacy", text: "Registered pharmacist with 5 years in hospital pharmacy, dispensing 300+ prescriptions a day at 99.9% accuracy and flagging 120+ interactions a year." },
      { label: "Retail pharmacy", text: "Registered pharmacist with 4 years running a busy retail counter, keeping Schedule H registers audit-ready and growing generic sales by 25% through counselling." },
    ],
    bulletExamples: [
      { before: "Dispensed medicines.", after: "Dispense 300+ prescriptions a day with a 99.9% accuracy record." },
      { before: "Checked prescriptions.", after: "Flagged 120+ drug interactions and dosing errors a year before medicines reached patients." },
      { before: "Managed stock.", after: "Introduced FEFO checks that cut expired stock write-offs by 70%." },
    ],
    mistakes: [
      "Leaving out your registration number or council.",
      "Only listing duties such as \"dispensing medicines\".",
      "No mention of compliance registers or audits.",
      "Including patient names or details in examples.",
    ],
    related: ["nurse", "store-manager", "customer-support"],
    levelAdvice: [
      { level: "fresher", text: "Show your B.Pharm or D.Pharm, registration status, internship or practical training in a hospital or pharmacy, and counselling or stock tasks you did." },
      { level: "experienced", text: "Show volume, accuracy, errors caught and stock improvements." },
      { level: "senior", text: "Show clinical pharmacy work, training of juniors and the systems you introduced." },
      { level: "manager", text: "Lead with the pharmacies or departments you run, budgets, compliance results and team size." },
    ],
    faq: [
      { q: "Should I include my pharmacy registration number?", a: "Include the council and year of registration. Give the number itself if the employer asks for it, as it is checked during hiring." },
      { q: "Can a D.Pharm holder use this resume example?", a: "Yes. Replace the degree with your diploma and keep the focus on dispensing accuracy, counselling and stock control." },
    ],
  },
  {
    slug: "bank-relationship-manager",
    category: "finance",
    level: "experienced",
    added: ADDED,
    title: "Bank Relationship Manager Resume Example",
    shortTitle: "Bank relationship manager",
    role: "Relationship Manager — Retail Banking",
    sampleName: "Neha Bansal",
    metaDescription:
      "Bank relationship manager resume example with portfolio size, deposits, cross-sell and customer retention results, plus summary and bullet examples and FAQs.",
    intro:
      "Banks hire relationship managers to grow and keep valuable customers. Show the size of your book, the growth you delivered against targets, the products you cross-sold and how well you kept customers and compliance.",
    summary:
      "Relationship manager with 6 years in retail banking, managing 280 high-value clients with ₹190 crore in balances. Grew the book by 34% in two years, achieved 118% of the annual cross-sell target and kept client attrition under 4%.",
    experience: {
      role: "Relationship Manager — Priority Banking",
      company: "Example Private Bank Ltd.",
      location: "Jaipur",
      start: "Apr 2022",
      bullets: [
        "Manage 280 priority clients with ₹190 crore in deposits and investments, up 34% in two years.",
        "Achieved 118% of the annual cross-sell target across mutual funds, insurance and home loans.",
        "Kept client attrition under 4% through quarterly portfolio reviews and quick service resolution.",
        "Completed KYC refresh for 100% of the book with zero audit observations.",
      ],
    },
    previousExperience: {
      role: "Personal Banker",
      company: "Example Bank Ltd.",
      location: "Jaipur",
      start: "Jul 2020",
      end: "Mar 2022",
      bullets: [
        "Opened 420 savings accounts and sourced ₹22 crore in fixed deposits in a year.",
        "Ranked in the top 5 of 60 personal bankers in the region for two quarters.",
      ],
    },
    certifications: [
      { name: "NISM Series V-A: Mutual Fund Distributors", issuer: "National Institute of Securities Markets", year: "2020" },
      { name: "JAIIB", issuer: "Indian Institute of Banking & Finance", year: "2022" },
    ],
    skills: [
      { label: "Banking", items: ["Portfolio management", "Deposits and investments", "Cross-selling", "Loan sourcing", "KYC and AML"] },
      { label: "Products", items: ["Mutual funds", "Life and health insurance", "Home and personal loans", "Forex"] },
      { label: "Client skills", items: ["Needs-based selling", "Client retention", "Complaint resolution"] },
      { label: "Systems", items: ["Finacle", "CRM", "Excel"] },
    ],
    education: { degree: "MBA", field: "Finance", institution: "Example School of Business, Jaipur", end: "2020" },
    keywords: ["relationship manager", "retail banking", "priority banking", "cross-sell", "portfolio growth", "mutual funds", "NISM", "KYC", "client retention", "Finacle"],
    tips: [
      "Give the book size in clients and rupees first.",
      "Show growth and target achievement as percentages.",
      "List NISM, IRDAI or JAIIB certifications — banks screen for them.",
    ],
    templates: ["classic", "split-header", "executive"],
    guidance: [
      { heading: "Book, growth, targets", text: "Banks compare RMs on portfolio size, growth and target achievement. Put these in your first bullets." },
      { heading: "Compliance matters", text: "KYC, AML and mis-selling checks are central to banking. A clean audit record is worth a bullet." },
      { heading: "Show the product range", text: "Name the products you sell and service, so recruiters can match you to wealth, retail or business banking roles." },
    ],
    summaryExamples: [
      { label: "Priority banking", text: "Relationship manager with 6 years in retail banking, managing ₹190 crore for 280 priority clients and achieving 118% of cross-sell targets." },
      { label: "Business banking", text: "Business banking RM with 5 years serving 90 SME clients, growing working-capital lending to ₹65 crore with no slippage to NPA." },
    ],
    bulletExamples: [
      { before: "Handled high-value customers.", after: "Manage 280 priority clients with ₹190 crore in balances, up 34% in two years." },
      { before: "Did cross-selling.", after: "Achieved 118% of the annual cross-sell target across funds, insurance and home loans." },
      { before: "Retained customers.", after: "Kept client attrition under 4% through quarterly portfolio reviews." },
    ],
    mistakes: [
      "No portfolio figures or target achievement.",
      "Leaving out regulatory certifications.",
      "Sharing client names or account details.",
      "Generic sales language with no banking products named.",
    ],
    related: ["accountant", "financial-analyst", "sales-executive"],
    levelAdvice: [
      { level: "fresher", text: "Show your degree, banking or sales internships, NISM or IRDAI certifications and any targets met in part-time sales roles." },
      { level: "experienced", text: "Show book size, growth, cross-sell and retention against targets." },
      { level: "senior", text: "Show larger or more complex books (wealth, NRI, business banking) and awards." },
      { level: "manager", text: "As branch or cluster head, lead with branch business, team size, targets and audit results." },
    ],
    faq: [
      { q: "Which certifications should a bank relationship manager list?", a: "NISM certifications for mutual funds, IRDAI licensing for insurance and JAIIB or CAIIB are commonly asked for. List the ones you hold with the year." },
      { q: "Can I share my sales numbers on a resume?", a: "Yes, as totals and percentages such as book size and target achievement. Never include client names or account details." },
    ],
  },
  {
    slug: "office-administrator",
    category: "admin-ops",
    level: "experienced",
    added: ADDED,
    title: "Office Administrator Resume Example",
    shortTitle: "Office administrator",
    role: "Office Administrator",
    sampleName: "Kavita Rao",
    metaDescription:
      "Office administrator resume example with facilities, vendor management, travel, budgets and records, plus summary and bullet examples, FAQs and ATS-friendly templates.",
    intro:
      "Office administrators keep a workplace running. Show the size of the office you support, the budgets and vendors you manage, and the time and money you have saved through better processes.",
    summary:
      "Office administrator with 7 years of experience running a 180-person office. Manages facilities, vendors, travel and a ₹1.5 crore annual budget, and saved ₹18 lakh a year by renegotiating contracts and moving records online.",
    experience: {
      role: "Office Administrator",
      company: "Example Consulting Services Pvt. Ltd.",
      location: "Kolkata",
      start: "Jan 2021",
      bullets: [
        "Run administration for a 180-person office: facilities, housekeeping, security, pantry and front desk.",
        "Manage 22 vendors and a ₹1.5 crore annual budget; renegotiated 6 contracts to save ₹18 lakh a year.",
        "Book travel and stays for 400+ trips a year within policy, cutting average fares by 15% with advance planning.",
        "Moved paper records and asset registers to a shared online system, cutting retrieval time from days to minutes.",
      ],
    },
    previousExperience: {
      role: "Administrative Assistant",
      company: "Example Trading Co.",
      location: "Kolkata",
      start: "Jun 2018",
      end: "Dec 2020",
      bullets: [
        "Managed calendars, meetings and correspondence for 3 directors.",
        "Kept stationery and office supplies within a monthly budget and tracked them in Excel.",
      ],
    },
    certifications: [{ name: "Microsoft Office Specialist: Excel Associate", issuer: "Microsoft", year: "2022" }],
    skills: [
      { label: "Administration", items: ["Facilities management", "Vendor management", "Budgeting", "Travel management", "Asset registers"] },
      { label: "Office support", items: ["Calendar management", "Meeting coordination", "Records management", "Front desk"] },
      { label: "Tools", items: ["Excel", "Word", "Outlook", "Google Workspace", "Tally (basic)"] },
    ],
    education: { degree: "B.Com", field: "Commerce", institution: "Example College, Kolkata", end: "2018" },
    keywords: ["office administrator", "administration", "facilities management", "vendor management", "budget management", "travel management", "records management", "office operations", "MS Office", "front desk"],
    tips: [
      "Give the size of the office and budget you look after.",
      "Show savings and time saved, not just tasks.",
      "List office software you use daily.",
    ],
    templates: ["classic", "minimal", "soft-card"],
    guidance: [
      { heading: "Scope first", text: "\"180-person office, 22 vendors, ₹1.5 crore budget\" shows your level at a glance." },
      { heading: "Show savings and fixes", text: "Renegotiated contracts, travel savings and faster processes are concrete results. Give a figure for each." },
      { heading: "Reliability is a strength", text: "Administrators are trusted with access, cash and confidential records. A line on audits passed or policies you maintain shows that trust." },
    ],
    summaryExamples: [
      { label: "Office administrator", text: "Office administrator with 7 years running a 180-person office and a ₹1.5 crore budget, saving ₹18 lakh a year through vendor renegotiation." },
      { label: "Executive assistant", text: "Executive assistant with 5 years supporting 3 directors: calendars, travel, board papers and confidential correspondence." },
    ],
    bulletExamples: [
      { before: "Handled vendors.", after: "Manage 22 vendors; renegotiated 6 contracts to save ₹18 lakh a year." },
      { before: "Booked travel.", after: "Booked 400+ trips a year within policy, cutting average fares by 15%." },
      { before: "Maintained records.", after: "Moved records online, cutting retrieval time from days to minutes." },
    ],
    mistakes: [
      "A list of tasks with no size, budget or result.",
      "Leaving out the software you use.",
      "Typos — administrators are hired for attention to detail.",
      "Including personal details such as date of birth and religion.",
    ],
    related: ["hr-recruiter", "customer-support", "logistics-coordinator"],
    levelAdvice: [
      { level: "fresher", text: "Show your degree, computer skills, any front-desk or internship work and organisation skills from college events." },
      { level: "experienced", text: "Show office size, vendors, budgets and savings." },
      { level: "senior", text: "Show multi-site administration, policies you wrote and larger budgets." },
      { level: "manager", text: "As admin manager, lead with sites, budgets, team and cost and service results." },
    ],
    faq: [
      { q: "What skills should an office administrator list?", a: "Group them: administration (facilities, vendors, budgets), office support (calendars, travel, records) and tools (Excel, email, accounting software)." },
      { q: "Is an office administrator the same as an executive assistant?", a: "They overlap. Administrators run the office; executive assistants support one or a few senior people. Use the title that matches the job and your experience." },
    ],
  },
  {
    slug: "store-manager",
    category: "retail-hospitality",
    level: "manager",
    added: ADDED,
    title: "Retail Store Manager Resume Example",
    shortTitle: "Store manager",
    role: "Store Manager",
    sampleName: "Rahul Malhotra",
    metaDescription:
      "Retail store manager resume example with sales growth, margins, shrinkage, staff and customer service results, plus summary and bullet examples and FAQs.",
    intro:
      "Retail companies hire store managers to grow sales profitably. Show the store's size and revenue, your growth against target, and how you controlled margins, shrinkage, staffing and customer experience.",
    summary:
      "Store manager with 11 years in fashion and lifestyle retail, running a 12,000 sq ft store with ₹24 crore annual sales and 38 staff. Grew sales 21% year on year, cut shrinkage to 0.4% and raised the store's customer score to 4.6/5.",
    experience: {
      role: "Store Manager",
      company: "Example Lifestyle Retail Ltd.",
      location: "Lucknow",
      start: "Jun 2020",
      bullets: [
        "Run a 12,000 sq ft store with ₹24 crore annual sales and a team of 38 across sales, cash and stock.",
        "Grew sales 21% year on year by reworking floor layout, staff rosters for peak hours and local events.",
        "Cut shrinkage from 1.1% to 0.4% with cycle counts, CCTV reviews and tighter receiving checks.",
        "Raised the customer satisfaction score from 4.1 to 4.6 out of 5 and promoted 5 team members to supervisors.",
      ],
    },
    previousExperience: {
      role: "Assistant Store Manager",
      company: "Example Fashion Stores Pvt. Ltd.",
      location: "Kanpur",
      start: "Apr 2015",
      end: "May 2020",
      bullets: [
        "Managed visual merchandising and stock replenishment for a ₹9 crore store.",
        "Ranked first in the region for loyalty-programme sign-ups for 3 years.",
      ],
    },
    awards: [{ name: "Store of the Year — North Region", issuer: "Example Lifestyle Retail Ltd.", year: "2024" }],
    skills: [
      { label: "Store operations", items: ["P&L management", "Inventory control", "Shrinkage control", "Visual merchandising", "Rostering"] },
      { label: "Sales and service", items: ["Sales planning", "Customer experience", "Loyalty programmes", "Local marketing"] },
      { label: "People", items: ["Hiring and training", "Performance reviews", "Team leadership"] },
      { label: "Systems", items: ["POS", "SAP Retail", "Excel"] },
    ],
    education: { degree: "BBA", field: "Retail Management", institution: "Example University, Lucknow", end: "2014" },
    keywords: ["store manager", "retail operations", "P&L", "sales growth", "shrinkage", "inventory management", "visual merchandising", "customer experience", "team leadership", "retail"],
    tips: [
      "Give store size, annual sales and team size first.",
      "Show sales growth, shrinkage and customer scores.",
      "Mention people you trained or promoted.",
    ],
    templates: ["classic", "split-header", "bordered-frame"],
    guidance: [
      { heading: "Your store in numbers", text: "Area, annual sales and staff count tell the hiring manager what you can handle." },
      { heading: "Profitable growth", text: "Growth matters, but so do margins and shrinkage. Show both." },
      { heading: "People make the store", text: "Staff retention, training and promotions are strong evidence of leadership in retail." },
    ],
    summaryExamples: [
      { label: "Fashion retail", text: "Store manager with 11 years in fashion retail, running a ₹24 crore store with 38 staff; 21% sales growth and shrinkage cut to 0.4%." },
      { label: "Grocery retail", text: "Store manager with 8 years in supermarkets, running a ₹40 crore store with 60 staff and fresh-food wastage cut by a third." },
    ],
    bulletExamples: [
      { before: "Managed the store.", after: "Run a 12,000 sq ft store with ₹24 crore sales and 38 staff." },
      { before: "Increased sales.", after: "Grew sales 21% year on year through layout changes, peak-hour rosters and local events." },
      { before: "Controlled shrinkage.", after: "Cut shrinkage from 1.1% to 0.4% with cycle counts and tighter receiving checks." },
    ],
    mistakes: [
      "No sales, shrinkage or customer figures.",
      "Listing daily duties such as \"opening and closing the store\".",
      "Leaving out team size and people you developed.",
      "One generic resume for both fashion and grocery roles.",
    ],
    related: ["sales-executive", "customer-support", "logistics-coordinator"],
    levelAdvice: [
      { level: "fresher", text: "As a retail trainee, show your degree, part-time customer roles and any sales or merchandising achievements." },
      { level: "experienced", text: "As a department manager or assistant store manager, show sales, stock and team results." },
      { level: "senior", text: "Show larger or flagship stores and turnarounds." },
      { level: "manager", text: "Lead with store or cluster size, P&L results, shrinkage and team leadership." },
    ],
    faq: [
      { q: "What numbers should a store manager put on a resume?", a: "Store area, annual sales, team size, sales growth against target, shrinkage, and a customer score if your company measures one." },
      { q: "How do I move from store manager to area manager?", a: "Show results across more than one store if you have them, plus training and promoting staff, and the processes you introduced that other stores adopted." },
    ],
  },
  {
    slug: "logistics-coordinator",
    category: "logistics",
    level: "experienced",
    added: ADDED,
    title: "Logistics Coordinator Resume Example",
    shortTitle: "Logistics coordinator",
    role: "Logistics Coordinator",
    sampleName: "Imran Qureshi",
    metaDescription:
      "Logistics coordinator resume example with shipments, on-time delivery, freight cost and warehouse results, plus summary and bullet examples, FAQs and templates.",
    intro:
      "Logistics employers want reliable, low-cost movement of goods. Show the volumes you handle, your on-time and accuracy rates, and the freight and inventory costs you have reduced.",
    summary:
      "Logistics coordinator with 5 years of experience in domestic distribution and imports. Plans 1,200 shipments a month across 40 transporters, raised on-time delivery from 88% to 96% and cut freight cost per tonne by 12%.",
    experience: {
      role: "Logistics Coordinator",
      company: "Example Consumer Goods Ltd.",
      location: "Nagpur",
      start: "Feb 2022",
      bullets: [
        "Plan 1,200 outbound shipments a month from a central warehouse to 9 depots and 300 distributors.",
        "Raised on-time delivery from 88% to 96% with route planning, daily transporter calls and a shipment tracker.",
        "Cut freight cost per tonne by 12% by consolidating loads and re-tendering 8 lanes.",
        "Cleared 140 import consignments a year with customs brokers, with average clearance down from 6 to 4 days.",
      ],
    },
    previousExperience: {
      role: "Warehouse Executive",
      company: "Example Logistics Pvt. Ltd.",
      location: "Nagpur",
      start: "Jul 2019",
      end: "Jan 2022",
      bullets: [
        "Managed inbound receiving and dispatch for a 60,000 sq ft warehouse.",
        "Improved inventory accuracy from 95% to 99.2% with weekly cycle counts.",
      ],
    },
    certifications: [{ name: "Certified in Logistics, Transportation and Distribution (CLTD)", issuer: "ASCM", year: "2024" }],
    skills: [
      { label: "Logistics", items: ["Transport planning", "Load consolidation", "Freight negotiation", "Import documentation", "Last-mile delivery"] },
      { label: "Warehousing", items: ["Inventory control", "Cycle counts", "FIFO / FEFO", "Dispatch planning"] },
      { label: "Systems", items: ["SAP SD/MM", "WMS", "TMS", "Excel (pivot tables, lookups)"] },
    ],
    education: { degree: "BBA", field: "Logistics and Supply Chain", institution: "Example University, Nagpur", end: "2019" },
    keywords: ["logistics coordinator", "transport planning", "on-time delivery", "freight cost", "supply chain", "warehouse", "inventory accuracy", "SAP", "import clearance", "3PL"],
    tips: [
      "Give monthly shipment volumes and the network you cover.",
      "Show on-time delivery, accuracy and cost per unit.",
      "Name the systems you use: SAP, WMS, TMS.",
    ],
    templates: ["classic", "compact-technical", "contact-bar"],
    guidance: [
      { heading: "Volumes set your level", text: "Shipments a month, depots, transporters and tonnage tell the reader the scale of your work." },
      { heading: "Service and cost together", text: "Logistics is a balance of on-time delivery and cost. Show both, with before and after figures." },
      { heading: "Systems and documents", text: "Mention the ERP and warehouse systems you use, and import or export documents you handle." },
    ],
    summaryExamples: [
      { label: "Distribution", text: "Logistics coordinator with 5 years in FMCG distribution, planning 1,200 shipments a month with 96% on-time delivery and freight cost cut 12%." },
      { label: "Warehouse", text: "Warehouse supervisor with 6 years running a 60,000 sq ft warehouse, keeping inventory accuracy above 99% and dispatching 500 orders a day." },
    ],
    bulletExamples: [
      { before: "Handled shipments.", after: "Plan 1,200 shipments a month from a central warehouse to 9 depots and 300 distributors." },
      { before: "Improved delivery.", after: "Raised on-time delivery from 88% to 96% with route planning and a shipment tracker." },
      { before: "Reduced costs.", after: "Cut freight cost per tonne by 12% by consolidating loads and re-tendering 8 lanes." },
    ],
    mistakes: [
      "No volumes, on-time or cost figures.",
      "Leaving out systems such as SAP or WMS.",
      "Mixing up logistics and procurement work without saying which you did.",
      "Overlong lists of every document handled.",
    ],
    related: ["production-supervisor", "store-manager", "office-administrator"],
    levelAdvice: [
      { level: "fresher", text: "Show your degree, supply-chain coursework, internships and Excel skills." },
      { level: "experienced", text: "Show volumes, on-time delivery, accuracy and cost results." },
      { level: "senior", text: "Show regional networks, 3PL management and larger cost programmes." },
      { level: "manager", text: "Lead with network size, logistics budget, team and service and cost results." },
    ],
    faq: [
      { q: "What is the most important figure on a logistics resume?", a: "On-time delivery (or OTIF) and cost per unit shipped, together with the volume you handle." },
      { q: "Are supply chain certifications worth it?", a: "Certifications such as ASCM's CLTD or CSCP help with multinational employers. Experience with real volumes and results still carries most weight." },
    ],
  },
  {
    slug: "legal-associate",
    category: "legal",
    level: "experienced",
    added: ADDED,
    title: "Legal Associate Resume Example",
    shortTitle: "Legal associate",
    role: "Legal Associate",
    sampleName: "Aditi Chatterjee",
    metaDescription:
      "Legal associate resume example for law firms and in-house teams with contracts, litigation support, due diligence and research, plus summary and bullet examples and FAQs.",
    intro:
      "Law firms and legal teams look for practice areas, the matters you have handled and the quality of your drafting and research. Show the type and size of matters, your exact role and outcomes, while keeping client details confidential.",
    summary:
      "Advocate and legal associate with 4 years of experience in corporate and commercial law. Drafts and negotiates commercial contracts, has worked on due diligence for 9 transactions, and supports commercial litigation before the High Court.",
    experience: {
      role: "Associate — Corporate and Commercial",
      company: "Example Law Associates",
      location: "Mumbai",
      start: "Aug 2023",
      bullets: [
        "Draft and negotiate 15–20 commercial contracts a month: services, supply, licensing and NDAs.",
        "Ran legal due diligence on 9 acquisitions and investments, reviewing 2,000+ documents per deal.",
        "Prepared a contract playbook adopted by the firm's commercial team, cutting first-draft time by about a third.",
        "Drafted pleadings and briefed counsel in 12 commercial disputes before the High Court.",
      ],
    },
    previousExperience: {
      role: "Junior Associate",
      company: "Example & Co. Advocates",
      location: "Kolkata",
      start: "Jul 2022",
      end: "Jul 2023",
      bullets: [
        "Researched case law and prepared notes for civil and arbitration matters.",
        "Attended hearings and prepared case files for 30+ matters.",
      ],
    },
    certifications: [{ name: "Enrolled Advocate", issuer: "Bar Council of Maharashtra and Goa", year: "2022" }],
    skills: [
      { label: "Practice areas", items: ["Commercial contracts", "Corporate transactions", "Due diligence", "Commercial litigation", "Arbitration"] },
      { label: "Legal skills", items: ["Drafting", "Negotiation", "Legal research", "Opinions and notes", "Client advice"] },
      { label: "Tools", items: ["SCC Online", "Manupatra", "Contract management tools", "MS Word"] },
    ],
    education: { degree: "B.A. LL.B. (Hons.)", field: "Law", institution: "Example National Law University", end: "2022" },
    keywords: ["legal associate", "advocate", "commercial contracts", "due diligence", "corporate law", "litigation", "drafting", "legal research", "arbitration", "negotiation"],
    tips: [
      "Name your practice areas in the summary.",
      "Describe matters by type and size, never by client name.",
      "Mention moots, publications or ranks if you are early in your career.",
    ],
    templates: ["centered-serif", "classic", "executive"],
    guidance: [
      { heading: "Practice areas first", text: "Recruiters for legal roles screen by practice area. Make yours obvious in the summary and skills." },
      { heading: "Matters without names", text: "Describe transactions and disputes by type, sector and value, never by client name, to respect confidentiality." },
      { heading: "Drafting is the core skill", text: "Show the documents you draft and any templates or playbooks you created." },
    ],
    summaryExamples: [
      { label: "Corporate law", text: "Legal associate with 4 years in corporate and commercial law, drafting and negotiating 15–20 contracts a month and running due diligence on 9 transactions." },
      { label: "Litigation", text: "Advocate with 5 years of civil and commercial litigation, drafting pleadings and appearing in 200+ hearings before district courts and the High Court." },
    ],
    bulletExamples: [
      { before: "Drafted agreements.", after: "Draft and negotiate 15–20 commercial contracts a month across services, supply and licensing." },
      { before: "Did due diligence.", after: "Ran due diligence on 9 acquisitions, reviewing 2,000+ documents per deal." },
      { before: "Assisted in litigation.", after: "Drafted pleadings and briefed counsel in 12 commercial disputes before the High Court." },
    ],
    mistakes: [
      "Naming clients or sharing confidential matter details.",
      "Not stating your enrolment and practice areas.",
      "Long lists of courses instead of matters handled.",
      "Dense legal language that is hard to scan.",
    ],
    related: ["office-administrator", "business-analyst", "hr-recruiter"],
    levelAdvice: [
      { level: "fresher", text: "Lead with your law degree, internships at firms or chambers, moot courts and publications." },
      { level: "experienced", text: "Show practice areas, matter types and sizes, and drafting work." },
      { level: "senior", text: "Show matters you lead, client relationships you manage and juniors you supervise." },
      { level: "manager", text: "As a partner or head of legal, lead with the practice or team you run and business outcomes." },
    ],
    faq: [
      { q: "Should a law graduate list internships?", a: "Yes. For early-career lawyers, internships with firms, chambers or courts are key experience. Give the practice area and what you drafted or researched." },
      { q: "How do I describe confidential matters?", a: "Use type, sector and value only, for example \"acquisition of a mid-size logistics company (₹300 crore)\". Never name clients without permission." },
    ],
  },
  {
    slug: "graphic-designer",
    category: "creative",
    level: "experienced",
    added: ADDED,
    title: "Graphic Designer Resume Example",
    shortTitle: "Graphic designer",
    role: "Graphic Designer",
    sampleName: "Tanya Kapoor",
    metaDescription:
      "Graphic designer resume example with brand, social and print work, Adobe Creative Cloud and Figma, portfolio tips, plus summary and bullet examples and FAQs.",
    intro:
      "Design hiring starts with your portfolio, but your resume decides whether anyone opens it. Show the brands and formats you design for, the volume and results of your work, and the tools you use, with a clear portfolio link.",
    summary:
      "Graphic designer with 5 years of experience in brand, social and print design for consumer brands. Designs 60+ assets a month in Adobe Creative Cloud and Figma, led a rebrand used across 120 stores, and improved social ad click-through by 28%.",
    experience: {
      role: "Graphic Designer",
      company: "Example Creative Agency",
      location: "Mumbai",
      start: "May 2022",
      bullets: [
        "Design 60+ social, digital and print assets a month for 6 consumer brands.",
        "Led the visual rebrand of a café chain, applied across 120 stores, packaging and social channels.",
        "Redesigned social ad templates with clearer hierarchy, raising click-through by 28% in A/B tests.",
        "Built a shared brand library in Figma that cut asset turnaround from 3 days to 1.",
      ],
    },
    previousExperience: {
      role: "Junior Graphic Designer",
      company: "Example Print and Media",
      location: "Pune",
      start: "Jul 2020",
      end: "Apr 2022",
      bullets: [
        "Designed brochures, catalogues and packaging for 20 clients.",
        "Prepared print-ready files and checked proofs with printers.",
      ],
    },
    certifications: [{ name: "Adobe Certified Professional in Graphic Design & Illustration", issuer: "Adobe", year: "2023" }],
    skills: [
      { label: "Design", items: ["Brand identity", "Social media creatives", "Packaging", "Print layout", "Typography"] },
      { label: "Tools", items: ["Photoshop", "Illustrator", "InDesign", "Figma", "After Effects (basic)"] },
      { label: "Ways of working", items: ["Design systems", "A/B testing", "Client presentations", "Print production"] },
    ],
    education: { degree: "B.Des", field: "Communication Design", institution: "Example Institute of Design", end: "2020" },
    keywords: ["graphic designer", "brand identity", "social media design", "Adobe Creative Cloud", "Photoshop", "Illustrator", "InDesign", "Figma", "packaging design", "typography"],
    tips: [
      "Put your portfolio link in the contact section.",
      "Show volume, brands and results, not just tools.",
      "Use a clean, readable template; let your portfolio show style.",
    ],
    templates: ["minimal", "skill-tags", "monogram"],
    guidance: [
      { heading: "Portfolio link, up front", text: "Add a working link (Behance, Dribbble or your own site) to the contact details. Choose 6–10 of your strongest pieces that match the job." },
      { heading: "Results matter in design too", text: "Click-through, sales, store rollouts and turnaround times show impact. Mention them where you have them." },
      { heading: "Readable beats decorative", text: "Applicant tracking systems struggle with heavily designed resumes. Keep the resume clean and save visual flair for the portfolio." },
    ],
    summaryExamples: [
      { label: "Brand and social", text: "Graphic designer with 5 years in brand and social design for consumer brands, producing 60+ assets a month and raising ad click-through by 28%." },
      { label: "Print and packaging", text: "Print and packaging designer with 6 years creating catalogues and packs for FMCG brands, with print-ready files approved first time 95% of the time." },
    ],
    bulletExamples: [
      { before: "Designed social media posts.", after: "Design 60+ social, digital and print assets a month for 6 consumer brands." },
      { before: "Worked on a rebrand.", after: "Led a café chain's rebrand, applied across 120 stores, packaging and social channels." },
      { before: "Made ad designs.", after: "Redesigned ad templates, raising click-through by 28% in A/B tests." },
    ],
    mistakes: [
      "No portfolio link, or a broken one.",
      "Rating tools with stars or bars instead of showing work.",
      "A resume so designed that applicant tracking systems can't read it.",
      "Showing client work you don't have permission to share.",
    ],
    related: ["digital-marketing", "career-change", "fresher"],
    levelAdvice: [
      { level: "fresher", text: "Lead with your portfolio, degree or course, internships and live projects. Show range and finish over volume." },
      { level: "experienced", text: "Show brands, formats, volume and results, with a focused portfolio." },
      { level: "senior", text: "Show campaigns or brands you lead creatively and juniors you guide." },
      { level: "manager", text: "As art director or design lead, show the team, brands and business results you are responsible for." },
    ],
    faq: [
      { q: "Should a graphic designer use a creative resume template?", a: "A simple, well-typeset template usually works best because it passes applicant tracking systems. Your portfolio is where your visual style should shine." },
      { q: "How many portfolio pieces should I include?", a: "Six to ten strong pieces that match the role, each with a line on the brief and your part in it." },
    ],
  },
  {
    slug: "electrician",
    category: "skilled-trades",
    level: "experienced",
    added: ADDED,
    title: "Electrician Resume Example",
    shortTitle: "Electrician",
    role: "Electrician",
    sampleName: "Ramesh Yadav",
    metaDescription:
      "Electrician resume example with industrial and building wiring, panels, maintenance and safety, ITI and wireman licence, plus summary and bullet examples and FAQs.",
    intro:
      "Employers hiring electricians want proof that you can work safely and fix problems quickly. Show your licence and training, the types of sites and equipment you work on, and your safety and breakdown record.",
    summary:
      "Licensed electrician (ITI, wireman licence) with 8 years of experience in industrial and commercial electrical work. Installs and maintains LT panels, motors and lighting, cut breakdown time on a production line by 40%, and has an 8-year record with no safety incident.",
    experience: {
      role: "Electrician — Maintenance",
      company: "Example Textile Mills Ltd.",
      location: "Surat",
      start: "Mar 2020",
      bullets: [
        "Maintain LT panels, 150 motors, starters and plant lighting across two production halls.",
        "Cut average breakdown repair time from 50 to 30 minutes by keeping a stock of critical spares at the line.",
        "Installed wiring and panels for 12 new looms, passing the electrical inspector's check first time.",
        "Follow lockout-tagout and permit-to-work on every job; no safety incidents in 8 years.",
      ],
    },
    previousExperience: {
      role: "Electrician",
      company: "Example Electrical Contractors",
      location: "Surat",
      start: "Jun 2017",
      end: "Feb 2020",
      bullets: [
        "Wired 40+ shops, offices and apartments, including distribution boards and earthing.",
        "Read drawings and prepared material lists for each job.",
      ],
    },
    certifications: [
      { name: "Wireman Licence", issuer: "State Electrical Licensing Board", year: "2018" },
      { name: "ITI — Electrician (NCVT)", issuer: "Example Government ITI", year: "2017" },
    ],
    training: [{ name: "Electrical safety and first aid", issuer: "Example Safety Council", year: "2023" }],
    skills: [
      { label: "Electrical work", items: ["LT panels", "Motor and starter repair", "Industrial wiring", "Building wiring", "Earthing"] },
      { label: "Maintenance", items: ["Fault finding", "Preventive maintenance", "Spares planning", "Reading drawings"] },
      { label: "Safety", items: ["Lockout-tagout", "Permit-to-work", "PPE", "First aid"] },
      { label: "Tools", items: ["Multimeter", "Megger", "Clamp meter", "Crimping tools"] },
    ],
    education: { degree: "ITI", field: "Electrician (NCVT)", institution: "Example Government ITI, Surat", end: "2017" },
    keywords: ["electrician", "wireman licence", "ITI electrician", "industrial maintenance", "LT panel", "motor repair", "fault finding", "wiring", "electrical safety", "lockout-tagout"],
    tips: [
      "Put your licence and ITI certificate near the top.",
      "Name the equipment and sites you work on.",
      "Show your safety record and how fast you fix breakdowns.",
    ],
    templates: ["classic", "contact-bar", "minimal"],
    guidance: [
      { heading: "Licence and training first", text: "Many employers can only hire licensed electricians. Make your licence, ITI and safety training easy to find." },
      { heading: "Equipment and sites", text: "Say where you work (factories, buildings, sites) and on what (panels, motors, lighting). This matches you to the right jobs." },
      { heading: "Safety and speed", text: "A clean safety record and fast, lasting repairs are what supervisors value most. Give numbers where you can." },
    ],
    summaryExamples: [
      { label: "Industrial maintenance", text: "Licensed electrician with 8 years in factory maintenance, keeping 150 motors and LT panels running and cutting breakdown time by 40%." },
      { label: "Building wiring", text: "Electrician with 5 years wiring homes, shops and offices, including distribution boards and earthing, with every job passing inspection." },
    ],
    bulletExamples: [
      { before: "Did maintenance work.", after: "Maintain LT panels, 150 motors and plant lighting across two production halls." },
      { before: "Repaired breakdowns.", after: "Cut breakdown repair time from 50 to 30 minutes by keeping critical spares at the line." },
      { before: "Followed safety rules.", after: "Follow lockout-tagout and permit-to-work on every job; no safety incidents in 8 years." },
    ],
    mistakes: [
      "Leaving out the licence or ITI certificate.",
      "A one-line resume with no equipment or site details.",
      "No mention of safety training.",
      "Personal details instead of skills.",
    ],
    related: ["electrical-engineer", "production-supervisor", "career-gap"],
    levelAdvice: [
      { level: "fresher", text: "Lead with your ITI, apprenticeship and the practical work you did in it, plus safety training." },
      { level: "experienced", text: "Show licence, equipment, sites, safety record and repair results." },
      { level: "senior", text: "As a senior electrician or charge-hand, show the jobs you lead and helpers you train." },
      { level: "manager", text: "As an electrical supervisor, show teams, sites and maintenance and safety results." },
    ],
    faq: [
      { q: "Does an electrician need a resume?", a: "Yes, especially for factory, building-maintenance and overseas jobs. A one-page resume with your licence, skills and safety record helps you get shortlisted." },
      { q: "Should I mention an apprenticeship?", a: "Yes. A completed apprenticeship (for example under the Apprentices Act) is valuable experience. List it with the company and duration." },
    ],
  },
];
