// Job-description keyword matching. Deterministic and local: extracts the
// skills/terms a posting asks for and checks which already appear in the
// resume. It never suggests adding a keyword the user doesn't have — the
// UI frames missing keywords as "add only if true".

export interface KeywordResult {
  term: string;
  /** How many times the posting mentions it. */
  mentions: number;
  /** Mentioned in a line that reads like a requirement ("must", "required"…). */
  required: boolean;
  matched: boolean;
}

export interface JobMatch {
  score: number; // 0-100, weighted by importance
  keywords: KeywordResult[];
  matched: KeywordResult[];
  missing: KeywordResult[];
}

// Multi-word and punctuation-bearing terms the generic tokenizer would split
// or mangle. Not exhaustive — capitalised terms and acronyms are picked up
// separately — but covers common Indian job-market vocabulary.
const KNOWN_TERMS = [
  // Technology
  "machine learning", "deep learning", "data science", "data analysis", "data analytics",
  "data engineering", "data visualization", "natural language processing", "computer vision",
  "artificial intelligence", "generative ai", "large language models", "prompt engineering",
  "power bi", "google analytics", "microsoft excel", "advanced excel", "ms office", "google sheets",
  "node.js", "react.js", "next.js", "vue.js", "express.js", "asp.net", ".net", "c++", "c#",
  "spring boot", "rest api", "rest apis", "restful apis", "graphql", "microservices", "system design",
  "ci/cd", "unit testing", "test automation", "manual testing", "selenium", "devops",
  "cloud computing", "amazon web services", "google cloud", "microsoft azure",
  "object-oriented programming", "data structures", "version control",
  "cyber security", "information security", "network security",
  "ui/ux", "user experience", "user interface", "user research", "figma", "adobe xd",
  "full stack", "front end", "back end", "mobile development",
  // Business, finance, sales
  "project management", "product management", "stakeholder management", "vendor management",
  "people management", "team management", "change management", "risk management",
  "business analysis", "business development", "financial analysis", "financial modelling",
  "financial modeling", "financial reporting", "pivot tables", "vlookup", "accounts payable", "accounts receivable",
  "bank reconciliation", "gst", "tds", "tally erp", "tally prime", "sap fico", "income tax",
  "statutory compliance", "internal audit", "cost accounting", "budgeting", "forecasting",
  "lead generation", "b2b sales", "b2c sales", "key account management", "inside sales",
  "customer relationship management", "salesforce", "hubspot", "cold calling", "negotiation",
  "customer service", "customer support", "customer success", "client relationship",
  "supply chain", "inventory management", "procurement", "logistics", "operations management",
  "six sigma", "lean manufacturing", "quality assurance", "quality control",
  // Marketing & creative
  "digital marketing", "social media marketing", "content marketing", "email marketing",
  "performance marketing", "search engine optimization", "seo", "sem", "google ads",
  "meta ads", "brand management", "market research", "copywriting", "content writing",
  "graphic design", "adobe photoshop", "adobe illustrator", "video editing", "canva",
  // Healthcare & education
  "patient care", "clinical documentation", "electronic health records", "infection control",
  "bls", "acls", "medication administration", "lesson planning", "classroom management",
  "curriculum development", "student assessment", "cbse", "icse", "special education",
  // HR & general
  "talent acquisition", "end-to-end recruitment", "employee engagement", "payroll",
  "onboarding", "performance management", "hr operations",
  "communication skills", "problem solving", "critical thinking", "time management",
  "attention to detail", "cross-functional", "agile", "scrum", "kanban", "jira",
];

// Equivalents: if the resume contains any variant, the term counts as matched.
const SYNONYMS: Record<string, string[]> = {
  javascript: ["js", "javascript", "ecmascript"],
  typescript: ["ts", "typescript"],
  kubernetes: ["k8s", "kubernetes"],
  "machine learning": ["ml", "machine learning"],
  "artificial intelligence": ["ai", "artificial intelligence"],
  "natural language processing": ["nlp", "natural language processing"],
  postgresql: ["postgres", "postgresql"],
  "amazon web services": ["aws", "amazon web services"],
  aws: ["aws", "amazon web services"],
  "google cloud": ["gcp", "google cloud"],
  gcp: ["gcp", "google cloud"],
  "microsoft azure": ["azure", "microsoft azure"],
  "microsoft excel": ["excel", "ms excel", "microsoft excel", "advanced excel"],
  "advanced excel": ["advanced excel", "excel", "ms excel"],
  "search engine optimization": ["seo", "search engine optimization"],
  seo: ["seo", "search engine optimization"],
  "customer relationship management": ["crm", "customer relationship management"],
  crm: ["crm", "customer relationship management", "salesforce", "hubspot"],
  "react.js": ["react", "react.js", "reactjs"],
  react: ["react", "react.js", "reactjs"],
  "node.js": ["node", "node.js", "nodejs"],
  "next.js": ["next.js", "nextjs"],
  "vue.js": ["vue", "vue.js", "vuejs"],
  "ci/cd": ["ci/cd", "cicd", "continuous integration", "continuous delivery"],
  "ui/ux": ["ui/ux", "ux", "user experience", "ui design"],
  "financial modelling": ["financial modelling", "financial modeling"],
  "financial modeling": ["financial modelling", "financial modeling"],
  "tally erp": ["tally", "tally erp", "tally prime"],
  "tally prime": ["tally", "tally erp", "tally prime"],
  "rest api": ["rest", "rest api", "rest apis", "restful", "restful apis"],
  "rest apis": ["rest", "rest api", "rest apis", "restful", "restful apis"],
  "restful apis": ["rest", "rest api", "restful", "restful apis"],
  "end-to-end recruitment": ["end-to-end recruitment", "full-cycle recruitment", "recruitment"],
  "talent acquisition": ["talent acquisition", "recruitment", "hiring"],
};

