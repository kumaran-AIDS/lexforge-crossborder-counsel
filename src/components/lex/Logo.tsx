import { Link } from "@tanstack/react-router";
import { Scale } from "lucide-react";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2.5">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-gradient-gold text-primary-foreground shadow-gold">
        <Scale className="size-5" />
      </span>
      {!compact && (
        <span className="leading-none">
          <span className="block font-display text-xl font-bold tracking-wide">LEXFORGE</span>
          <span className="block text-[9px] font-semibold tracking-[0.25em] text-primary">CROSS-JURISDICTIONAL</span>
        </span>
      )}
    </Link>
  );
}
