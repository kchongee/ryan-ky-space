"use client";

import { ChangeEvent, FormEvent, useState } from "react";
import { Camera, EyeOff, Heart, ImagePlus, Star } from "lucide-react";
import { useSpaceState } from "@/features/space/space-state";
import { compressImageFile, formatBytes } from "@/lib/image-compression";
import { EmptyState } from "@/components/space/empty-state";
import { SpaceCard } from "@/components/space/space-card";
import { SpaceShell } from "@/components/space/space-shell";

export function MemoriesPage() {
  const { state, actions, isPending, errorMessage } = useSpaceState();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [memoryDate, setMemoryDate] = useState(new Date().toISOString().slice(0, 10));
  const [location, setLocation] = useState("");
  const [mood, setMood] = useState("");
  const [imageFile, setImageFile] = useState<File | undefined>();
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | undefined>();
  const [imageStatus, setImageStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const activeMemories = state.memories.filter((memory) => memory.status === "active");

  async function handleImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      setImageFile(undefined);
      setImagePreviewUrl(undefined);
      setImageStatus("");
      return;
    }

    setImageStatus("正在压缩照片...");

    try {
      const compressed = await compressImageFile(file, {
        maxDimension: 1200,
        quality: 0.78,
        targetBytes: 650 * 1024,
      });
      const compressedFile = new File([compressed.blob], file.name, {
        type: compressed.blob.type,
      });
      setImageFile(compressedFile);
      setImagePreviewUrl(compressed.dataUrl);
      setImageStatus(
        `已压缩成 ${formatBytes(compressed.sizeBytes)}，尺寸 ${compressed.width}×${compressed.height}`,
      );
    } catch (error) {
      setImageFile(undefined);
      setImagePreviewUrl(undefined);
      setImageStatus(error instanceof Error ? error.message : "图片压缩失败，请换一张试试。");
    } finally {
      event.target.value = "";
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim() || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    try {
      await actions.addMemory({
        title: title.trim(),
        content: content.trim(),
        memoryDate,
        location: location.trim(),
        mood: mood.trim(),
        imageFile,
      });

      setTitle("");
      setContent("");
      setLocation("");
      setMood("");
      setImageFile(undefined);
      setImagePreviewUrl(undefined);
      setImageStatus("");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <SpaceShell
      title="我们的甜蜜证据"
      intro="暧昧证据到这里会变成新的甜蜜证据，慢慢记录我们之后的小片段。"
    >
      <SpaceCard>
        <form onSubmit={submit} className="grid gap-3">
          <h2 className="text-xl font-semibold">新增一段小回忆</h2>
          <input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="标题"
            className="min-h-11 rounded-2xl border border-border bg-white/80 px-4 outline-none focus:ring-2 focus:ring-ring"
          />
          <textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder="写一点那天发生的事"
            rows={4}
            className="rounded-2xl border border-border bg-white/80 px-4 py-3 outline-none focus:ring-2 focus:ring-ring"
          />
          <div className="grid gap-3 sm:grid-cols-3">
            <input
              type="date"
              value={memoryDate}
              onChange={(event) => setMemoryDate(event.target.value)}
              className="min-h-11 rounded-2xl border border-border bg-white/80 px-4 outline-none focus:ring-2 focus:ring-ring"
            />
            <input
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="地点"
              className="min-h-11 rounded-2xl border border-border bg-white/80 px-4 outline-none focus:ring-2 focus:ring-ring"
            />
            <input
              value={mood}
              onChange={(event) => setMood(event.target.value)}
              placeholder="心情"
              className="min-h-11 rounded-2xl border border-border bg-white/80 px-4 outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <label className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-2xl border border-secondary/45 bg-secondary/20 px-4 text-sm font-medium text-secondary-foreground">
            <ImagePlus className="size-4" aria-hidden="true" />
            加一张照片
            <input type="file" accept="image/*" onChange={handleImage} className="sr-only" />
          </label>
          {imagePreviewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={imagePreviewUrl} alt="" className="max-h-56 rounded-3xl object-cover" />
          ) : null}
          {imageStatus ? (
            <p className="text-sm leading-6 text-muted-foreground">{imageStatus}</p>
          ) : null}
          <button
            disabled={isSubmitting || isPending}
            className="min-h-11 rounded-2xl bg-primary px-5 text-sm font-medium text-primary-foreground disabled:opacity-60"
          >
            {isSubmitting ? "正在保存..." : "保存新的甜蜜证据"}
          </button>
          {errorMessage ? (
            <p className="rounded-2xl bg-accent/70 p-3 text-sm leading-6 text-primary">
              {errorMessage}
            </p>
          ) : null}
        </form>
      </SpaceCard>

      <div className="mt-4 grid gap-4">
        {activeMemories.length ? (
          activeMemories.map((memory) => (
            <SpaceCard key={memory.id}>
              {memory.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={memory.imageUrl}
                  alt=""
                  className="mb-4 aspect-[4/3] w-full rounded-3xl object-cover"
                />
              ) : null}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-sm text-primary">{memory.memoryDate}</p>
                  <h2 className="mt-1 text-xl font-semibold">{memory.title}</h2>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => actions.toggleFavorite(memory.id)}
                    aria-label="收藏"
                    className="flex size-11 items-center justify-center rounded-2xl bg-accent text-primary"
                  >
                    {memory.isFavorite ? (
                      <Star className="size-4 fill-current" aria-hidden="true" />
                    ) : (
                      <Heart className="size-4" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => actions.hideMemory(memory.id)}
                    aria-label="先藏起来"
                    className="flex size-11 items-center justify-center rounded-2xl border border-border bg-white/70 text-muted-foreground"
                  >
                    <EyeOff className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
              <p className="mt-3 text-[15px] leading-7 text-muted-foreground">
                {memory.content || "这段小回忆还没有写内容。"}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-sm text-muted-foreground">
                {memory.location ? <span className="rounded-full bg-muted px-3 py-1">{memory.location}</span> : null}
                {memory.mood ? <span className="rounded-full bg-accent px-3 py-1 text-primary">{memory.mood}</span> : null}
                {memory.imageUrl ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-secondary/20 px-3 py-1 text-secondary-foreground">
                    <Camera className="size-3" aria-hidden="true" />
                    有照片
                  </span>
                ) : null}
              </div>
            </SpaceCard>
          ))
        ) : (
          <EmptyState
            title="还没有新的甜蜜证据。"
            description="等我们下一次见面，再一起补上。"
          />
        )}
      </div>
    </SpaceShell>
  );
}
