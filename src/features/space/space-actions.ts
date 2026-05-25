"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { getCoupleBySlug } from "@/lib/supabase/queries";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import {
  MEMORY_IMAGE_BUCKET,
  type CoupleRow,
  type ImportantDateTypeDB,
  type MemoryImageRow,
  type MemoryRow,
} from "@/lib/supabase/types";

async function requireCouple(slug: string): Promise<CoupleRow> {
  const couple = await getCoupleBySlug(slug);
  if (!couple) {
    throw new Error("找不到这个小空间的配置。请确认 .env.local 的 PRIVATE_CONFESSION_SLUG 和 DB 一致。");
  }
  return couple;
}

function revalidateSpace() {
  revalidatePath("/space", "layout");
  revalidatePath("/admin");
}

// =============================================================================
// Image upload helpers
// =============================================================================

const ALLOWED_MIME = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_BYTES = 5 * 1024 * 1024;

async function uploadImageToBucket(
  couple: CoupleRow,
  scope: string,
  file: File,
): Promise<{ url: string; storagePath: string }> {
  if (!ALLOWED_MIME.has(file.type)) {
    throw new Error("只接受 jpg / png / webp 图片。");
  }
  if (file.size > MAX_BYTES) {
    throw new Error("图片太大了（最多 5MB），换一张试试。");
  }

  const ext =
    file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
  const filename = `${randomUUID()}.${ext}`;
  const storagePath = `${couple.id}/${scope}/${filename}`;

  const supabase = getSupabaseAdmin();
  const buffer = Buffer.from(await file.arrayBuffer());

  const { error: uploadError } = await supabase.storage
    .from(MEMORY_IMAGE_BUCKET)
    .upload(storagePath, buffer, {
      contentType: file.type,
      cacheControl: "31536000",
      upsert: false,
    });

  if (uploadError) {
    throw new Error(`upload failed: ${uploadError.message}`);
  }

  const { data: publicUrl } = supabase.storage
    .from(MEMORY_IMAGE_BUCKET)
    .getPublicUrl(storagePath);

  return { url: publicUrl.publicUrl, storagePath };
}

// =============================================================================
// Memories
// =============================================================================

export type AddMemoryInput = {
  title: string;
  content?: string;
  memoryDate?: string;
  location?: string;
  mood?: string;
  sourceType?: MemoryRow["source_type"];
};

export async function addMemoryAction(
  slug: string,
  input: AddMemoryInput,
  imageFile?: File | null,
): Promise<void> {
  if (!input.title.trim()) {
    throw new Error("标题不能空。");
  }

  const couple = await requireCouple(slug);
  const supabase = getSupabaseAdmin();

  const { data: memory, error } = await supabase
    .from("memories")
    .insert({
      couple_id: couple.id,
      title: input.title.trim(),
      content: (input.content ?? "").trim(),
      memory_date: input.memoryDate || new Date().toISOString().slice(0, 10),
      location: (input.location ?? "").trim(),
      mood: (input.mood ?? "").trim(),
      source_type: input.sourceType ?? "manual",
    })
    .select("*")
    .single();

  if (error || !memory) {
    throw new Error(`add memory failed: ${error?.message ?? "unknown"}`);
  }

  if (imageFile && imageFile.size > 0) {
    const { url, storagePath } = await uploadImageToBucket(
      couple,
      `memories/${memory.id}`,
      imageFile,
    );

    const { error: imageError } = await supabase.from("memory_images").insert({
      memory_id: memory.id,
      couple_id: couple.id,
      image_url: url,
      storage_path: storagePath,
    });

    if (imageError) {
      throw new Error(`add memory image failed: ${imageError.message}`);
    }
  }

  revalidateSpace();
}

export async function hideMemoryAction(slug: string, memoryId: string) {
  const couple = await requireCouple(slug);
  const supabase = getSupabaseAdmin();
  const { error } = await supabase
    .from("memories")
    .update({ status: "inactive" })
    .eq("id", memoryId)
    .eq("couple_id", couple.id);
  if (error) throw new Error(`hide memory failed: ${error.message}`);
  revalidateSpace();
}

export async function toggleMemoryFavoriteAction(slug: string, memoryId: string) {
  const couple = await requireCouple(slug);
  const supabase = getSupabaseAdmin();
  const { data: existing, error: readError } = await supabase
    .from("memories")
    .select("is_favorite")
    .eq("id", memoryId)
    .eq("couple_id", couple.id)
    .maybeSingle();
  if (readError) throw new Error(`read memory failed: ${readError.message}`);
  if (!existing) throw new Error("找不到这段甜蜜证据。");

  const { error } = await supabase
    .from("memories")
    .update({ is_favorite: !existing.is_favorite })
    .eq("id", memoryId);
  if (error) throw new Error(`toggle favorite failed: ${error.message}`);
  revalidateSpace();
}

