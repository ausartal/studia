let ready: Promise<typeof import("mermaid").default> | null = null;
let counter = 0;

function load() {
  ready ??= import("mermaid").then(({ default: mermaid }) => {
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      theme: "base",
      fontFamily: "Hanken Grotesk Variable, system-ui, sans-serif",
      themeVariables: {
        primaryColor: "#dff3f7", primaryBorderColor: "#0b2545", primaryTextColor: "#0b2545",
        lineColor: "#0b2545", secondaryColor: "#ffe8dc", tertiaryColor: "#ffffff",
      },
    });
    return mermaid;
  });
  return ready;
}

/** Render kode Mermaid menjadi SVG. Pustaka baru diunduh saat pertama kali dipanggil. */
export async function renderMermaid(code: string): Promise<string> {
  const mermaid = await load();
  const { svg } = await mermaid.render(`mmd-${++counter}`, code);
  return svg;
}
