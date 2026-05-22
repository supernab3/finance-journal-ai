import Link from "next/link";
import { BadgeDollarSign } from "lucide-react";
import { APP_NAME } from "@/lib/constants";
import { cn } from "@/lib/utils";

type BrandMarkProps = {
  className?: string;
  compact?: boolean;
  tagline?: string;
};

export function BrandMark({ className, compact = false, tagline = "Smart money journal" }: BrandMarkProps) {
  return (
    <Link href="/" className={cn("flex items-center gap-3", className)}>
      <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/30 bg-primary/15 text-primary shadow-lg shadow-primary/10">
        <BadgeDollarSign className="h-5 w-5" aria-hidden="true" />
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="text-sm font-semibold text-foreground">{APP_NAME}</span>
          <span className="mt-1 text-xs text-muted-foreground">{tagline}</span>
        </span>
      )}
    </Link>
  );
}
