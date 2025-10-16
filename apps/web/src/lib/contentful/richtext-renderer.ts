/**
 * Semplice renderer per Contentful RichText
 * Converte Document RichText in HTML senza dipendenze esterne
 */

interface RichTextNode {
  nodeType: string;
  content?: RichTextNode[];
  value?: string;
  marks?: Array<{ type: string }>;
  data?: any;
}

interface RichTextDocument {
  nodeType: "document";
  content: RichTextNode[];
}

/**
 * Converte un Document RichText di Contentful in HTML
 */
export function documentToHtmlString(document: RichTextDocument): string {
  if (!document || !document.content) {
    return "";
  }

  return document.content.map((node) => nodeToHtml(node)).join("");
}

/**
 * Converte un singolo nodo in HTML
 */
function nodeToHtml(node: RichTextNode): string {
  const { nodeType, content, value, marks } = node;

  // Text node
  if (nodeType === "text") {
    let text = value || "";

    // Applica i marks (bold, italic, etc.)
    if (marks && marks.length > 0) {
      marks.forEach((mark) => {
        switch (mark.type) {
          case "bold":
            text = `<strong>${text}</strong>`;
            break;
          case "italic":
            text = `<em>${text}</em>`;
            break;
          case "underline":
            text = `<u>${text}</u>`;
            break;
          case "code":
            text = `<code>${text}</code>`;
            break;
        }
      });
    }

    return text;
  }

  // Block nodes
  const children = content
    ? content.map((child) => nodeToHtml(child)).join("")
    : "";

  switch (nodeType) {
    case "paragraph":
      return `<p>${children}</p>`;

    case "heading-1":
      return `<h1>${children}</h1>`;

    case "heading-2":
      return `<h2>${children}</h2>`;

    case "heading-3":
      return `<h3>${children}</h3>`;

    case "heading-4":
      return `<h4>${children}</h4>`;

    case "heading-5":
      return `<h5>${children}</h5>`;

    case "heading-6":
      return `<h6>${children}</h6>`;

    case "ordered-list":
      return `<ol>${children}</ol>`;

    case "unordered-list":
      return `<ul>${children}</ul>`;

    case "list-item":
      return `<li>${children}</li>`;

    case "blockquote":
      return `<blockquote>${children}</blockquote>`;

    case "hr":
      return `<hr />`;

    case "hyperlink":
      const url = node.data?.uri || "#";
      return `<a href="${url}" target="_blank" rel="noopener noreferrer">${children}</a>`;

    case "embedded-asset-block":
      // Se vuoi supportare asset embedded, puoi aggiungere logica qui
      return "";

    case "embedded-entry-block":
      // Se vuoi supportare entry embedded, puoi aggiungere logica qui
      return "";

    case "embedded-entry-inline":
      // Se vuoi supportare entry inline, puoi aggiungere logica qui
      return "";

    default:
      // Fallback per nodi sconosciuti
      return children;
  }
}
