"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarHeart,
  Camera,
  Heart,
  Home,
  ListChecks,
  MessageCircleHeart,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SoftBackground } from "@/components/ui/soft-background";

const navItems = [
  { href: "/space", label: "今日", icon: Home },
  { href: "/space/memories", label: "证据", icon: Heart },
  { href: "/space/wishlist", label: "想做", icon: ListChecks },
  { href: "/space/notes", label: "小纸条", icon: MessageCircleHeart },
  { href: "/space/dates", label: "小日子", icon: CalendarHeart },
  { href: "/space/gallery", label: "照片", icon: Camera },
];

type SpaceShellProps = {
  title: string;
  intro?: string;
  children: React.ReactNode;
};

export function SpaceShell({ title, intro, children }: SpaceShellProps) {
  const pathname = usePathname();

  return (
    <SoftBackground>
      <div className="mx-auto min-h-svh w-full max-w-6xl px-4 pb-24 pt-5 md:grid md:grid-cols-[220px_1fr] md:gap-6 md:px-6 md:pb-8">
        <aside className="sticky top-5 hidden h-[calc(100svh-2.5rem)] rounded-3xl border border-border/80 bg-white/70 p-4 shadow-sm backdrop-blur md:block">
          <Link href="/space" className="block rounded-2xl bg-accent/70 p-4">
            <p className="text-sm text-primary">我们的小空间</p>
            <p className="mt-1 text-lg font-semibold">甜蜜证据记录中</p>
          </Link>
          <nav className="mt-5 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/space" ? pathname === item.href : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex min-h-11 items-center gap-3 rounded-2xl px-3 text-sm transition",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-white",
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </aside>

        <main>
          <header className="mb-5 rounded-3xl border border-border/80 bg-white/75 p-5 shadow-sm backdrop-blur">
            <p className="text-sm text-primary">我们的小空间</p>
            <h1 className="mt-1 text-3xl font-semibold leading-tight">{title}</h1>
            {intro ? (
              <p className="mt-3 text-[15px] leading-7 text-muted-foreground">{intro}</p>
            ) : null}
          </header>
          {children}
        </main>
      </div>

      <nav className="fixed inset-x-3 bottom-3 z-20 grid grid-cols-6 gap-1 rounded-3xl border border-border/80 bg-white/92 p-2 shadow-soft backdrop-blur md:hidden">
        {navItems.slice(0, 6).map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/space" ? pathname === item.href : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-label={item.label}
              className={cn(
                "flex min-h-12 flex-col items-center justify-center gap-1 rounded-2xl text-[11px] transition",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground",
              )}
            >
              <Icon className="size-4" aria-hidden="true" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </SoftBackground>
  );
}
