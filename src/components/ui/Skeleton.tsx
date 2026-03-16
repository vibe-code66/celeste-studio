import { cn } from "@/lib/utils";

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "animate-pulse bg-champagne/50 rounded",
        className
      )}
    />
  );
}

export function PropertyCardSkeleton() {
  return (
    <div className="block">
      <Skeleton className="aspect-[16/10] w-full mb-4" />
      <Skeleton className="h-3 w-16 mb-2" />
      <Skeleton className="h-5 w-3/4 mb-2" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}
