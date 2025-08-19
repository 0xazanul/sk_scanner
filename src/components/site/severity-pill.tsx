export function SeverityPill({ severity }: { severity: "low" | "medium" | "high" | "critical" }) {
  const styles: Record<string, string> = {
    critical: "bg-red-600/15 text-red-600 border-red-600/30",
    high: "bg-orange-500/15 text-orange-500 border-orange-500/30",
    medium: "bg-amber-500/15 text-amber-500 border-amber-500/30",
    low: "bg-foreground/10 text-foreground/80 border-foreground/20",
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs capitalize ${styles[severity]}`}>
      {severity}
    </span>
  );
}


