import { cn } from "@/lib/utils";

type JourneyKickerProps = {
  children: React.ReactNode;
  className?: string;
};

export function JourneyKicker({ children, className }: JourneyKickerProps) {
  return (
    <p
      className={cn(
        "mb-4 inline-flex rounded-full border border-border/70 bg-white/55 px-3 py-1 text-sm text-muted-foreground",
        className,
      )}
    >
      {children}
    </p>
  );
}
