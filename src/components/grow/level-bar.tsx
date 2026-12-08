import { cn } from "@/lib/utils";

/** Four steps, Emerging to Advanced. Expert isn't shown: practice can't claim it. */
export function LevelBar({ level, className }: { level: number; className?: string }) {
  return (
    <div className={cn("flex gap-1.5", className)} aria-hidden>
      {[1, 2, 3, 4].map((i) => (
        <span key={i} className={cn("h-2 flex-1 rounded-full", i <= level ? "bg-accent" : "bg-surface-sunken")} />
      ))}
    </div>
  );
}
