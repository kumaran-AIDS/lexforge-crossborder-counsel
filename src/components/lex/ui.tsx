import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between animate-rise">
      <div className="min-w-0">
        <h1 className="font-display text-4xl font-semibold tracking-tight">{title}</h1>
        {subtitle && <p className="mt-1 text-muted-foreground">{subtitle}</p>}
      </div>
      {actions}
    </div>
  );
}

export function Panel({ children, className, style }: { children: ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div style={style} className={cn("rounded-xl border bg-card p-6 shadow-elegant animate-rise", className)}>
      {children}
    </div>
  );
}

const riskCls: Record<string, string> = {
  low: "bg-success/15 text-success border-success/30",
  medium: "bg-warning/15 text-warning border-warning/30",
  high: "bg-destructive/15 text-destructive border-destructive/30",
  met: "bg-success/15 text-success border-success/30",
  partial: "bg-warning/15 text-warning border-warning/30",
  gap: "bg-destructive/15 text-destructive border-destructive/30",
};
export function RiskBadge({ value }: { value: string }) {
  return (
    <Badge variant="outline" className={cn("capitalize", riskCls[value])}>
      {value}
    </Badge>
  );
}

export function DemoTag() {
  return (
    <Badge variant="outline" className="border-primary/40 text-[10px] uppercase tracking-wider text-primary">
      Demo data
    </Badge>
  );
}

export function Thinking({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-dashed border-primary/40 p-6 text-sm text-muted-foreground">
      <span className="size-2 animate-ping rounded-full bg-primary" />
      {label}
    </div>
  );
}

export const JURISDICTIONS = ["India", "USA", "UK"] as const;