const STOPWORDS = new Set(
  `a about above after again against all also am an and any are as at be because been before being
  below between both but by can could did do does doing down during each etc few for from further had
  has have having he her here hers him his how i if in into is it its itself just let me more most my
  no nor not now of off on once only or other our ours out over own same she should so some such than
  that the their them then there these they this those through to too under until up very was we were
  what when where which while who whom why will with would you your yours yourself
  ability able across additional advantage apply applicants applying based benefits best build building
  candidate candidates company competitive culture day days degree demonstrated desired develop
  developing environment equal excellent experience experienced familiarity fast field good great
  growth help highly ideal including industry job join knowledge least looking minimum must need needed
  new nice office opportunity paced part plus position preferred proven qualification qualifications
  related relevant required requirements responsibilities responsible role salary skills solid strong
  successful support team teams understanding using various well within work working world year years
  you'll we're who'll lpa ctc remote hybrid onsite location full time per annum immediate joiner joiners
  graduate bachelor bachelors master masters equivalent preferably
  engineer engineers developer developers manager managers executive associate intern interns lead
  senior junior trainee fresher freshers specialist professional professionals
  india bengaluru bangalore mumbai delhi ncr gurgaon gurugram noida pune hyderabad chennai kolkata
  ahmedabad jaipur kochi chandigarh indore coimbatore lucknow nagpur`
    .split(/\s+/)
    .filter(Boolean)
);

const REQUIRED_LINE_RE = /\b(must|required|requirement|mandatory|essential|minimum|need to have|should have)\b/i;

function normalize(text: string): string {
  return ` ${text.toLowerCase().replace(/[‘’]/g, "'").replace(/\s+/g, " ")} `;
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function termRegex(term: string): RegExp {
  // Custom boundaries so "c++", ".net" and "node.js" match as whole terms.
  return new RegExp(`(?<![a-z0-9+#])${escapeRegExp(term)}(?![a-z0-9+#])`, "gi");
}

function countMentions(haystack: string, term: string): number {
  return haystack.match(termRegex(term))?.length ?? 0;
}

/** Terms the posting asks for, most important first. */
export function extractKeywords(jobDescription: string, max = 30): Omit<KeywordResult, "matched">[] {
  const text = normalize(jobDescription);
  const lines = jobDescription.split(/\n|•|·|;/);
  const found = new Map<string, number>();

  for (const term of KNOWN_TERMS) {
    const n = countMentions(text, term);
    if (n) found.set(term, n);
  }

  // Proper nouns / product names (Salesforce, Kubernetes) and acronyms
  // (SQL, KPI) that aren't in the known list. Sentence-initial words are
  // skipped, since they're capitalised for grammar, not meaning.
  const capitalised = jobDescription.matchAll(
    /(?<![.!?\n•]\s*)(?<=\s|\(|,|\/)([A-Z][a-zA-Z0-9+#.]*[a-zA-Z0-9+#]|[A-Z]{2,6}s?)(?=[\s,.;:)/]|$)/g
  );
  for (const m of capitalised) {
    const raw = m[1].replace(/\.$/, "");
    const term = raw.toLowerCase();
    if (term.length < 2 || STOPWORDS.has(term) || /^\d+$/.test(term)) continue;
    if ([...found.keys()].some((k) => k.split(/[\s/]/).includes(term))) continue;
    found.set(term, countMentions(text, term) || 1);
  }

  // Repeated plain words are usually core to the role (e.g. "python" x3).
  const tokens = text.match(/[a-z][a-z0-9+#.]*[a-z0-9+#]/g) ?? [];
  const freq = new Map<string, number>();
  for (const t of tokens) {
    if (t.length < 3 || STOPWORDS.has(t)) continue;
    freq.set(t, (freq.get(t) ?? 0) + 1);
  }
  for (const [t, n] of freq) {
    if (n >= 3 && !found.has(t) && ![...found.keys()].some((k) => k.split(/[\s/]/).includes(t))) {
      found.set(t, n);
    }
  }

  const requiredLines = lines.filter((l) => REQUIRED_LINE_RE.test(l)).map(normalize).join(" ");

  return [...found.entries()]
    .map(([term, mentions]) => ({
      term,
      mentions,
      required: countMentions(requiredLines, term) > 0,
    }))
    .sort((a, b) => Number(b.required) - Number(a.required) || b.mentions - a.mentions)
    .slice(0, max);
}

export function resumeHasTerm(resumeText: string, term: string): boolean {
  const haystack = normalize(resumeText);
  const variants = SYNONYMS[term] ?? [term];
  return variants.some((v) => countMentions(haystack, v) > 0 || (v.endsWith("s") && countMentions(haystack, v.slice(0, -1)) > 0));
}

export function matchJobDescription(resumeText: string, jobDescription: string): JobMatch {
  const keywords = extractKeywords(jobDescription).map((k) => ({
    ...k,
    matched: resumeHasTerm(resumeText, k.term),
  }));
  const weight = (k: KeywordResult) => (k.required ? 2 : 1) + Math.min(k.mentions, 3) * 0.5;
  const total = keywords.reduce((s, k) => s + weight(k), 0);
  const earned = keywords.filter((k) => k.matched).reduce((s, k) => s + weight(k), 0);
  return {
    score: total ? Math.round((earned / total) * 100) : 0,
    keywords,
    matched: keywords.filter((k) => k.matched),
    missing: keywords.filter((k) => !k.matched),
  };
}
