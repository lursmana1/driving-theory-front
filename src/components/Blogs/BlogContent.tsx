import "server-only";
import { generateJSON } from "@tiptap/html/server";
import { renderToReactElement } from "@tiptap/static-renderer/pm/react";
import { tiptapExtensions } from "@/components/Tiptap/extensions";

/**
 * Blog post body, rendered on the server with the editor's own extensions, so the text,
 * headings and links are in the page HTML (crawlers that don't run JavaScript see them too)
 * and the editor's JavaScript is not shipped to readers. The HTML goes through the editor
 * schema: anything it doesn't know (scripts, event handlers, unknown tags) is dropped.
 * Same wrapper classes as the read-only editor (`.tiptap-prose`), so it looks identical.
 */
type DocNode = { type?: string; attrs?: Record<string, unknown>; content?: DocNode[] };

/** The page title is the only h1; a heading 1 in the body becomes an h2. */
function demoteH1(node: DocNode): DocNode {
  const attrs =
    node.type === "heading" && node.attrs?.level === 1
      ? { ...node.attrs, level: 2 }
      : node.attrs;
  return {
    ...node,
    ...(attrs ? { attrs } : {}),
    ...(node.content ? { content: node.content.map(demoteH1) } : {}),
  };
}

export default function BlogContent({ html }: { html: string }) {
  const content = demoteH1(
    generateJSON(html || "<p></p>", tiptapExtensions) as DocNode,
  ) as ReturnType<typeof generateJSON>;
  return (
    <div className="tiptap-prose">
      {/* px-2 py-1 = the read-only editor's own padding (Tiptap.tsx editorProps), so the layout matches. */}
      <div className="tiptap px-2 py-1">{renderToReactElement({ content, extensions: tiptapExtensions })}</div>
    </div>
  );
}
