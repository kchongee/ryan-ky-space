import { cn } from "@/lib/utils";

type SpaceCardProps = {
  children: React.ReactNode;
  className?: string;
};

export function SpaceCard({ children, className }: SpaceCardProps) {
  return (
    <section
      className={cn(
        "rounded-3xl border border-border/80 bg-white/82 p-5 shadow-sm backdrop-blur",
        className,
      )}
    >
      {children}
    </section>
  );
}
