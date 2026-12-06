import { RESUME_EXAMPLES, exampleTemplateId, exampleToResume, getResumeExample } from "@/lib/content/resumeExamples";

// The editable draft behind each resume example's "Use this example" button,
// built from the same content as the example page and prerendered at build
// time — opening an example costs no AI call and no server work.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return RESUME_EXAMPLES.map((e) => ({ slug: e.slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const example = getResumeExample(slug);
  if (!example) return Response.json({ error: "Unknown example" }, { status: 404 });
  return Response.json({
    slug: example.slug,
    title: example.title,
    templateId: exampleTemplateId(example),
    draft: exampleToResume(example),
  });
}
