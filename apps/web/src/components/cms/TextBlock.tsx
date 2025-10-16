import type { TextBlockFields } from "@/lib/contentful/types";

interface TextBlockProps {
  data: TextBlockFields;
}

export function TextBlock({ data }: TextBlockProps) {
  const { title, content, alignment = "left" } = data;

  const alignmentClass =
    alignment === "center"
      ? "text-center"
      : alignment === "right"
      ? "text-right"
      : "text-left";

  return (
    <section className="container mx-auto px-4 py-12">
      <div className={`max-w-4xl mx-auto ${alignmentClass}`}>
        {title && <h2 className="text-3xl font-bold mb-6">{title}</h2>}

        <div
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>
    </section>
  );
}
