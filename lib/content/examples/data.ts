import type { ResumeExample } from "./types";

// All people, employers and figures are fictional and illustrative.
export const DATA_EXAMPLES: ResumeExample[] = [
  {
    slug: "data-engineer",
    category: "data",
    level: "experienced",
    title: "Data Engineer Resume Example",
    shortTitle: "Data engineer",
    role: "Data Engineer",
    sampleName: "Pooja Reddy",
    metaDescription:
      "Data engineer resume example with SQL, Spark, Airflow and cloud data pipelines, plus summary and bullet examples, common mistakes and ATS-friendly templates.",
    intro:
      "Data engineers are judged on whether the data arrives correct, on time and at a sensible cost. Name your stack — SQL, Spark, an orchestrator, a warehouse, a cloud — then show the pipelines you built and who relied on them.",
    summary:
      "Data engineer with 4 years of experience building batch and streaming pipelines on AWS with Spark, Airflow and Snowflake. Delivers reliable, tested data to analytics and finance teams, and cares about cost and data quality.",
    experience: {
      role: "Data Engineer",
      company: "Example Quick Commerce Pvt. Ltd.",
      location: "Gurugram",
      start: "Jun 2022",
      bullets: [
        "Built Airflow and PySpark pipelines that load 1.2 billion order events a month into Snowflake, with 99.7% on-time delivery.",
        "Replaced 40 hand-written SQL jobs with dbt models and tests, catching 25 data-quality issues before they reached dashboards.",
        "Moved clickstream ingestion from hourly batch to Kafka streaming, giving the pricing team 5-minute-fresh data.",
        "Cut Snowflake compute costs by 35% through clustering, warehouse auto-suspend and pruning unused models.",
      ],
    },
    previousExperience: {
      role: "Associate Data Engineer",
      company: "Example Analytics Services",
      location: "Hyderabad",
      start: "Jul 2021",
      end: "May 2022",
      bullets: [
        "Wrote Python ETL jobs that moved data from 6 client systems into Amazon Redshift.",
        "Documented source-to-target mappings for 120 tables used by the reporting team.",
      ],
    },
    skills: [
      { label: "Languages", items: ["SQL", "Python", "PySpark"] },
      { label: "Data platform", items: ["Apache Spark", "Airflow", "dbt", "Kafka", "Snowflake", "Amazon Redshift"] },
      { label: "Cloud & practice", items: ["AWS (S3, Glue, EMR)", "Data modelling", "Data quality testing", "Git", "Docker"] },
    ],
    education: { degree: "B.Tech", field: "Computer Science", institution: "Example Institute of Technology", end: "2021" },
    keywords: ["data engineering", "ETL", "ELT", "SQL", "Python", "Spark", "Airflow", "dbt", "Snowflake", "data pipelines", "data modelling", "AWS"],
    tips: [
      "Give data volumes and freshness for your main pipelines.",
      "Mention testing and data quality, not just movement of data.",
      "Say who consumed the data: analysts, finance, ML, product.",
    ],
    templates: ["compact-technical", "minimal", "contact-strip"],
    guidance: [
      {
        heading: "Volume, freshness, reliability",
        text: "Hiring managers want to know how much data you moved, how fresh it was and how often it arrived on time. These three numbers turn a pipeline from a task into an achievement.",
      },
      {
        heading: "Data quality is part of the job",
        text: "Tests, contracts, monitoring and documentation show you build data people can trust. A bullet about catching bad data before it hit a dashboard is often more convincing than one about scale.",
      },
      {
        heading: "Show the downstream impact",
        text: "Say who used your data and what it enabled — faster finance close, real-time pricing, a new machine-learning model. It connects engineering work to the business.",
      },
    ],
    summaryExamples: [
      {
        label: "Mid-level",
        text: "Data engineer with 4 years of experience building batch and streaming pipelines on AWS with Spark, Airflow and Snowflake, delivering tested data to analytics and finance teams.",
      },
      {
        label: "From analyst to engineer",
        text: "Data analyst turned data engineer with 3 years of SQL experience and 1 year building Airflow and dbt pipelines. Brings an analyst's understanding of what the business needs from data.",
      },
    ],
    bulletExamples: [
      {
        before: "Created ETL pipelines using Airflow.",
        after: "Built Airflow and PySpark pipelines loading 1.2 billion events a month into Snowflake, 99.7% on time.",
      },
      {
        before: "Worked on data quality.",
        after: "Replaced 40 SQL jobs with tested dbt models, catching 25 issues before they reached dashboards.",
      },
      {
        before: "Optimised Snowflake usage.",
        after: "Cut Snowflake compute costs by 35% with clustering, auto-suspend and pruning unused models.",
      },
    ],
    mistakes: [
      "Listing Hadoop, Hive, Spark, Flink and Beam with no evidence of which you used.",
      "No data volumes, freshness or reliability figures.",
      "Ignoring cost in a role where cloud bills are watched closely.",
      "Describing the tools instead of the business problem the pipeline solved.",
    ],
    related: ["senior-data-engineer", "databricks-engineer", "data-analyst"],
  },
  {
    slug: "senior-data-engineer",
    category: "data",
    level: "senior",
    title: "Senior Data Engineer Resume Example",
    shortTitle: "Senior data engineer",
    role: "Senior Data Engineer",
    sampleName: "Manish Agarwal",
    metaDescription:
      "Senior data engineer resume example showing platform design, data modelling, leadership and cost control, with summary and bullet examples and templates.",
    intro:
      "At senior level you're hired to design the platform, not just build pipelines on it. Show architecture choices, standards you set, the engineers you guided and the measurable results for the business.",
    summary:
      "Senior data engineer with 8 years of experience, leading the design of a lakehouse platform on AWS for a 3,000-person insurer. Sets modelling and quality standards for 9 engineers and partners with analytics and actuarial teams.",
    experience: {
      role: "Senior Data Engineer",
      company: "Example General Insurance Ltd.",
      location: "Mumbai",
      start: "Feb 2022",
      bullets: [
        "Designed a lakehouse on S3, Delta Lake and Spark that replaced 3 legacy warehouses and cut reporting lag from 2 days to 2 hours.",
        "Defined data-modelling, naming and testing standards now used by all 9 engineers across 4 domains.",
        "Led the build of a claims data mart that let actuaries refresh loss-ratio models weekly instead of quarterly.",
        "Introduced data contracts with 5 source teams, reducing pipeline breakages from schema changes by 70%.",
        "Mentor 3 data engineers; two were promoted within 18 months.",
      ],
    },
    previousExperience: {
      role: "Data Engineer",
      company: "Example Telecom Services",
      location: "Pune",
      start: "Jul 2017",
      end: "Jan 2022",
      bullets: [
        "Built Spark jobs processing 4 TB of call-detail records a day for billing and fraud analytics.",
        "Migrated 300 Oozie workflows to Airflow with no missed billing cycles.",
      ],
    },
    skills: [
      { label: "Architecture", items: ["Lakehouse", "Data modelling (Kimball, Data Vault)", "Data contracts", "Data governance"] },
      { label: "Platform", items: ["Apache Spark", "Delta Lake", "Airflow", "dbt", "Kafka", "AWS"] },
      { label: "Leadership", items: ["Technical design reviews", "Mentoring", "Stakeholder management", "Cost management"] },
    ],
    education: { degree: "M.Tech", field: "Computer Science", institution: "Example University", end: "2017" },
    keywords: ["senior data engineer", "data architecture", "lakehouse", "Spark", "Delta Lake", "data modelling", "data governance", "Airflow", "AWS", "mentoring"],
    tips: [
      "Lead with platform design, not individual pipelines.",
      "Show standards and practices other engineers adopted.",
      "Include mentoring and cross-team influence.",
    ],
    templates: ["timeline", "compact-technical", "split-header"],
    guidance: [
      {
        heading: "Design over delivery",
        text: "A senior data engineer resume should open with architecture: the platform you designed, why, and what it replaced. Individual pipelines belong in the earlier roles.",
      },
      {
        heading: "Multiply other engineers",
        text: "Standards, templates, reviews and mentoring are how seniors scale. Show where your decisions were adopted by others and how that improved quality or speed.",
      },
      {
        heading: "Speak the business's language",
        text: "Reporting lag, model refresh cycles, regulatory reports, cost per query: translate platform work into outcomes the data's users care about.",
      },
    ],
    summaryExamples: [
      {
        label: "Platform lead",
        text: "Senior data engineer with 8 years of experience, leading the design of a lakehouse on AWS for a 3,000-person insurer. Sets modelling and quality standards for 9 engineers.",
      },
      {
        label: "Streaming specialist",
        text: "Senior data engineer with 7 years in real-time data, designing Kafka and Flink pipelines that process 50,000 events a second for fraud detection at a payments company.",
      },
    ],
    bulletExamples: [
      {
        before: "Worked on the new data platform.",
        after: "Designed a lakehouse that replaced 3 legacy warehouses and cut reporting lag from 2 days to 2 hours.",
      },
      {
        before: "Created standards for the team.",
        after: "Defined modelling, naming and testing standards now used by all 9 engineers across 4 domains.",
      },
      {
        before: "Coordinated with source teams.",
        after: "Introduced data contracts with 5 source teams, cutting schema-change breakages by 70%.",
      },
    ],
    mistakes: [
      "A senior resume that reads like a junior one: lists of pipelines and tools.",
      "No mention of mentoring, reviews or standards.",
      "Leaving out governance and security in regulated industries.",
      "Three pages of project detail; keep older roles to two bullets.",
    ],
    related: ["data-engineer", "data-architect", "databricks-engineer"],
  },
  {
    slug: "data-architect",
    category: "data",
    level: "senior",
    title: "Data Architect Resume Example",
    shortTitle: "Data architect",
    role: "Data Architect",
    sampleName: "Lakshmi Venkatesh",
    metaDescription:
      "Data architect resume example covering enterprise data strategy, modelling, governance and cloud platforms, with summary and bullet examples and templates.",
    intro:
      "A data architect connects business strategy to data design. Your resume should show the enterprise-level decisions you've owned — platforms, models, governance — and how they changed what the organisation could do with its data.",
    summary:
      "Data architect with 13 years in data, the last 5 setting enterprise data architecture for a private bank. Designed the bank's cloud data platform and governance model, and led a data team of 25 through a regulatory reporting overhaul.",
    experience: {
      role: "Lead Data Architect",
      company: "Example Private Bank Ltd.",
      location: "Mumbai",
      start: "Mar 2021",
      bullets: [
        "Defined the target data architecture and 3-year roadmap approved by the CIO and Chief Risk Officer.",
        "Designed an Azure-based data platform consolidating 14 source systems, retiring 2 on-premise warehouses.",
        "Led the redesign of regulatory reporting data flows, cutting report preparation from 12 days to 4.",
        "Set up a data governance council, data catalogue and ownership model covering 1,800 critical data elements.",
      ],
    },
    previousExperience: {
      role: "Data Modelling Lead",
      company: "Example Financial Services",
      location: "Bengaluru",
      start: "Jun 2016",
      end: "Feb 2021",
      bullets: [
        "Built the enterprise customer data model used by 6 business units.",
        "Led a team of 5 modellers delivering the bank's first single customer view.",
      ],
    },
    certifications: [{ name: "Certified Data Management Professional (CDMP)", issuer: "DAMA International", year: "2022" }],
    skills: [
      { label: "Architecture", items: ["Enterprise data architecture", "Data strategy", "Data modelling", "Master data management"] },
      { label: "Governance", items: ["Data governance", "Data quality", "Metadata management", "Regulatory reporting"] },
      { label: "Platforms", items: ["Azure Synapse", "Azure Data Factory", "Databricks", "SQL Server", "Erwin"] },
    ],
    education: { degree: "MCA", field: "Computer Applications", institution: "Example University", end: "2012" },
    keywords: ["data architecture", "data strategy", "data governance", "data modelling", "master data management", "Azure", "Databricks", "regulatory reporting", "metadata", "enterprise architecture"],
    tips: [
      "Show the decisions you owned and who approved them.",
      "Name the regulatory or business drivers behind your designs.",
      "Keep the tools section short; architecture is the point.",
    ],
    templates: ["executive", "timeline", "split-header"],
    guidance: [
      {
        heading: "Strategy, then design",
        text: "Open with the architectural direction you set and the leaders it was approved by. Data architects are hired for judgement at the organisation level, and the first lines of your resume should prove you've exercised it.",
      },
      {
        heading: "Governance is a selling point",
        text: "Ownership models, catalogues, quality rules and regulatory compliance are where many data programmes fail. If you've made governance work, give it a bullet with scope and results.",
      },
      {
        heading: "Translate for executives",
        text: "Your readers often include CIOs and business heads. Describe outcomes in their terms: reporting time, regulatory risk, cost, faster product launches.",
      },
    ],
    summaryExamples: [
      {
        label: "Enterprise architect",
        text: "Data architect with 13 years in data, the last 5 setting enterprise data architecture for a private bank. Designed its cloud data platform and governance model.",
      },
      {
        label: "From senior engineer",
        text: "Senior data engineer moving into architecture, with 9 years of experience and 2 years designing the data platform and modelling standards for a 2,000-person retailer.",
      },
    ],
    bulletExamples: [
      {
        before: "Created the data architecture roadmap.",
        after: "Defined the target data architecture and 3-year roadmap approved by the CIO and Chief Risk Officer.",
      },
      {
        before: "Worked on regulatory reporting.",
        after: "Redesigned regulatory reporting data flows, cutting report preparation from 12 days to 4.",
      },
      {
        before: "Implemented data governance.",
        after: "Set up a governance council, catalogue and ownership model covering 1,800 critical data elements.",
      },
    ],
    mistakes: [
      "A list of tools with no sign of strategy or decisions.",
      "Describing governance as a document rather than a working practice.",
      "No mention of who sponsored or approved your designs.",
      "Over-technical language for a reader who may be a business executive.",
    ],
    related: ["senior-data-engineer", "aws-solutions-architect", "data-engineer"],
  },
  {
    slug: "databricks-engineer",
    category: "data",
    level: "experienced",
    title: "Databricks Engineer Resume Example",
    shortTitle: "Databricks engineer",
    role: "Databricks Data Engineer",
    sampleName: "Siddharth Rao",
    metaDescription:
      "Databricks engineer resume example with Spark, Delta Lake, Unity Catalog and lakehouse pipelines, plus summary and bullet examples, mistakes and templates.",
    intro:
      "Databricks roles look for hands-on depth in Spark and Delta Lake, plus the platform features that make a lakehouse work in production: Unity Catalog, workflows, cluster policies and cost control. Show all three.",
    summary:
      "Data engineer with 5 years of experience, 3 of them building lakehouse pipelines on Databricks for a consumer-goods company. Skilled in PySpark, Delta Live Tables and Unity Catalog, with a focus on reliability and cost.",
    experience: {
      role: "Data Engineer — Databricks",
      company: "Example Consumer Goods Ltd.",
      location: "Bengaluru",
      start: "Jan 2023",
      bullets: [
        "Built medallion-architecture pipelines (bronze, silver, gold) in Delta Live Tables for sales and supply-chain data from 18 countries.",
        "Migrated 600 tables to Unity Catalog with row-level security, passing an internal data-access audit with no findings.",
        "Reduced Databricks spend by 28% with cluster policies, job clusters and Photon for heavy SQL workloads.",
        "Tuned Spark jobs with partitioning and Z-ordering, cutting the daily demand-forecast load from 3 hours to 50 minutes.",
      ],
    },
    previousExperience: {
      role: "Big Data Developer",
      company: "Example IT Services Ltd.",
      location: "Chennai",
      start: "Jul 2020",
      end: "Dec 2022",
      bullets: [
        "Developed PySpark jobs on Azure HDInsight for a retail client's daily sales reporting.",
        "Wrote unit tests for Spark transformations using pytest and chispa.",
      ],
    },
    certifications: [
      { name: "Databricks Certified Data Engineer Professional", issuer: "Databricks", year: "2024" },
      { name: "Microsoft Certified: Azure Data Engineer Associate", issuer: "Microsoft", year: "2023" },
    ],
    skills: [
      { label: "Databricks", items: ["Delta Lake", "Delta Live Tables", "Unity Catalog", "Workflows", "Databricks SQL"] },
      { label: "Engineering", items: ["PySpark", "Spark SQL", "Python", "Structured Streaming", "Performance tuning"] },
      { label: "Cloud", items: ["Azure Data Lake Storage", "Azure Data Factory", "Git", "CI/CD for notebooks"] },
    ],
    education: { degree: "B.E.", field: "Computer Science", institution: "Example College of Engineering", end: "2020" },
    keywords: ["Databricks", "Delta Lake", "PySpark", "Spark SQL", "Unity Catalog", "Delta Live Tables", "lakehouse", "medallion architecture", "Azure", "performance tuning"],
    tips: [
      "Name the Databricks features you've used in production.",
      "Show performance tuning and cost control with figures.",
      "List Databricks certifications with the year.",
    ],
    templates: ["compact-technical", "skill-tags", "minimal"],
    guidance: [
      {
        heading: "Platform depth, not just Spark",
        text: "Many candidates know PySpark. Fewer have run Unity Catalog, workflows, cluster policies and CI/CD for notebooks in production. If you have, say so with scale and results.",
      },
      {
        heading: "Performance and cost",
        text: "Databricks bills grow quickly. Bullets that show faster jobs and lower spend — with how you achieved them — are some of the strongest you can write.",
      },
      {
        heading: "Governance and security",
        text: "Unity Catalog migrations, access controls and audits are increasingly what enterprises hire Databricks engineers for. Give them a bullet if you've done the work.",
      },
    ],
    summaryExamples: [
      {
        label: "Lakehouse engineer",
        text: "Data engineer with 5 years of experience, 3 on Databricks, building Delta Live Tables pipelines and leading a Unity Catalog migration for a consumer-goods company.",
      },
      {
        label: "Spark specialist",
        text: "Big data engineer with 4 years of PySpark experience, tuning large Spark workloads on Databricks and cutting job runtimes by more than half for a retail analytics team.",
      },
    ],
    bulletExamples: [
      {
        before: "Worked on Databricks pipelines.",
        after: "Built bronze-silver-gold pipelines in Delta Live Tables for sales and supply data from 18 countries.",
      },
      {
        before: "Migrated to Unity Catalog.",
        after: "Migrated 600 tables to Unity Catalog with row-level security; the access audit found no issues.",
      },
      {
        before: "Optimised Spark jobs.",
        after: "Cut the daily forecast load from 3 hours to 50 minutes with partitioning and Z-ordering.",
      },
    ],
    mistakes: [
      "Saying \"Databricks\" without naming the features you've used.",
      "No cost or performance figures in a platform known for both.",
      "Listing a certification you're still preparing for as if you hold it.",
      "Describing notebooks as production pipelines without scheduling, testing or monitoring.",
    ],
    related: ["data-engineer", "senior-data-engineer", "data-scientist"],
  },
  {
    slug: "data-scientist",
    category: "data",
    level: "experienced",
    title: "Data Scientist Resume Example",
    shortTitle: "Data scientist",
    role: "Data Scientist",
    sampleName: "Ayesha Khan",
    metaDescription:
      "Data scientist resume example with machine learning, experimentation and Python, showing models that changed business results. Summary and bullet examples.",
    intro:
      "Data science resumes often list algorithms. Hiring managers want the opposite: the business problem, what you built, how you tested it, and what it changed. Show models in production and experiments that informed decisions.",
    summary:
      "Data scientist with 4 years of experience building and deploying machine-learning models in consumer lending. Built a credit-risk model now used for 40% of approvals, and runs the team's A/B testing practice.",
    experience: {
      role: "Data Scientist",
      company: "Example Consumer Finance Ltd.",
      location: "Mumbai",
      start: "Aug 2022",
      bullets: [
        "Built a gradient-boosted credit-risk model (XGBoost) that lowered 90-day defaults by 12% at the same approval rate.",
        "Deployed the model with the ML platform team using MLflow and a monitoring dashboard for drift and stability.",
        "Designed and analysed 15 A/B tests on onboarding and pricing; 6 changes shipped, lifting completed applications by 9%.",
        "Explained model decisions to the risk committee using SHAP values and documented them for audit.",
      ],
    },
    previousExperience: {
      role: "Data Analyst",
      company: "Example E-commerce Pvt. Ltd.",
      location: "Bengaluru",
      start: "Jul 2020",
      end: "Jul 2022",
      bullets: [
        "Built a customer-churn analysis in Python that informed a retention campaign for 200,000 users.",
        "Created SQL datasets and dashboards for the marketing team.",
      ],
    },
    skills: [
      { label: "Modelling", items: ["Machine learning", "XGBoost", "scikit-learn", "Statistics", "A/B testing", "Model explainability (SHAP)"] },
      { label: "Programming", items: ["Python", "SQL", "pandas", "PySpark"] },
      { label: "MLOps", items: ["MLflow", "Docker", "Model monitoring", "Git"] },
    ],
    education: { degree: "M.Sc.", field: "Statistics", institution: "Example University", end: "2020" },
    keywords: ["data science", "machine learning", "Python", "SQL", "statistics", "A/B testing", "XGBoost", "scikit-learn", "MLflow", "model deployment"],
    tips: [
      "Lead with the business result, then the method.",
      "Show at least one model that reached production.",
      "Mention experimentation and explaining results to non-experts.",
    ],
    templates: ["minimal", "compact-technical", "underline-accent"],
    guidance: [
      {
        heading: "Impact before algorithms",
        text: "\"Built a random forest\" tells a hiring manager nothing. \"Lowered defaults by 12% at the same approval rate\" tells them everything. Put the business outcome first and the technique second.",
      },
      {
        heading: "Production experience is scarce",
        text: "Many candidates have notebooks; fewer have models running in production with monitoring. If you've deployed, retrained or monitored a model, make that prominent.",
      },
      {
        heading: "Show you can explain",
        text: "Data scientists influence decisions through other people. Mention presenting to leadership, writing model documentation or explaining results to regulators.",
      },
    ],
    summaryExamples: [
      {
        label: "Applied ML",
        text: "Data scientist with 4 years of experience building and deploying machine-learning models in consumer lending. Built a credit-risk model used for 40% of approvals and runs the team's A/B testing practice.",
      },
      {
        label: "Early career",
        text: "Data scientist with an M.Sc. in Statistics and 1 year of experience in forecasting and customer segmentation for a retail chain, using Python, SQL and scikit-learn.",
      },
    ],
    bulletExamples: [
      {
        before: "Built a credit-risk model using XGBoost.",
        after: "Built a credit-risk model that lowered 90-day defaults by 12% at the same approval rate.",
      },
      {
        before: "Ran A/B tests.",
        after: "Designed and analysed 15 A/B tests; 6 changes shipped, lifting completed applications by 9%.",
      },
      {
        before: "Presented model results.",
        after: "Explained model decisions to the risk committee with SHAP values and documented them for audit.",
      },
    ],
    mistakes: [
      "A list of algorithms and libraries with no business outcomes.",
      "Kaggle rankings as the main evidence for a mid-level role.",
      "Accuracy figures with no baseline or business meaning.",
      "Leaving out SQL, which most data science roles use daily.",
    ],
    related: ["data-analyst", "data-engineer", "databricks-engineer"],
  },
];
