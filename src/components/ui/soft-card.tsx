import { cn } from "@/lib/utils";

type SoftCardProps = {
  children: React.ReactNode;
  className?: string;
};

export function SoftCard({ children, className }: SoftCardProps) {
  return (
    <section
      className={cn(
        "rounded-3xl border border-border/80 bg-white/85 p-6 shadow-soft backdrop-blur",
        className,
      )}
    >
      {children}
    </section>
  );
}
