import { cn } from "@/lib/utils";

type SoftBackgroundProps = {
  children: React.ReactNode;
  className?: string;
};

export function SoftBackground({ children, className }: SoftBackgroundProps) {
  return (
    <main
      className={cn(
        "soft-page-background relative min-h-svh overflow-hidden",
        className,
      )}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-white/70" />
      {children}
    </main>
  );
}
