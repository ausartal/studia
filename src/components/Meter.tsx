export function Meter({ done, total, tone = "tang" }: { done: number; total: number; tone?: "tang" | "teal" }) {
  const w = total ? Math.round((done * 100) / total) : 0;
  return (
    <div className="h-2.5 overflow-hidden rounded-full border-2 border-ink bg-white" role="presentation">
      <div className={`h-full ${tone === "tang" ? "bg-tang" : "bg-teal"}`} style={{ width: `${w}%` }} />
    </div>
  );
}
