import { Document, Packer, Paragraph, TextRun, HeadingLevel } from "docx";
import type { Resume, SectionId } from "@/lib/schema/resume";
import { formatDateRange } from "@/templates/shared/formatDateRange";
import { projectDetailLines } from "@/templates/shared/ExperienceProjects";
import { cleanBullet, languagesLine, sectionTitle } from "@/templates/shared/sectionTitles";

function bulletParagraphs(bullets: string[]): Paragraph[] {
  return bullets
    .map(cleanBullet)
    .filter(Boolean)
    .map((text) => new Paragraph({ text, bullet: { level: 0 } }));
}

// A single, template-independent, ATS-friendly layout — Word exports are
// used for parsing by applicant-tracking systems and further manual
// editing, not visual fidelity to the chosen on-screen template.
// Word page sizes in twentieths of a point.
const DOCX_PAGE = {
  A4: { width: 11906, height: 16838 },
  LETTER: { width: 12240, height: 15840 },
} as const;

export async function buildResumeDocx(resume: Resume, paperSize: keyof typeof DOCX_PAGE = "LETTER"): Promise<Buffer> {
  const children: Paragraph[] = [
    new Paragraph({ text: resume.contact.fullName || "Your Name", heading: HeadingLevel.TITLE }),
  ];

  if (resume.contact.headline) {
    children.push(new Paragraph({ text: resume.contact.headline }));
  }

  const contactLine = [
    resume.contact.email,
    resume.contact.phone,
    resume.contact.location,
    resume.contact.website,
    resume.contact.linkedin,
    resume.contact.github,
  ]
    .filter((v): v is string => Boolean(v && v.trim()))
    .join("   |   ");

  if (contactLine) {
    children.push(new Paragraph({ text: contactLine, spacing: { after: 200 } }));
  }

  for (const section of resume.sectionOrder) {
    const sectionParagraphs = buildSectionParagraphs(section, resume);
    if (sectionParagraphs.length === 0) continue;

    children.push(
      new Paragraph({
        text: sectionTitle(section, resume),
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 200, after: 100 },
      })
    );
    children.push(...sectionParagraphs);
  }

  const doc = new Document({ sections: [{ properties: { page: { size: DOCX_PAGE[paperSize] } }, children }] });
  return Packer.toBuffer(doc);
}

