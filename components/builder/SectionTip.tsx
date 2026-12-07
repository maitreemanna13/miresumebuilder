import { Lightbulb } from "lucide-react";
import type { SampleSection } from "@/lib/exampleDraft";

// Plain-language help for people writing a resume for the first time,
// shown at the top of the sections where most of them get stuck. Collapsed
// by default so experienced users can ignore it.
const TIPS: Partial<Record<SampleSection, { title: string; points: string[] }>> = {
  summary: {
    title: "What is a professional summary?",
    points: [
      "Two or three sentences at the top of your resume that say who you are professionally.",
      "Include your job title, years of experience, your main skills and one result you're proud of.",
      "Example: \"Accountant with 4 years of experience in GST filing and month-end closing, who cut reconciliation time by 30%.\"",
    ],
  },
  experience: {
    title: "How to describe your work experience",
    points: [
      "List your jobs with the most recent first: job title, employer, place and dates.",
      "Write 3 to 5 lines per job. Start each with an action word: managed, built, reduced, trained.",
      "Add a number where you honestly can: people, money, time saved, targets met. A result is stronger than a duty.",
    ],
  },
  skills: {
    title: "Which skills to include",
    points: [
      "Put similar skills in groups, such as \"Technical\", \"Software\" and \"People skills\".",
      "Use the same words as the job advert where they're true for you.",
      "Only list skills you could talk about in an interview.",
    ],
  },
  education: {
    title: "How to add your education",
    points: [
      "Start with your highest qualification: degree or diploma, subject, institution and year.",
      "Freshers can add marks, a final-year project or relevant subjects in a line below.",
      "You don't need school details below Class 12 unless an employer asks for them.",
    ],
  },
  certifications: {
    title: "How to add certifications",
    points: [
      "Give the exact name, the organisation that issued it and the year.",
      "Include licences and registrations your job needs, such as a nursing, pharmacy or electrical licence.",
      "Add only certificates you've actually earned; courses in progress can say \"in progress\".",
    ],
  },
  awards: {
    title: "How to describe an achievement or award",
    points: [
      "Say what the award was, who gave it and when.",
      "Add one short line on why you received it, if it isn't obvious.",
    ],
  },
};

export function SectionTip({ section }: { section: string }) {
  const tip = TIPS[section as SampleSection];
  if (!tip) return null;
  return (
    <details className="group mb-4 rounded-lg border border-line bg-blush/60 text-sm">
      <summary className="flex cursor-pointer list-none items-center gap-2 px-3 py-2 font-display font-medium text-ink marker:hidden">
        <Lightbulb aria-hidden className="h-4 w-4 shrink-0 text-accent-ink" />
        <span className="flex-1">{tip.title}</span>
        <span aria-hidden className="text-muted transition-transform group-open:rotate-45">+</span>
      </summary>
      <ul className="list-disc space-y-1.5 px-3 pb-3 pl-8 text-xs leading-5 text-muted">
        {tip.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </details>
  );
}