// =============================================================================
// Wishlist
// =============================================================================

export async function addWishAction(slug: string, title: string, description: string) {
  if (!title.trim()) {
    throw new Error("先写一下想做什么。");
  }
  const couple = await requireCouple(slug);
  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from("wishlist_items").insert({
    couple_id: couple.id,
    title: title.trim(),
    description: description.trim(),
  });
  if (error) throw new Error(`add wish failed: ${error.message}`);
  revalidateSpace();
}

export async function hideWishAction(slug: string, wishId: string) {
  const couple = await requireCouple(slug);
  const supabase = getSupabaseAdmin();
  const { error } = await supabase
    .from("wishlist_items")
    .update({ status: "inactive" })
    .eq("id", wishId)
    .eq("couple_id", couple.id);
  if (error) throw new Error(`hide wish failed: ${error.message}`);
  revalidateSpace();
}

export async function completeWishAction(slug: string, wishId: string) {
  const couple = await requireCouple(slug);
  const supabase = getSupabaseAdmin();
  const { error } = await supabase
    .from("wishlist_items")
    .update({ status: "completed", completed_at: new Date().toISOString() })
    .eq("id", wishId)
    .eq("couple_id", couple.id);
  if (error) throw new Error(`complete wish failed: ${error.message}`);
  revalidateSpace();
}

export async function convertWishToMemoryAction(slug: string, wishId: string) {
  const couple = await requireCouple(slug);
  const supabase = getSupabaseAdmin();

  const { data: wish, error: readError } = await supabase
    .from("wishlist_items")
    .select("*")
    .eq("id", wishId)
    .eq("couple_id", couple.id)
    .maybeSingle();
  if (readError) throw new Error(`read wish failed: ${readError.message}`);
  if (!wish) throw new Error("找不到这件想做的事。");

  const { data: memory, error: memoryError } = await supabase
    .from("memories")
    .insert({
      couple_id: couple.id,
      title: wish.title,
      content: wish.description,
      memory_date: new Date().toISOString().slice(0, 10),
      mood: "完成了一件想一起做的事",
      source_type: "wishlist",
    })
    .select("id")
    .single();
  if (memoryError || !memory) {
    throw new Error(`convert wish failed: ${memoryError?.message ?? "unknown"}`);
  }

  const { error: updateError } = await supabase
    .from("wishlist_items")
    .update({
      status: "completed",
      completed_at: wish.completed_at ?? new Date().toISOString(),
      completed_memory_id: memory.id,
    })
    .eq("id", wishId);
  if (updateError) throw new Error(`update wish failed: ${updateError.message}`);

  revalidateSpace();
}

// =============================================================================
// Notes
// =============================================================================

export async function addNoteAction(slug: string, content: string) {
  if (!content.trim()) {
    throw new Error("先写一句话再放进去。");
  }
  const couple = await requireCouple(slug);
  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from("love_notes").insert({
    couple_id: couple.id,
    content: content.trim(),
  });
  if (error) throw new Error(`add note failed: ${error.message}`);
  revalidateSpace();
}

export async function hideNoteAction(slug: string, noteId: string) {
  const couple = await requireCouple(slug);
  const supabase = getSupabaseAdmin();
  const { error } = await supabase
    .from("love_notes")
    .update({ status: "inactive" })
    .eq("id", noteId)
    .eq("couple_id", couple.id);
  if (error) throw new Error(`hide note failed: ${error.message}`);
  revalidateSpace();
}

export async function toggleNotePinAction(slug: string, noteId: string) {
  const couple = await requireCouple(slug);
  const supabase = getSupabaseAdmin();
  const { data: existing, error: readError } = await supabase
    .from("love_notes")
    .select("pinned")
    .eq("id", noteId)
    .eq("couple_id", couple.id)
    .maybeSingle();
  if (readError) throw new Error(`read note failed: ${readError.message}`);
  if (!existing) throw new Error("找不到这张小纸条。");

  const { error } = await supabase
    .from("love_notes")
    .update({ pinned: !existing.pinned })
    .eq("id", noteId);
  if (error) throw new Error(`toggle pin failed: ${error.message}`);
  revalidateSpace();
}

export async function convertNoteToMemoryAction(slug: string, noteId: string) {
  const couple = await requireCouple(slug);
  const supabase = getSupabaseAdmin();

  const { data: note, error: readError } = await supabase
    .from("love_notes")
    .select("*")
    .eq("id", noteId)
    .eq("couple_id", couple.id)
    .maybeSingle();
  if (readError) throw new Error(`read note failed: ${readError.message}`);
  if (!note) throw new Error("找不到这张小纸条。");

  const { data: memory, error: memoryError } = await supabase
    .from("memories")
    .insert({
      couple_id: couple.id,
      title: "今天偷偷留给妳的话",
      content: note.content,
      memory_date: new Date().toISOString().slice(0, 10),
      mood: "小纸条",
      source_type: "note",
    })
    .select("id")
    .single();
  if (memoryError || !memory) {
    throw new Error(`convert note failed: ${memoryError?.message ?? "unknown"}`);
  }

  const { error: updateError } = await supabase
    .from("love_notes")
    .update({ converted_memory_id: memory.id })
    .eq("id", noteId);
  if (updateError) throw new Error(`update note failed: ${updateError.message}`);

  revalidateSpace();
}

