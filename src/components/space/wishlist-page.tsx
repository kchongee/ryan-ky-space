"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, EyeOff, HeartHandshake, Plus } from "lucide-react";
import { useSpaceState, type WishStatus } from "@/features/space/space-state";
import { EmptyState } from "@/components/space/empty-state";
import { SpaceCard } from "@/components/space/space-card";
import { SpaceShell } from "@/components/space/space-shell";

const tabs: Array<{ status: WishStatus; label: string }> = [
  { status: "active", label: "想做" },
  { status: "completed", label: "完成了" },
  { status: "inactive", label: "藏起来" },
];

export function WishlistPage() {
  const { state, actions, isPending, errorMessage } = useSpaceState();
  const [activeTab, setActiveTab] = useState<WishStatus>("active");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const items = state.wishlist.filter((wish) => wish.status === activeTab);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) {
      return;
    }

    await actions.addWish(title.trim(), description.trim());
    setTitle("");
    setDescription("");
    setActiveTab("active");
  }

  return (
    <SpaceShell
      title="想和妳一起做的事"
      intro="不用像任务清单，只是把以后想一起完成的小事先放在这里。"
    >
      <SpaceCard>
        <form onSubmit={submit} className="grid gap-3">
          <h2 className="text-xl font-semibold">加一件想一起做的事</h2>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="例如：一起唱 K"
            className="min-h-11 rounded-2xl border border-border bg-white/80 px-4 outline-none focus:ring-2 focus:ring-ring"
          />
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="可以写一点为什么想做"
            rows={3}
            className="rounded-2xl border border-border bg-white/80 px-4 py-3 outline-none focus:ring-2 focus:ring-ring"
          />
          <button
            disabled={isPending}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-primary px-5 text-sm font-medium text-primary-foreground disabled:opacity-60"
          >
            <Plus className="size-4" aria-hidden="true" />
            {isPending ? "正在加进去..." : "加进去"}
          </button>
          {errorMessage ? (
            <p className="rounded-2xl bg-accent/70 p-3 text-sm leading-6 text-primary">
              {errorMessage}
            </p>
          ) : null}
        </form>
      </SpaceCard>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        {tabs.map((tab) => (
          <button
            key={tab.status}
            type="button"
            onClick={() => setActiveTab(tab.status)}
            className={`min-h-10 shrink-0 rounded-full px-4 text-sm transition ${
              activeTab === tab.status
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-white/70 text-muted-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {items.length ? (
          items.map((wish) => (
            <SpaceCard key={wish.id}>
              <div className="mb-4 flex size-11 items-center justify-center rounded-2xl bg-accent text-primary">
                <HeartHandshake className="size-5" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-semibold">{wish.title}</h2>
              <p className="mt-3 text-[15px] leading-7 text-muted-foreground">
                {wish.description || "这件事还没有补充说明。"}
              </p>
              {wish.completedAt ? (
                <p className="mt-3 text-sm text-muted-foreground">
                  完成时间：{wish.completedAt.slice(0, 10)}
                </p>
              ) : null}
              <div className="mt-5 flex flex-wrap gap-2">
                {wish.status === "active" ? (
                  <>
                    <button
                      type="button"
                      onClick={() => actions.completeWish(wish.id)}
                      className="inline-flex min-h-10 items-center gap-2 rounded-2xl bg-primary px-4 text-sm font-medium text-primary-foreground"
                    >
                      <CheckCircle2 className="size-4" aria-hidden="true" />
                      完成这件小事
                    </button>
                    <button
                      type="button"
                      onClick={() => actions.convertWishToMemory(wish.id)}
                      className="min-h-10 rounded-2xl border border-secondary/45 bg-secondary/20 px-4 text-sm font-medium text-secondary-foreground"
                    >
                      变成甜蜜证据
                    </button>
                    <button
                      type="button"
                      onClick={() => actions.hideWish(wish.id)}
                      aria-label="先藏起来"
                      className="flex size-10 items-center justify-center rounded-2xl border border-border bg-white/70 text-muted-foreground"
                    >
                      <EyeOff className="size-4" aria-hidden="true" />
                    </button>
                  </>
                ) : null}
              </div>
            </SpaceCard>
          ))
        ) : (
          <EmptyState
            title={activeTab === "active" ? "还没有想一起做的事。" : "这里暂时空空的。"}
            description={activeTab === "active" ? "不如先加一个：一起吃甜点？" : undefined}
          />
        )}
      </div>
    </SpaceShell>
  );
}
