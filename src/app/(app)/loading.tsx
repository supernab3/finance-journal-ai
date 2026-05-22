import { Skeleton } from "@/components/ui/skeleton";

export default function AppLoading() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-24 rounded-lg bg-white/10" />
      <div className="grid gap-4 md:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-32 rounded-lg bg-white/10" />
        ))}
      </div>
      <Skeleton className="h-80 rounded-lg bg-white/10" />
    </div>
  );
}
