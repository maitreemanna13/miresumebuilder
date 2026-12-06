import type { ResumeExample } from "./types";

// All people, employers and figures are fictional and illustrative.
export const SOFTWARE_EXAMPLES: ResumeExample[] = [
  {
    slug: "python-developer",
    category: "software",
    level: "experienced",
    title: "Python Developer Resume Example",
    shortTitle: "Python developer",
    role: "Python Developer",
    sampleName: "Karthik Subramanian",
    metaDescription:
      "Python developer resume example with Django, FastAPI, APIs and testing, plus summary and bullet examples, common mistakes and ATS-friendly templates.",
    intro:
      "Python is used for web back ends, automation, data pipelines and machine learning, so your resume has to say which kind of Python developer you are. Lead with the frameworks and the problems you solve, then show the systems you've shipped.",
    summary:
      "Python developer with 4 years of experience building REST APIs in Django and FastAPI for a logistics platform. Comfortable across PostgreSQL, Celery, Docker and AWS, with a habit of writing tests before shipping.",
    experience: {
      role: "Python Developer",
      company: "Example Logistics Tech Pvt. Ltd.",
      location: "Bengaluru",
      start: "Aug 2022",
      bullets: [
        "Built a FastAPI shipment-tracking service that serves 3 million status lookups a day with a p95 response time under 120 ms.",
        "Moved slow label-generation jobs to Celery workers, cutting checkout time for warehouse staff from 9 seconds to under 2.",
        "Raised test coverage of the billing module from 38% to 82% with pytest and factory fixtures, ahead of a pricing change.",
        "Wrote the team's API style guide and reviewed 10–15 pull requests a week.",
      ],
    },
    previousExperience: {
      role: "Junior Software Engineer",
      company: "Example IT Solutions",
      location: "Chennai",
      start: "Jul 2021",
      end: "Jul 2022",
      bullets: [
        "Automated monthly client reports with Python and pandas, replacing 2 days of manual Excel work.",
        "Fixed 60+ bugs in a Django customer portal and added integration tests for the riskiest flows.",
      ],
    },
    skills: [
      { label: "Languages", items: ["Python", "SQL", "Bash"] },
      { label: "Frameworks", items: ["Django", "FastAPI", "Celery", "pytest"] },
      { label: "Data & infrastructure", items: ["PostgreSQL", "Redis", "Docker", "AWS (EC2, S3, SQS)", "GitHub Actions"] },
    ],
    education: { degree: "B.E.", field: "Information Technology", institution: "Example College of Engineering", end: "2021" },
    keywords: ["Python", "Django", "FastAPI", "REST APIs", "PostgreSQL", "Celery", "pytest", "Docker", "AWS", "microservices"],
    tips: [
      "Say which kind of Python you write: web, automation, data or ML.",
      "Name the framework versions only if the job post does.",
      "Include a GitHub link if it shows finished, tested code.",
    ],
    templates: ["compact-technical", "minimal", "contact-strip"],
    guidance: [
      {
        heading: "Position yourself in one line",
        text: "\"Python developer\" means different jobs at different companies. Your headline and summary should say whether you build APIs, automate workflows, write data pipelines or ship machine-learning features — and match it to the posting.",
      },
      {
        heading: "Show production experience",
        text: "Employers want people who have run code in production. Mention traffic, latency, background jobs, deployments and monitoring, and any incident you helped resolve.",
      },
      {
        heading: "Testing and code quality count",
        text: "Test coverage, code reviews, typing and CI pipelines separate professional Python from scripts. One bullet showing how you raised quality goes a long way.",
      },
    ],
    summaryExamples: [
      {
        label: "Backend APIs",
        text: "Python developer with 4 years of experience building REST APIs in Django and FastAPI for a logistics platform, with PostgreSQL, Celery and AWS. Writes tests before shipping and reviews code for a team of six.",
      },
      {
        label: "Automation",
        text: "Python developer with 3 years of experience automating finance and operations workflows with pandas, Airflow and REST integrations, saving about 60 hours of manual work a month.",
      },
      {
        label: "Early career",
        text: "Python developer with 1 year of experience in Django and PostgreSQL, and two personal projects in FastAPI deployed on AWS. Strong fundamentals in data structures and SQL.",
      },
    ],
    bulletExamples: [
      {
        before: "Developed APIs using FastAPI.",
        after: "Built a FastAPI shipment-tracking service that serves 3 million lookups a day with a p95 under 120 ms.",
      },
      {
        before: "Worked on background tasks.",
        after: "Moved label generation to Celery workers, cutting warehouse checkout time from 9 seconds to under 2.",
      },
      {
        before: "Wrote unit tests.",
        after: "Raised billing-module test coverage from 38% to 82% with pytest before a pricing change went live.",
      },
    ],
    mistakes: [
      "A skills list mixing Django, TensorFlow, Selenium and Flask with no sign of which you've used seriously.",
      "Describing scripts as \"applications\" without users, scale or deployment.",
      "Leaving out SQL and databases, which almost every Python role uses.",
      "Listing Python 2 experience as a strength in a modern role.",
    ],
    related: ["software-engineer", "data-engineer", "full-stack-developer"],
  },
  {
    slug: "java-developer",
    category: "software",
    level: "experienced",
    title: "Java Developer Resume Example",
    shortTitle: "Java developer",
    role: "Java Developer",
    sampleName: "Vikram Nair",
    metaDescription:
      "Java developer resume example with Spring Boot, microservices, Kafka and SQL, plus summary and bullet examples, common mistakes and ATS-friendly templates.",
    intro:
      "Java roles are usually in large, long-lived systems — banking, insurance, telecom, e-commerce — where reliability matters as much as features. Show the frameworks you know, the systems you've changed and the care you take with them.",
    summary:
      "Java developer with 5 years of experience building Spring Boot microservices for retail banking. Experienced with Kafka, Oracle and PostgreSQL, and in migrating legacy modules without disrupting customers.",
    experience: {
      role: "Senior Java Developer",
      company: "Example Bank Technology Centre",
      location: "Pune",
      start: "Mar 2023",
      bullets: [
        "Split a monolithic loan-servicing module into 4 Spring Boot microservices, cutting release time from monthly to weekly.",
        "Introduced Kafka events for repayment updates, removing a nightly batch and giving customers same-minute balances.",
        "Tuned Hibernate queries and connection pools, reducing p95 latency of the statement API from 1.4 s to 350 ms.",
        "Mentor 3 developers and lead design reviews for the lending squad.",
      ],
    },
    previousExperience: {
      role: "Java Developer",
      company: "Example Insurance Systems Ltd.",
      location: "Mumbai",
      start: "Jun 2021",
      end: "Feb 2023",
      bullets: [
        "Built REST APIs for policy renewals in Spring Boot, used by 2 partner apps.",
        "Wrote JUnit and Mockito tests that caught 3 regressions before a major release.",
      ],
    },
    skills: [
      { label: "Languages", items: ["Java 17", "SQL", "Kotlin (basic)"] },
      { label: "Frameworks", items: ["Spring Boot", "Spring Security", "Hibernate/JPA", "JUnit", "Mockito"] },
      { label: "Platforms", items: ["Apache Kafka", "Oracle", "PostgreSQL", "Docker", "Kubernetes", "Jenkins"] },
    ],
    education: { degree: "B.Tech", field: "Computer Science", institution: "Example Institute of Technology", end: "2021" },
    keywords: ["Java", "Spring Boot", "microservices", "Hibernate", "JPA", "Kafka", "REST APIs", "Oracle", "JUnit", "Kubernetes"],
    tips: [
      "Mention your Java version — employers moving to 17 or 21 look for it.",
      "Show both building new services and maintaining old ones.",
      "Name the domain (banking, insurance, telecom); it carries weight in Java hiring.",
    ],
    templates: ["compact-technical", "classic", "split-header"],
    guidance: [
      {
        heading: "Domain knowledge is a differentiator",
        text: "Java hiring is often domain-led: a bank values someone who understands loans, payments or compliance. Name the domain in your summary and let your bullets show you understood the business rules, not just the code.",
      },
      {
        heading: "Modernisation stories stand out",
        text: "Many Java teams are moving from monoliths to services, from batch to events, or from on-premise to cloud. If you've done any of that, make it a headline bullet with the before and after.",
      },
      {
        heading: "Show you can keep systems stable",
        text: "Performance tuning, test suites, safe migrations and incident handling all show judgement. These matter more in Java roles than knowing the newest library.",
      },
    ],
    summaryExamples: [
      {
        label: "Senior developer",
        text: "Java developer with 5 years of experience building Spring Boot microservices for retail banking, with Kafka, Oracle and PostgreSQL. Led the move of a loan-servicing monolith to services with weekly releases.",
      },
      {
        label: "Mid-level developer",
        text: "Java developer with 3 years of experience in Spring Boot and Hibernate for an insurance platform. Builds well-tested REST APIs and has supported two production releases a quarter.",
      },
    ],
    bulletExamples: [
      {
        before: "Worked on microservices migration.",
        after: "Split a loan-servicing monolith into 4 Spring Boot services, moving releases from monthly to weekly.",
      },
      {
        before: "Used Kafka in the project.",
        after: "Replaced a nightly batch with Kafka events so customers see repayments within a minute.",
      },
      {
        before: "Did performance tuning.",
        after: "Cut p95 latency of the statement API from 1.4 s to 350 ms by tuning Hibernate queries and connection pools.",
      },
    ],
    mistakes: [
      "Listing J2EE, Struts and EJB prominently for a modern Spring Boot role.",
      "Every bullet starting with \"Involved in\" — say what you did.",
      "No mention of testing in a domain where defects are expensive.",
      "Copying the project description from your company's client brief.",
    ],
    related: ["software-engineer", "full-stack-developer", "devops-engineer"],
  },
  {
    slug: "full-stack-developer",
    category: "software",
    level: "experienced",
    title: "Full Stack Developer Resume Example",
    shortTitle: "Full stack developer",
    role: "Full Stack Developer",
    sampleName: "Ishita Gupta",
    metaDescription:
      "Full stack developer resume example with React, Node.js, TypeScript and databases, plus summary and bullet examples, common mistakes and templates.",
    intro:
      "A full stack resume has to prove depth on both sides, not a shallow list of every framework. Show features you've owned end to end — from the database to the screen — and what changed for users.",
    summary:
      "Full stack developer with 4 years of experience in React, Node.js and TypeScript, building a B2B invoicing product from database schema to UI. Owns features end to end and cares about performance and accessibility.",
    experience: {
      role: "Full Stack Developer",
      company: "Example SaaS Pvt. Ltd.",
      location: "Hyderabad",
      start: "Jan 2023",
      bullets: [
        "Built the recurring-invoice feature end to end (PostgreSQL schema, Node.js API, React UI), now used by 4,000 businesses.",
        "Rewrote the dashboard in Next.js with server rendering, improving Largest Contentful Paint from 4.1 s to 1.6 s.",
        "Added role-based access control across 30 API routes and the UI, a requirement for two enterprise deals.",
        "Set up Playwright end-to-end tests for the 12 most-used flows, run on every pull request.",
      ],
    },
    previousExperience: {
      role: "Frontend Developer",
      company: "Example Digital Agency",
      location: "Remote",
      start: "Jul 2021",
      end: "Dec 2022",
      bullets: [
        "Delivered 9 client websites in React and Next.js, each scoring 90+ on Lighthouse accessibility.",
        "Built a reusable component library that cut new-project setup from a week to two days.",
      ],
    },
    skills: [
      { label: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Accessibility (WCAG)"] },
      { label: "Backend", items: ["Node.js", "Express", "REST", "GraphQL", "PostgreSQL", "Prisma"] },
      { label: "Tooling", items: ["Playwright", "Jest", "Docker", "Vercel", "AWS"] },
    ],
    education: { degree: "B.Tech", field: "Electronics and Communication", institution: "Example University", end: "2021" },
    keywords: ["full stack", "React", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "REST APIs", "GraphQL", "testing", "AWS"],
    tips: [
      "Show at least one feature you owned from database to UI.",
      "Link a live project or portfolio.",
      "Group skills into frontend, backend and tooling so depth is visible.",
    ],
    templates: ["minimal", "skill-tags", "two-column-balanced"],
    guidance: [
      {
        heading: "Prove both halves",
        text: "Hiring managers are wary of full stack developers who are really front-end or back-end developers with a few tutorials on the other side. Give one bullet that shows real back-end work (schemas, APIs, performance) and one that shows real front-end work (UX, accessibility, rendering).",
      },
      {
        heading: "End-to-end ownership",
        text: "The strongest evidence is a feature you took from idea to production. Say who used it and what changed: adoption, revenue, support tickets, speed.",
      },
      {
        heading: "Show your judgement",
        text: "Testing, performance, security and accessibility decisions show you can be trusted with a whole feature. Mention them alongside the frameworks.",
      },
    ],
    summaryExamples: [
      {
        label: "Product engineer",
        text: "Full stack developer with 4 years of experience in React, Node.js and TypeScript, owning invoicing features from database schema to UI for 4,000 business customers.",
      },
      {
        label: "Agency to product",
        text: "Full stack developer with 3 years of experience delivering React and Next.js sites for agency clients and building internal APIs in Node.js. Looking to bring that pace to a product team.",
      },
    ],
    bulletExamples: [
      {
        before: "Developed features using the MERN stack.",
        after: "Built recurring invoices end to end (schema, API, UI), now used by 4,000 businesses.",
      },
      {
        before: "Improved website speed.",
        after: "Moved the dashboard to server-rendered Next.js, improving LCP from 4.1 s to 1.6 s.",
      },
      {
        before: "Wrote tests.",
        after: "Added Playwright tests for the 12 most-used flows, run on every pull request.",
      },
    ],
    mistakes: [
      "A wall of 30 technologies with no grouping or evidence.",
      "Only tutorial projects (to-do lists, weather apps) for a mid-level role.",
      "No live links, when your work is literally on the web.",
      "Skipping security and access control in apps that handle customer data.",
    ],
    related: ["software-engineer", "python-developer", "java-developer"],
  },
  {
    slug: "devops-engineer",
    category: "software",
    level: "experienced",
    title: "DevOps Engineer Resume Example",
    shortTitle: "DevOps engineer",
    role: "DevOps Engineer",
    sampleName: "Rahul Verma",
    metaDescription:
      "DevOps engineer resume example with Kubernetes, Terraform, CI/CD and observability, plus summary and bullet examples, mistakes and ATS-friendly templates.",
    intro:
      "DevOps hiring is about outcomes for engineering teams: faster, safer releases, fewer incidents, lower cloud bills. Name your tools, but make every bullet about what got better for the people shipping code.",
    summary:
      "DevOps engineer with 5 years of experience running Kubernetes platforms on AWS for a fintech with 40 engineers. Built CI/CD and infrastructure-as-code that moved the team from weekly to daily releases, with on-call experience.",
    experience: {
      role: "DevOps Engineer",
      company: "Example Payments Pvt. Ltd.",
      location: "Bengaluru",
      start: "Apr 2022",
      bullets: [
        "Migrated 28 services from EC2 to Amazon EKS with Helm and Argo CD, enabling daily deploys with automatic rollback.",
        "Rebuilt the AWS estate in Terraform modules, so new environments take 40 minutes instead of 3 days.",
        "Cut monthly AWS spend by 31% through rightsizing, Savings Plans and spot capacity for batch jobs.",
        "Introduced Prometheus, Grafana and alert runbooks; mean time to recovery fell from 70 to 25 minutes.",
      ],
    },
    previousExperience: {
      role: "Systems Engineer",
      company: "Example Hosting Services",
      location: "Noida",
      start: "Jun 2020",
      end: "Mar 2022",
      bullets: [
        "Automated Linux server provisioning with Ansible across 200 virtual machines.",
        "Built Jenkins pipelines for 15 client applications, replacing manual FTP deployments.",
      ],
    },
    certifications: [
      { name: "Certified Kubernetes Administrator (CKA)", issuer: "The Linux Foundation", year: "2024" },
      { name: "AWS Certified SysOps Administrator – Associate", issuer: "Amazon Web Services", year: "2023" },
    ],
    skills: [
      { label: "Cloud & containers", items: ["AWS", "Kubernetes (EKS)", "Docker", "Helm"] },
      { label: "Automation", items: ["Terraform", "Ansible", "GitHub Actions", "Jenkins", "Argo CD"] },
      { label: "Observability", items: ["Prometheus", "Grafana", "Loki", "PagerDuty", "Linux", "Bash", "Python"] },
    ],
    education: { degree: "B.Tech", field: "Computer Science", institution: "Example Engineering College", end: "2020" },
    keywords: ["DevOps", "Kubernetes", "Terraform", "AWS", "CI/CD", "Docker", "Helm", "Prometheus", "infrastructure as code", "SRE"],
    tips: [
      "Quantify deploy frequency, recovery time and cloud cost.",
      "Mention on-call and incident work honestly.",
      "Put certifications in their own section with the year.",
    ],
    templates: ["compact-technical", "contact-strip", "minimal"],
    guidance: [
      {
        heading: "Measure what you improved",
        text: "The DORA measures — deployment frequency, lead time, change failure rate and time to recovery — are the language engineering leaders use. If you moved any of them, put the before and after in a bullet.",
      },
      {
        heading: "Cost is a feature",
        text: "Cloud spend is under scrutiny everywhere. A clear, honest saving with how you achieved it is one of the most persuasive lines on a DevOps resume.",
      },
      {
        heading: "Certifications help, experience decides",
        text: "CKA and cloud certifications get you past filters, but interviews probe real incidents and migrations. Make sure your bullets give an interviewer something to ask about.",
      },
    ],
    summaryExamples: [
      {
        label: "Platform engineer",
        text: "DevOps engineer with 5 years of experience running Kubernetes on AWS for a 40-engineer fintech. Built CI/CD and Terraform that took the team from weekly to daily releases and cut AWS spend by 31%.",
      },
      {
        label: "Moving from sysadmin",
        text: "Systems engineer with 4 years of Linux and networking experience, now building CI/CD pipelines and Terraform modules. CKA certified and running a personal Kubernetes cluster.",
      },
    ],
    bulletExamples: [
      {
        before: "Managed Kubernetes clusters.",
        after: "Migrated 28 services to Amazon EKS with Helm and Argo CD, enabling daily deploys with automatic rollback.",
      },
      {
        before: "Worked on cost optimisation.",
        after: "Cut monthly AWS spend by 31% through rightsizing, Savings Plans and spot capacity for batch jobs.",
      },
      {
        before: "Set up monitoring.",
        after: "Introduced Prometheus alerts and runbooks; mean time to recovery fell from 70 to 25 minutes.",
      },
    ],
    mistakes: [
      "A tool list with no outcomes: DevOps is judged on results for the team.",
      "Claiming Kubernetes expertise from a single tutorial cluster.",
      "Leaving out on-call and incident experience, which interviewers will ask about.",
      "Exposing real internal hostnames, IPs or client names in bullets.",
    ],
    related: ["aws-solutions-architect", "software-engineer", "data-engineer"],
  },
  {
    slug: "aws-solutions-architect",
    category: "software",
    level: "senior",
    title: "AWS Solutions Architect Resume Example",
    shortTitle: "AWS solutions architect",
    role: "AWS Solutions Architect",
    sampleName: "Sameer Joshi",
    metaDescription:
      "AWS solutions architect resume example with cloud migrations, Well-Architected reviews and cost optimisation, plus summary and bullet examples and templates.",
    intro:
      "An architect is hired for decisions, not tickets. Your resume should show the systems you designed, the trade-offs you made and what they delivered — in availability, security, cost and speed — along with the certifications employers expect.",
    summary:
      "AWS solutions architect with 9 years in software and infrastructure, the last 4 designing cloud platforms for healthcare and retail clients. Led 6 migrations to AWS and holds the Solutions Architect – Professional certification.",
    experience: {
      role: "Solutions Architect — AWS",
      company: "Example Cloud Consulting LLP",
      location: "Pune",
      start: "May 2022",
      bullets: [
        "Designed and led the migration of a hospital network's 70 applications to AWS, with zero unplanned downtime during cut-over.",
        "Defined a multi-account landing zone (Control Tower, SCPs, centralised logging) adopted as the standard for 12 client accounts.",
        "Ran Well-Architected reviews for 9 workloads; the remediation plans cut a retail client's annual AWS bill by ₹1.8 crore.",
        "Wrote architecture decision records and coached 5 engineers on AWS design patterns.",
      ],
    },
    previousExperience: {
      role: "Senior Software Engineer",
      company: "Example Retail Technology",
      location: "Bengaluru",
      start: "Jul 2017",
      end: "Apr 2022",
      bullets: [
        "Re-architected order processing on SQS, Lambda and DynamoDB to absorb 10× festive-sale traffic.",
        "Led the team's move from on-premise Jenkins to AWS CodePipeline.",
      ],
    },
    certifications: [
      { name: "AWS Certified Solutions Architect – Professional", issuer: "Amazon Web Services", year: "2024" },
      { name: "AWS Certified Security – Specialty", issuer: "Amazon Web Services", year: "2023" },
    ],
    skills: [
      { label: "AWS", items: ["EC2", "EKS", "Lambda", "RDS", "DynamoDB", "S3", "VPC", "IAM", "Control Tower"] },
      { label: "Architecture", items: ["Cloud migration", "Well-Architected Framework", "High availability", "Disaster recovery", "Cost optimisation"] },
      { label: "Tooling", items: ["Terraform", "CloudFormation", "Python", "Architecture decision records"] },
    ],
    education: { degree: "B.E.", field: "Computer Engineering", institution: "Example University", end: "2016" },
    keywords: ["AWS", "solutions architecture", "cloud migration", "Well-Architected", "landing zone", "IAM", "high availability", "disaster recovery", "cost optimisation", "Terraform"],
    tips: [
      "List AWS certifications with the year; they expire after three years.",
      "Describe decisions and trade-offs, not only services used.",
      "Two pages is fine at this level; keep the first page about architecture.",
    ],
    templates: ["split-header", "timeline", "compact-technical"],
    guidance: [
      {
        heading: "Show the decisions",
        text: "Anyone can list AWS services. Architects are hired for the choices between them. A bullet that says why you chose an approach — for resilience, cost or compliance — and what it achieved is worth five service names.",
      },
      {
        heading: "Business outcomes, not diagrams",
        text: "Migrations completed without downtime, availability targets met, audit findings closed, bills reduced: these are what clients and CTOs remember. Give the figure and the scale.",
      },
      {
        heading: "Keep certifications current",
        text: "Associate and Professional certifications are filters for many architect roles, especially at consultancies and partners. List them with the year and renew before they lapse.",
      },
    ],
    summaryExamples: [
      {
        label: "Consulting architect",
        text: "AWS solutions architect with 9 years in software and infrastructure, the last 4 designing cloud platforms for healthcare and retail clients. Led 6 migrations to AWS; AWS Solutions Architect – Professional.",
      },
      {
        label: "In-house architect",
        text: "Cloud architect with 7 years of experience at a single e-commerce company, designing event-driven systems on AWS that handle 10× traffic during sales while keeping infrastructure costs flat year on year.",
      },
    ],
    bulletExamples: [
      {
        before: "Handled cloud migration for a client.",
        after: "Led the migration of a hospital network's 70 applications to AWS with zero unplanned downtime during cut-over.",
      },
      {
        before: "Did cost optimisation.",
        after: "Ran Well-Architected reviews whose remediation cut a retail client's annual AWS bill by ₹1.8 crore.",
      },
      {
        before: "Created landing zone.",
        after: "Defined a multi-account landing zone adopted as the standard for 12 client accounts.",
      },
    ],
    mistakes: [
      "A resume that reads like an AWS service catalogue.",
      "Expired certifications listed without a year.",
      "Claiming sole credit for team migrations; say what you led.",
      "Naming confidential clients without permission; describe them by sector instead.",
    ],
    related: ["devops-engineer", "data-architect", "engineering-manager"],
  },
  {
    slug: "engineering-manager",
    category: "software",
    level: "manager",
    title: "Engineering Manager Resume Example",
    shortTitle: "Engineering manager",
    role: "Engineering Manager",
    sampleName: "Anand Krishnan",
    metaDescription:
      "Engineering manager resume example showing team leadership, delivery, hiring and technical direction, with summary and bullet examples and templates.",
    intro:
      "An engineering manager's resume should show three things: the teams you've built, what they delivered, and how you kept the technology healthy. Lead with scope and outcomes; keep a line of technical credibility.",
    summary:
      "Engineering manager with 12 years in software, the last 5 leading teams of 8–20 engineers in consumer fintech. Grew a team from 6 to 18, shipped a lending product to 1 million users and halved production incidents.",
    experience: {
      role: "Engineering Manager — Lending",
      company: "Example Fintech Pvt. Ltd.",
      location: "Bengaluru",
      start: "Jan 2022",
      bullets: [
        "Lead 3 squads (18 engineers, 2 tech leads) responsible for loan origination and repayments.",
        "Delivered a personal-loan product from approval to launch in 7 months; it reached 1 million users in its first year.",
        "Halved production incidents in 12 months by introducing service ownership, error budgets and blameless reviews.",
        "Hired 14 engineers and promoted 4, with 92% retention over two years.",
      ],
    },
    previousExperience: {
      role: "Tech Lead",
      company: "Example Payments Ltd.",
      location: "Bengaluru",
      start: "Apr 2018",
      end: "Dec 2021",
      bullets: [
        "Led a team of 6 building the merchant settlements platform in Java and Kafka.",
        "Designed the reconciliation service that cut settlement disputes by 40%.",
      ],
    },
    skills: [
      { label: "Leadership", items: ["Team building", "Hiring", "Performance management", "Coaching", "Stakeholder management"] },
      { label: "Delivery", items: ["Agile", "OKRs", "Roadmapping", "Incident management", "Engineering metrics"] },
      { label: "Technical", items: ["Java", "Microservices", "Kafka", "AWS", "System design"] },
    ],
    education: { degree: "B.Tech", field: "Computer Science", institution: "Example National Institute of Technology", end: "2013" },
    keywords: ["engineering manager", "people management", "hiring", "delivery", "agile", "OKRs", "system design", "stakeholder management", "incident management", "mentoring"],
    tips: [
      "Give team size and scope for every management role.",
      "Balance delivery, people and technical health in your bullets.",
      "Keep one line of hands-on technical context.",
    ],
    templates: ["timeline", "split-header", "executive"],
    guidance: [
      {
        heading: "Scope in one line",
        text: "Start each management role with its scope: number of engineers and leads, the product area and who you reported to. It lets a reader place you instantly.",
      },
      {
        heading: "Three kinds of results",
        text: "Show delivery (what shipped and its impact), people (hiring, growth, retention) and engineering health (incidents, velocity, quality). Managers who show only one look incomplete.",
      },
      {
        heading: "Stay technically credible",
        text: "Most engineering manager interviews include system design. A short technical skills group and a tech-lead role underneath keep that credibility without crowding the page.",
      },
    ],
    summaryExamples: [
      {
        label: "Experienced manager",
        text: "Engineering manager with 12 years in software, the last 5 leading 8–20 engineers in consumer fintech. Grew a team from 6 to 18, shipped a lending product to 1 million users and halved production incidents.",
      },
      {
        label: "First-time manager",
        text: "Tech lead moving into management, with 8 years in backend engineering and 2 years leading a team of 6. Ran hiring, sprint planning and one-to-ones while delivering the settlements platform.",
      },
    ],
    bulletExamples: [
      {
        before: "Managed a team of engineers.",
        after: "Lead 3 squads (18 engineers, 2 tech leads) responsible for loan origination and repayments.",
      },
      {
        before: "Responsible for hiring.",
        after: "Hired 14 engineers and promoted 4, with 92% retention over two years.",
      },
      {
        before: "Improved processes.",
        after: "Halved production incidents in 12 months with service ownership, error budgets and blameless reviews.",
      },
    ],
    mistakes: [
      "Bullets that are all technical with no sign of people leadership.",
      "\"Managed stakeholders\" with no outcome attached.",
      "Taking personal credit for what the team shipped; say \"led the team that…\".",
      "Three pages for 12 years; summarise roles older than ten years.",
    ],
    related: ["project-manager", "software-engineer", "aws-solutions-architect"],
  },
];
