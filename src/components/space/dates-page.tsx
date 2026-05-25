"use client";

import { FormEvent, useState } from "react";
import { CalendarHeart, EyeOff, Plus } from "lucide-react";
import { daysUntil, useSpaceState } from "@/features/space/space-state";
import { EmptyState } from "@/components/space/empty-state";
import { SpaceCard } from "@/components/space/space-card";
import { SpaceShell } from "@/components/space/space-shell";

export function DatesPage() {
  const { state, actions, isPending, errorMessage } = useSpaceState();
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [repeatYearly, setRepeatYearly] = useState(false);

  const dates = state.dates
    .filter((item) => item.status === "active")
    .map((item) => ({ ...item, days: daysUntil(item.date, item.repeatYearly) }))
    .sort((a, b) => a.days - b.days);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim() || !date) {
      return;
    }

    await actions.addDate(title.trim(), date, repeatYearly);
    setTitle("");
    setRepeatYearly(false);
  }

  return (
    <SpaceShell
      title="小日子"
      intro="把重要的日子放在这里，之后就不会不小心忘记。"
    >
      <SpaceCard>
        <form onSubmit={submit} className="grid gap-3">
          <h2 className="text-xl font-semibold">新增一个小日子</h2>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="例如：第一次 pet cafe"
            className="min-h-11 rounded-2xl border border-border bg-white/80 px-4 outline-none focus:ring-2 focus:ring-ring"
          />
          <input
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className="min-h-11 rounded-2xl border border-border bg-white/80 px-4 outline-none focus:ring-2 focus:ring-ring"
          />
          <label className="flex min-h-11 items-center gap-3 rounded-2xl border border-border bg-white/70 px-4 text-sm text-muted-foreground">
            <input
              type="checkbox"
              checked={repeatYearly}
              onChange={(event) => setRepeatYearly(event.target.checked)}
              className="size-4 accent-primary"
            />
            每年都提醒
          </label>
          <button
            disabled={isPending}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-primary px-5 text-sm font-medium text-primary-foreground disabled:opacity-60"
          >
            <Plus className="size-4" aria-hidden="true" />
            {isPending ? "正在加..." : "加进小日子"}
          </button>
          {errorMessage ? (
            <p className="rounded-2xl bg-accent/70 p-3 text-sm leading-6 text-primary">
              {errorMessage}
            </p>
          ) : null}
        </form>
      </SpaceCard>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {dates.length ? (
          dates.map((item) => (
            <SpaceCard key={item.id}>
              <div className="mb-4 flex items-start justify-between gap-3">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-accent text-primary">
                  <CalendarHeart className="size-5" aria-hidden="true" />
                </div>
                <button
                  type="button"
                  onClick={() => actions.hideDate(item.id)}
                  aria-label="先藏起来"
                  className="flex size-10 items-center justify-center rounded-2xl border border-border bg-white/70 text-muted-foreground"
                >
                  <EyeOff className="size-4" aria-hidden="true" />
                </button>
              </div>
              <h2 className="text-xl font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{item.date}</p>
              <p className="mt-4 text-3xl font-semibold text-primary">
                {item.days === 0 ? "就是今天" : `还有 ${item.days} 天`}
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                {item.repeatYearly ? "每年都会记得。" : "只记录这一天。"}
              </p>
            </SpaceCard>
          ))
        ) : (
          <EmptyState title="还没有小日子。" description="可以先加告白日或第一次见面的日子。" />
        )}
      </div>
    </SpaceShell>
  );
}