function buildSectionParagraphs(section: SectionId, resume: Resume): Paragraph[] {
  switch (section) {
    case "summary":
      return resume.summary.trim() ? [new Paragraph({ text: resume.summary })] : [];

    case "experience":
      return resume.experience.flatMap((entry) => {
        const paragraphs: Paragraph[] = [
          new Paragraph({
            children: [
              new TextRun({
                text: `${entry.role}${entry.company ? `, ${entry.company}` : ""}`,
                bold: true,
              }),
              new TextRun({
                text: `    ${formatDateRange(entry.startDate, entry.endDate, entry.current)}`,
                italics: true,
              }),
            ],
          }),
        ];
        if (entry.location) paragraphs.push(new Paragraph({ text: entry.location }));
        paragraphs.push(...bulletParagraphs(entry.bullets));
        let projectHeadingAdded = false;
        for (const project of entry.projects) {
          const projectBullets = project.bullets.filter((b) => b.trim());
          const details = projectDetailLines(project);
          if (details.length === 0 && projectBullets.length === 0) {
            continue;
          }
          if (!projectHeadingAdded) {
            paragraphs.push(
              new Paragraph({ children: [new TextRun({ text: "Project Details", bold: true })] })
            );
            projectHeadingAdded = true;
          }
          const duration = formatDateRange(project.startDate, project.endDate);
          details.forEach(([label, value], i) => {
            paragraphs.push(
              new Paragraph({
                children: [
                  new TextRun({ text: `${label}: `, bold: true }),
                  new TextRun({ text: value }),
                  ...(i === 0 && duration
                    ? [new TextRun({ text: `    ${duration}`, italics: true })]
                    : []),
                ],
              })
            );
          });
          if (details.length === 0 && duration) {
            paragraphs.push(new Paragraph({ children: [new TextRun({ text: duration, italics: true })] }));
          }
          for (const bullet of projectBullets) {
            paragraphs.push(new Paragraph({ text: cleanBullet(bullet), bullet: { level: 0 } }));
          }
        }
        return paragraphs;
      });

    case "education":
      return resume.education.flatMap((entry) => {
        const paragraphs: Paragraph[] = [
          new Paragraph({
            children: [
              new TextRun({
                text: `${entry.degree}${entry.fieldOfStudy ? `, ${entry.fieldOfStudy}` : ""}`,
                bold: true,
              }),
              new TextRun({
                text: `    ${formatDateRange(entry.startDate, entry.endDate)}`,
                italics: true,
              }),
            ],
          }),
          new Paragraph({
            text: `${entry.institution}${entry.gpa ? ` — GPA: ${entry.gpa}` : ""}`,
          }),
        ];
        for (const bullet of entry.bullets) {
          if (cleanBullet(bullet)) paragraphs.push(new Paragraph({ text: cleanBullet(bullet), bullet: { level: 0 } }));
        }
        return paragraphs;
      });

    case "skills":
      return resume.skills.map(
        (group) =>
          new Paragraph({
            children: [
              ...(group.label ? [new TextRun({ text: `${group.label}: `, bold: true })] : []),
              new TextRun({ text: group.items.join(", ") }),
            ],
          })
      );

    case "projects":
      return resume.projects.flatMap((entry) => {
        const paragraphs: Paragraph[] = [
          new Paragraph({
            children: [
              new TextRun({ text: entry.name, bold: true }),
              ...(entry.technologies.length > 0
                ? [new TextRun({ text: `    ${entry.technologies.join(", ")}`, italics: true })]
                : []),
            ],
          }),
        ];
        if (entry.description) paragraphs.push(new Paragraph({ text: entry.description }));
        for (const bullet of entry.bullets) {
          if (cleanBullet(bullet)) paragraphs.push(new Paragraph({ text: cleanBullet(bullet), bullet: { level: 0 } }));
        }
        return paragraphs;
      });

    case "certifications":
      return resume.certifications.map(
        (entry) =>
          new Paragraph({
            children: [
              new TextRun({ text: entry.name, bold: true }),
              ...(entry.issuer ? [new TextRun({ text: ` — ${entry.issuer}` })] : []),
              ...(entry.date ? [new TextRun({ text: `    ${entry.date}`, italics: true })] : []),
            ],
          })
      );

    case "awards":
      return resume.awards.flatMap((entry) => {
        const paragraphs: Paragraph[] = [
          new Paragraph({
            children: [
              new TextRun({ text: entry.name, bold: true }),
              ...(entry.issuer ? [new TextRun({ text: ` — ${entry.issuer}` })] : []),
              ...(entry.date ? [new TextRun({ text: `    ${entry.date}`, italics: true })] : []),
            ],
          }),
        ];
        if (entry.description) paragraphs.push(new Paragraph({ text: entry.description }));
        return paragraphs;
      });

    case "languages": {
      const line = languagesLine(resume);
      return line ? [new Paragraph({ text: line })] : [];
    }

    case "custom":
      return (resume.customSection?.items ?? [])
        .filter((item) => item.title.trim())
        .flatMap((item) => [
          new Paragraph({
            children: [
              new TextRun({ text: item.title, bold: true }),
              ...(item.subtitle ? [new TextRun({ text: ` — ${item.subtitle}` })] : []),
              ...(item.date ? [new TextRun({ text: `    ${item.date}`, italics: true })] : []),
            ],
          }),
          ...bulletParagraphs(item.bullets),
        ]);

    default:
      return [];
  }
}
