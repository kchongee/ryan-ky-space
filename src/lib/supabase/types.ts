export type CoupleStatus = "pending" | "active" | "paused";
export type ConfessionResponseKind = "accepted" | "answer_in_person";
export type ContentStatusDB = "active" | "inactive";
export type WishStatusDB = "active" | "completed" | "inactive";
export type MemorySourceTypeDB = "manual" | "wishlist" | "note" | "confession";
export type ImportantDateTypeDB =
  | "first_chat"
  | "confession"
  | "relationship_start"
  | "birthday"
  | "custom";

export type CoupleRow = {
  id: string;
  couple_name: string;
  private_slug: string;
  relationship_start_date: string | null;
  first_chat_date: string | null;
  confession_date: string | null;
  status: CoupleStatus;
  created_at: string;
  updated_at: string;
};

export type ConfessionResponseRow = {
  id: string;
  couple_id: string;
  response: ConfessionResponseKind;
  responded_at: string;
  metadata: Record<string, unknown>;
};

export type MemoryRow = {
  id: string;
  couple_id: string;
  title: string;
  content: string;
  memory_date: string;
  location: string;
  mood: string;
  status: ContentStatusDB;
  is_favorite: boolean;
  source_type: MemorySourceTypeDB;
  created_at: string;
  updated_at: string;
};

export type MemoryImageRow = {
  id: string;
  memory_id: string;
  couple_id: string;
  image_url: string;
  storage_path: string | null;
  caption: string;
  sort_order: number;
  status: ContentStatusDB;
  created_at: string;
};

export type WishlistItemRow = {
  id: string;
  couple_id: string;
  title: string;
  description: string;
  status: WishStatusDB;
  completed_at: string | null;
  completed_memory_id: string | null;
  created_at: string;
  updated_at: string;
};

export type LoveNoteRow = {
  id: string;
  couple_id: string;
  content: string;
  pinned: boolean;
  status: ContentStatusDB;
  converted_memory_id: string | null;
  created_at: string;
  updated_at: string;
};

export type ImportantDateRow = {
  id: string;
  couple_id: string;
  title: string;
  date: string;
  type: ImportantDateTypeDB;
  repeat_yearly: boolean;
  status: ContentStatusDB;
  created_at: string;
  updated_at: string;
};

export type MemoryPointPhotoRow = {
  id: string;
  couple_id: string;
  stop_id: string;
  image_url: string;
  storage_path: string | null;
  created_at: string;
  updated_at: string;
};

export const MEMORY_IMAGE_BUCKET = "couple-memory-images";
