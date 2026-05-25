import "server-only";
import { getCoupleBySlug, getSpaceSnapshot } from "@/lib/supabase/queries";
import type { SpaceState } from "@/features/space/space-state";

export async function loadSpaceState(slug: string): Promise<SpaceState> {
  const couple = await getCoupleBySlug(slug);

  if (!couple) {
    return { memories: [], wishlist: [], notes: [], dates: [] };
  }

  const snapshot = await getSpaceSnapshot(couple.id);

  const imagesByMemory = new Map<string, string>();
  for (const img of snapshot.memoryImages) {
    if (img.status !== "active") continue;
    if (!imagesByMemory.has(img.memory_id)) {
      imagesByMemory.set(img.memory_id, img.image_url);
    }
  }

  return {
    memories: snapshot.memories.map((row) => ({
      id: row.id,
      title: row.title,
      content: row.content,
      memoryDate: row.memory_date,
      location: row.location,
      mood: row.mood,
      imageUrl: imagesByMemory.get(row.id),
      status: row.status,
      isFavorite: row.is_favorite,
      sourceType: row.source_type,
      createdAt: row.created_at,
    })),
    wishlist: snapshot.wishlist.map((row) => ({
      id: row.id,
      title: row.title,
      description: row.description,
      status: row.status,
      completedAt: row.completed_at ?? undefined,
      completedMemoryId: row.completed_memory_id ?? undefined,
      createdAt: row.created_at,
    })),
    notes: snapshot.notes.map((row) => ({
      id: row.id,
      content: row.content,
      pinned: row.pinned,
      status: row.status,
      convertedMemoryId: row.converted_memory_id ?? undefined,
      createdAt: row.created_at,
    })),
    dates: snapshot.dates.map((row) => ({
      id: row.id,
      title: row.title,
      date: row.date,
      type: row.type,
      repeatYearly: row.repeat_yearly,
      status: row.status,
      createdAt: row.created_at,
    })),
  };
}
