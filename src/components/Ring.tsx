export function Ring({ percent, size = 84, label }: { percent: number; size?: number; label?: string }) {
  const r = 15.9155;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }} role="img" aria-label={label ?? `${percent} persen`}>
      <svg viewBox="0 0 36 36" className="size-full -rotate-90" aria-hidden="true">
        <circle cx="18" cy="18" r={r} fill="none" stroke="var(--color-teal-soft)" strokeWidth="4.2" />
        <circle cx="18" cy="18" r={r} fill="none" stroke="var(--color-tang)" strokeWidth="4.2" strokeLinecap="round" strokeDasharray={`${percent} 100`} />
      </svg>
      <span className="absolute inset-0 grid place-items-center font-display text-[20px] font-extrabold">{percent}%</span>
    </div>
  );
}
