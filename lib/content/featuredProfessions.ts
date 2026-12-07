// Professions featured across the site (homepage, empty editor, templates
// page), most of them outside IT. Kept as a light list of slugs and labels so
// client components can link to examples without loading the examples'
// content. check:templates verifies every slug is a real example.
export const FEATURED_PROFESSIONS: { slug: string; label: string }[] = [
  { slug: "civil-engineer", label: "Civil Engineer" },
  { slug: "mechanical-engineer", label: "Mechanical Engineer" },
  { slug: "electrical-engineer", label: "Electrical Engineer" },
  { slug: "teacher", label: "Teacher" },
  { slug: "accountant", label: "Accountant" },
  { slug: "nurse", label: "Nurse" },
  { slug: "pharmacist", label: "Pharmacist" },
  { slug: "sales-executive", label: "Sales Executive" },
  { slug: "hr-recruiter", label: "HR Recruiter" },
  { slug: "bank-relationship-manager", label: "Bank Relationship Manager" },
  { slug: "production-supervisor", label: "Production Supervisor" },
  { slug: "fresher", label: "Fresh Graduate" },
  { slug: "software-engineer", label: "Software Engineer" },
];

/** Preview cards on the homepage: a balance of technical and non-technical careers. */
export const HOME_PREVIEW_SLUGS = ["civil-engineer", "nurse", "accountant", "software-engineer"];
