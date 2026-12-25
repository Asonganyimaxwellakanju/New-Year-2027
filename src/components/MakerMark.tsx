import { maker } from "@/lib/content";

export function MakerMark({ className = "" }: { className?: string }) {
  return (
    <p className={`text-center text-lg leading-tight text-ivory/75 ${className}`}>
      {maker.lead} <span className="text-metal font-display text-xl">{maker.name}</span>
    </p>
  );
}
