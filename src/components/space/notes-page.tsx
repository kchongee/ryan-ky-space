"use client";

import { FormEvent, useState } from "react";
import { EyeOff, Pin, ScrollText, Star } from "lucide-react";
import { useSpaceState } from "@/features/space/space-state";
import { EmptyState } from "@/components/space/empty-state";
import { SpaceCard } from "@/components/space/space-card";
import { SpaceShell } from "@/components/space/space-shell";

export function NotesPage() {
  const { state, actions, isPending, errorMessage } = useSpaceState();
  const [content, setContent] = useState("");

  const notes = state.notes
    .filter((note) => note.status === "active")
    .sort((a, b) => Number(b.pinned) - Number(a.pinned));

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!content.trim()) {
      return;
    }

    await actions.addNote(content.trim());
    setContent("");
  }

  return (
    <SpaceShell
      title="今天偷偷留给妳的话"
      intro="像小纸条一样轻轻放着，不需要很正式。"
    >
      <SpaceCard>
        <form onSubmit={submit} className="grid gap-3">
          <h2 className="text-xl font-semibold">留一句话</h2>
          <textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder="例如：今天辛苦了，记得喝水。"
            rows={4}
            className="rounded-2xl border border-border bg-white/80 px-4 py-3 outline-none focus:ring-2 focus:ring-ring"
          />
          <button
            disabled={isPending}
            className="min-h-11 rounded-2xl bg-primary px-5 text-sm font-medium text-primary-foreground disabled:opacity-60"
          >
            {isPending ? "正在放进去..." : "偷偷放进去"}
          </button>
          {errorMessage ? (
            <p className="rounded-2xl bg-accent/70 p-3 text-sm leading-6 text-primary">
              {errorMessage}
            </p>
          ) : null}
        </form>
      </SpaceCard>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {notes.length ? (
          notes.map((note) => (
            <SpaceCard key={note.id} className={note.pinned ? "bg-accent/65" : undefined}>
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-white/75 text-primary">
                  {note.pinned ? (
                    <Star className="size-5 fill-current" aria-hidden="true" />
                  ) : (
                    <ScrollText className="size-5" aria-hidden="true" />
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => actions.togglePin(note.id)}
                    aria-label="置顶"
                    className="flex size-10 items-center justify-center rounded-2xl border border-border bg-white/70 text-muted-foreground"
                  >
                    <Pin className="size-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => actions.hideNote(note.id)}
                    aria-label="先藏起来"
                    className="flex size-10 items-center justify-center rounded-2xl border border-border bg-white/70 text-muted-foreground"
                  >
                    <EyeOff className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
              <p className="text-[16px] leading-8 text-muted-foreground">{note.content}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => actions.convertNoteToMemory(note.id)}
                  className="min-h-10 rounded-2xl border border-secondary/45 bg-secondary/20 px-4 text-sm font-medium text-secondary-foreground"
                >
                  变成甜蜜证据
                </button>
                {note.convertedMemoryId ? (
                  <span className="inline-flex min-h-10 items-center rounded-2xl bg-white/70 px-4 text-sm text-muted-foreground">
                    已经变成小回忆
                  </span>
                ) : null}
              </div>
            </SpaceCard>
          ))
        ) : (
          <EmptyState
            title="这里还没有小纸条。"
            description="可以偷偷留一句给对方。"
          />
        )}
      </div>
    </SpaceShell>
  );
}
