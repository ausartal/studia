import DOMPurify from "dompurify";
import { marked } from "marked";
import { useEffect, useMemo, useRef } from "react";

export interface Heading { id: string; text: string; level: number }

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function renderMarkdown(md: string, inline = false): string {
  const raw = inline ? (marked.parseInline(md, { async: false }) as string) : (marked.parse(md, { async: false }) as string);
  return DOMPurify.sanitize(raw);
}

interface Props {
  md: string;
  inline?: boolean;
  className?: string;
  onHeadings?: (headings: Heading[]) => void;
}

/** Markdown disanitasi dengan DOMPurify. Blok kode disorot dan blok mermaid digambar secara lazy. */
export function Markdown({ md, inline = false, className = "", onHeadings }: Props) {
  const html = useMemo(() => renderMarkdown(md, inline), [md, inline]);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    let live = true;

    const used = new Set<string>();
    const headings: Heading[] = [];
    root.querySelectorAll<HTMLHeadingElement>("h2, h3").forEach((h) => {
      let id = slugify(h.textContent ?? "") || "bagian";
      while (used.has(id)) id += "-2";
      used.add(id);
      h.id = id;
      headings.push({ id, text: h.textContent ?? "", level: Number(h.tagName[1]) });
    });
    onHeadings?.(headings);

    root.querySelectorAll<HTMLElement>("pre > code").forEach((code) => {
      const lang = /language-([\w-]+)/.exec(code.className)?.[1];
      const source = code.textContent ?? "";
      if (lang === "mermaid") {
        import("../lib/mermaid.ts").then(({ renderMermaid }) => renderMermaid(source)).then(
          (svg) => {
            if (!live || !code.parentElement) return;
            const box = document.createElement("div");
            box.className = "mermaid-box";
            box.setAttribute("role", "img");
            box.setAttribute("aria-label", "Diagram");
            box.innerHTML = svg;
            code.parentElement.replaceWith(box);
          },
          () => undefined,
        );
      } else {
        code.parentElement?.setAttribute("tabindex", "0");
        if (lang) import("../lib/highlight.ts").then((m) => { if (live) code.innerHTML = m.highlightToHtml(source, lang); });
      }
    });
    return () => { live = false; };
  }, [html, onHeadings]);

  const Tag = inline ? "span" : "div";
  return <Tag ref={ref as never} className={`prose-studia ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}
