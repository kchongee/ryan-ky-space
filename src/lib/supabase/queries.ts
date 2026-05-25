import "server-only";
import { getSupabaseAdmin } from "./server";
import type {
  ConfessionResponseRow,
  CoupleRow,
  ImportantDateRow,
  LoveNoteRow,
  MemoryImageRow,
  MemoryPointPhotoRow,
  MemoryRow,
  WishlistItemRow,
} from "./types";

export async function getCoupleBySlug(slug: string): Promise<CoupleRow | null> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("couples")
    .select("*")
    .eq("private_slug", slug)
    .maybeSingle();

  if (error) {
    throw new Error(`getCoupleBySlug failed: ${error.message}`);
  }

  return (data as CoupleRow | null) ?? null;
}

export async function getLatestConfessionResponse(
  coupleId: string,
): Promise<ConfessionResponseRow | null> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("confession_responses")
    .select("*")
    .eq("couple_id", coupleId)
    .order("responded_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    throw new Error(`getLatestConfessionResponse failed: ${error.message}`);
  }

  return (data as ConfessionResponseRow | null) ?? null;
}

export type SpaceSnapshot = {
  memories: MemoryRow[];
  memoryImages: MemoryImageRow[];
  wishlist: WishlistItemRow[];
  notes: LoveNoteRow[];
  dates: ImportantDateRow[];
};

export async function getSpaceSnapshot(coupleId: string): Promise<SpaceSnapshot> {
  const supabase = getSupabaseAdmin();

  const [memoriesRes, imagesRes, wishlistRes, notesRes, datesRes] = await Promise.all([
    supabase
      .from("memories")
      .select("*")
      .eq("couple_id", coupleId)
      .order("memory_date", { ascending: false })
      .order("created_at", { ascending: false }),
    supabase
      .from("memory_images")
      .select("*")
      .eq("couple_id", coupleId)
      .order("sort_order", { ascending: true }),
    supabase
      .from("wishlist_items")
      .select("*")
      .eq("couple_id", coupleId)
      .order("created_at", { ascending: false }),
    supabase
      .from("love_notes")
      .select("*")
      .eq("couple_id", coupleId)
      .order("pinned", { ascending: false })
      .order("created_at", { ascending: false }),
    supabase
      .from("important_dates")
      .select("*")
      .eq("couple_id", coupleId)
      .order("date", { ascending: true }),
  ]);

  for (const res of [memoriesRes, imagesRes, wishlistRes, notesRes, datesRes]) {
    if (res.error) {
      throw new Error(`getSpaceSnapshot failed: ${res.error.message}`);
    }
  }

  return {
    memories: (memoriesRes.data ?? []) as MemoryRow[],
    memoryImages: (imagesRes.data ?? []) as MemoryImageRow[],
    wishlist: (wishlistRes.data ?? []) as WishlistItemRow[],
    notes: (notesRes.data ?? []) as LoveNoteRow[],
    dates: (datesRes.data ?? []) as ImportantDateRow[],
  };
}

export async function getMemoryPointPhotos(
  coupleId: string,
): Promise<MemoryPointPhotoRow[]> {
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase
    .from("memory_point_photos")
    .select("*")
    .eq("couple_id", coupleId);

  if (error) {
    throw new Error(`getMemoryPointPhotos failed: ${error.message}`);
  }

  return (data ?? []) as MemoryPointPhotoRow[];
}

export async function getMemoryPointPhotoMapForSlug(
  slug: string,
): Promise<Record<string, string>> {
  const couple = await getCoupleBySlug(slug);
  if (!couple) return {};
  const rows = await getMemoryPointPhotos(couple.id);
  return Object.fromEntries(rows.map((row) => [row.stop_id, row.image_url]));
}