// =============================================================================
// Important dates
// =============================================================================

export async function addDateAction(
  slug: string,
  title: string,
  date: string,
  repeatYearly: boolean,
  type: ImportantDateTypeDB = "custom",
) {
  if (!title.trim() || !date) {
    throw new Error("标题和日期都要填。");
  }
  const couple = await requireCouple(slug);
  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from("important_dates").insert({
    couple_id: couple.id,
    title: title.trim(),
    date,
    type,
    repeat_yearly: repeatYearly,
  });
  if (error) throw new Error(`add date failed: ${error.message}`);
  revalidateSpace();
}

export async function hideDateAction(slug: string, dateId: string) {
  const couple = await requireCouple(slug);
  const supabase = getSupabaseAdmin();
  const { error } = await supabase
    .from("important_dates")
    .update({ status: "inactive" })
    .eq("id", dateId)
    .eq("couple_id", couple.id);
  if (error) throw new Error(`hide date failed: ${error.message}`);
  revalidateSpace();
}

// =============================================================================
// Memory point photos (for confession journey)
// =============================================================================

async function deleteStoragePath(storagePath: string | null) {
  if (!storagePath) return;
  const supabase = getSupabaseAdmin();
  await supabase.storage.from(MEMORY_IMAGE_BUCKET).remove([storagePath]).catch(() => {
    // best effort; missing files are fine
  });
}

export async function setMemoryPointPhotoAction(
  slug: string,
  stopId: string,
  imageFile: File,
) {
  if (!stopId.trim()) {
    throw new Error("stopId 不能空。");
  }
  const couple = await requireCouple(slug);
  const supabase = getSupabaseAdmin();

  const { data: existing } = await supabase
    .from("memory_point_photos")
    .select("storage_path")
    .eq("couple_id", couple.id)
    .eq("stop_id", stopId)
    .maybeSingle();

  const { url, storagePath } = await uploadImageToBucket(
    couple,
    `memory-points/${stopId}`,
    imageFile,
  );

  const { error } = await supabase
    .from("memory_point_photos")
    .upsert(
      {
        couple_id: couple.id,
        stop_id: stopId,
        image_url: url,
        storage_path: storagePath,
      },
      { onConflict: "couple_id,stop_id" },
    );
  if (error) throw new Error(`set memory point photo failed: ${error.message}`);

  if (existing?.storage_path && existing.storage_path !== storagePath) {
    await deleteStoragePath(existing.storage_path);
  }

  revalidatePath("/love", "layout");
  revalidatePath("/admin");
}

export async function removeMemoryPointPhotoAction(slug: string, stopId: string) {
  const couple = await requireCouple(slug);
  const supabase = getSupabaseAdmin();

  const { data: existing } = await supabase
    .from("memory_point_photos")
    .select("storage_path")
    .eq("couple_id", couple.id)
    .eq("stop_id", stopId)
    .maybeSingle();

  const { error } = await supabase
    .from("memory_point_photos")
    .delete()
    .eq("couple_id", couple.id)
    .eq("stop_id", stopId);
  if (error) throw new Error(`remove memory point photo failed: ${error.message}`);

  if (existing?.storage_path) {
    await deleteStoragePath(existing.storage_path);
  }

  revalidatePath("/love", "layout");
  revalidatePath("/admin");
}

// =============================================================================
// Reset space (admin only convenience — wipes user-added content + images)
// =============================================================================

export async function resetSpaceAction(slug: string) {
  const couple = await requireCouple(slug);
  const supabase = getSupabaseAdmin();

  const { data: images } = await supabase
    .from("memory_images")
    .select("storage_path")
    .eq("couple_id", couple.id);

  const paths =
    (images as MemoryImageRow[] | null)
      ?.map((row) => row.storage_path)
      .filter((p): p is string => Boolean(p)) ?? [];

  if (paths.length) {
    await supabase.storage.from(MEMORY_IMAGE_BUCKET).remove(paths).catch(() => {});
  }

  await supabase.from("memories").delete().eq("couple_id", couple.id);
  await supabase.from("wishlist_items").delete().eq("couple_id", couple.id);
  await supabase.from("love_notes").delete().eq("couple_id", couple.id);
  await supabase.from("important_dates").delete().eq("couple_id", couple.id);

  revalidateSpace();
}
