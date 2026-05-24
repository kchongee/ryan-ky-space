"use client";

import Link from "next/link";
import { Camera } from "lucide-react";
import { useSpaceState } from "@/features/space/space-state";
import { EmptyState } from "@/components/space/empty-state";
import { SpaceCard } from "@/components/space/space-card";
import { SpaceShell } from "@/components/space/space-shell";

export function GalleryPage() {
  const { state } = useSpaceState();
  const images = state.memories
    .filter((memory) => memory.status === "active" && memory.imageDataUrl)
    .map((memory) => ({
      id: memory.id,
      title: memory.title,
      date: memory.memoryDate,
      imageDataUrl: memory.imageDataUrl,
    }));

  return (
    <SpaceShell title="照片角落" intro="从甜蜜证据里自动整理出来的小照片。">
      {images.length ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((image) => (
            <article
              key={image.id}
              className="overflow-hidden rounded-3xl border border-border/80 bg-white/85 shadow-sm"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.imageDataUrl}
                alt=""
                className="aspect-square w-full object-cover"
              />
              <div className="p-4">
                <p className="text-sm text-muted-foreground">{image.date}</p>
                <h2 className="mt-1 font-semibold">{image.title}</h2>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <SpaceCard>
          <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-2xl bg-secondary/25 text-secondary-foreground">
            <Camera className="size-6" aria-hidden="true" />
          </div>
          <EmptyState
            title="照片角落还没有照片。"
            description="去甜蜜证据那里新增一段小回忆，再加一张照片。"
          />
          <Link
            href="/space/memories"
            className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-2xl bg-primary px-5 text-sm font-medium text-primary-foreground"
          >
            去新增小回忆
          </Link>
        </SpaceCard>
      )}
    </SpaceShell>
  );
}
