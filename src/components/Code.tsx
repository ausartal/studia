import { useEffect, useState } from "react";

const escapeHtml = (s: string) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c] as string);

export function Code({ code, lang = "java", label }: { code: string; lang?: string; label?: string }) {
  const [html, setHtml] = useState(() => escapeHtml(code));

  useEffect(() => {
    let live = true;
    setHtml(escapeHtml(code));
    import("../lib/highlight.ts").then((m) => live && setHtml(m.highlightToHtml(code, lang)));
    return () => { live = false; };
  }, [code, lang]);

  return (
    <pre className="code-block" tabIndex={0} aria-label={label}>
      <code dangerouslySetInnerHTML={{ __html: html }} />
    </pre>
  );
}
