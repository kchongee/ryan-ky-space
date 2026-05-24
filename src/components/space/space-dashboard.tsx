"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarHeart, Heart, ListChecks, MessageCircleHeart, Plus } from "lucide-react";
import { DEFAULT_PRIVATE_SLUG } from "@/lib/routes";
import {
  getConfessionState,
  type ConfessionLocalState,
} from "@/features/confession/confession-state";
import { daysSince, daysUntil, useSpaceState } from "@/features/space/space-state";
import { SpaceCard } from "@/components/space/space-card";
import { SpaceShell } from "@/components/space/space-shell";

export function SpaceDashboard() {
  const { state } = useSpaceState();
  const [confessionState, setConfessionState] = useState<ConfessionLocalState>();

  useEffect(() => {
    setConfessionState(getConfessionState(DEFAULT_PRIVATE_SLUG));
  }, []);

  const activeMemories = state.memories.filter((memory) => memory.status === "active");
  const activeWishes = state.wishlist.filter((wish) => wish.status === "active");
  const activeNotes = state.notes
    .filter((note) => note.status === "active")
    .sort((a, b) => Number(b.pinned) - Number(a.pinned));
  const activeDates = state.dates.filter((date) => date.status === "active");
  const nextDate = activeDates
    .map((date) => ({ ...date, days: daysUntil(date.date, date.repeatYearly) }))
    .sort((a, b) => a.days - b.days)[0];

  const latestMemory = activeMemories[0];
  const nextWish = activeWishes[0];
  const latestNote = activeNotes[0];

  return (
    <SpaceShell
      title="今日小空间"
      intro="这里以后不只是一个告白网站，也是我们一起记录小事的地方。"
    >
      <div className="grid gap-4 md:grid-cols-3">
        <SpaceCard>
          <div className="mb-4 flex size-11 items-center justify-center rounded-2xl bg-accent text-primary">
            <Heart className="size-5" aria-hidden="true" />
          </div>
          <p className="text-sm text-muted-foreground">在一起</p>
          <p className="mt-1 text-3xl font-semibold">
            第 {daysSince(confessionState?.relationshipStartDate)} 天
          </p>
        </SpaceCard>
        <SpaceCard>
          <div className="mb-4 flex size-11 items-center justify-center rounded-2xl bg-secondary/25 text-secondary-foreground">
            <CalendarHeart className="size-5" aria-hidden="true" />
          </div>
          <p className="text-sm text-muted-foreground">下一次小日子</p>
          <p className="mt-1 text-2xl font-semibold">
            {nextDate ? `${nextDate.days} 天` : "先留空"}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            {nextDate ? nextDate.title : "可以加一个重要日子。"}
          </p>
        </SpaceCard>
        <SpaceCard>
          <div className="mb-4 flex size-11 items-center justify-center rounded-2xl bg-accent text-primary">
            <ListChecks className="size-5" aria-hidden="true" />
          </div>
          <p className="text-sm text-muted-foreground">还想一起完成</p>
          <p className="mt-1 text-3xl font-semibold">{activeWishes.length} 件</p>
        </SpaceCard>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <SpaceCard>
          <p className="text-sm text-primary">最新甜蜜证据</p>
          <h2 className="mt-2 text-xl font-semibold">
            {latestMemory?.title ?? "还没有新的甜蜜证据。"}
          </h2>
          <p className="mt-3 text-[15px] leading-7 text-muted-foreground">
            {latestMemory?.content || "等我们下一次见面，再一起补上。"}
          </p>
          <Link
            href="/space/memories"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-2xl bg-primary px-4 text-sm font-medium text-primary-foreground"
          >
            新增一段小回忆
            <Plus className="size-4" aria-hidden="true" />
          </Link>
        </SpaceCard>
        <SpaceCard>
          <p className="text-sm text-primary">下一件想做的事</p>
          <h2 className="mt-2 text-xl font-semibold">
            {nextWish?.title ?? "还没有想一起做的事。"}
          </h2>
          <p className="mt-3 text-[15px] leading-7 text-muted-foreground">
            {nextWish?.description || "不如先加一个：一起吃甜点？"}
          </p>
          <Link
            href="/space/wishlist"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-2xl border border-secondary/45 bg-secondary/25 px-4 text-sm font-medium text-secondary-foreground"
          >
            去看看
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </SpaceCard>
        <SpaceCard>
          <p className="text-sm text-primary">今天偷偷留给妳的话</p>
          <h2 className="mt-2 text-xl font-semibold">
            {latestNote?.pinned ? "置顶小纸条" : "最新小纸条"}
          </h2>
          <p className="mt-3 text-[15px] leading-7 text-muted-foreground">
            {latestNote?.content || "这里还没有小纸条，可以偷偷留一句给对方。"}
          </p>
          <Link
            href="/space/notes"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-2xl border border-border bg-white/70 px-4 text-sm font-medium"
          >
            <MessageCircleHeart className="size-4" aria-hidden="true" />
            留一句话
          </Link>
        </SpaceCard>
      </div>
    </SpaceShell>
  );
}
