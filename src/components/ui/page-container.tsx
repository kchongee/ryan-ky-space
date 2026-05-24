import { cn } from "@/lib/utils";

type PageContainerProps = {
  children: React.ReactNode;
  className?: string;
  wide?: boolean;
};

export function PageContainer({
  children,
  className,
  wide = false,
}: PageContainerProps) {
  return (
    <div className="min-h-svh px-5 py-8">
      <div
        className={cn(
          "mx-auto flex min-h-[calc(100svh-4rem)] w-full flex-col justify-center",
          wide ? "max-w-5xl" : "max-w-[430px]",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}
