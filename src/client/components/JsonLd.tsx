/**
 * Structured data for search engines (schema.org JSON-LD).
 * `<` is escaped so the JSON can never close the script tag early.
 * Data is static and comes from our own content files, never from user input.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
