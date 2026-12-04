/**
 * Structured data for search engines. Only ever pass objects built from our
 * own source files — never user input. `<` is escaped so a string can't
 * close the script tag.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }}
    />
  );
}
