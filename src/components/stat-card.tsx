import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type StatCardProps = {
  label: string;
  value: string;
  detail?: string;
  icon: LucideIcon;
  tone?: "default" | "income" | "expense" | "warning";
};

const toneClasses = {
  default: "bg-primary/15 text-primary",
  income: "bg-emerald-400/15 text-emerald-300",
  expense: "bg-orange-400/15 text-orange-300",
  warning: "bg-amber-300/15 text-amber-200",
};

export function StatCard({ label, value, detail, icon: Icon, tone = "default" }: StatCardProps) {
  return (
    <Card className="glass-card overflow-hidden">
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-3 text-2xl font-semibold text-foreground">{value}</p>
          </div>
          <span className={cn("flex h-11 w-11 items-center justify-center rounded-lg", toneClasses[tone])}>
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>
        {detail ? <p className="mt-4 text-xs leading-5 text-muted-foreground">{detail}</p> : null}
      </CardContent>
    </Card>
  );
}
