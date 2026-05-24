"use client";

import { useEffect, useMemo, useState } from "react";

export type ContentStatus = "active" | "inactive";
export type WishStatus = "active" | "completed" | "inactive";

export type Memory = {
  id: string;
  title: string;
  content: string;
  memoryDate: string;
  location: string;
  mood: string;
  imageDataUrl?: string;
  status: ContentStatus;
  isFavorite: boolean;
  sourceType: "manual" | "wishlist" | "note" | "confession";
  createdAt: string;
};

export type WishlistItem = {
  id: string;
  title: string;
  description: string;
  status: WishStatus;
  completedAt?: string;
  completedMemoryId?: string;
  createdAt: string;
};

export type LoveNote = {
  id: string;
  content: string;
  pinned: boolean;
  status: ContentStatus;
  convertedMemoryId?: string;
  createdAt: string;
};

export type ImportantDate = {
  id: string;
  title: string;
  date: string;
  type: "first_chat" | "confession" | "relationship_start" | "birthday" | "custom";
  repeatYearly: boolean;
  status: ContentStatus;
  createdAt: string;
};

export type SpaceState = {
  memories: Memory[];
  wishlist: WishlistItem[];
  notes: LoveNote[];
  dates: ImportantDate[];
};

export type MemoryInput = {
  title: string;
  content?: string;
  memoryDate?: string;
  location?: string;
  mood?: string;
  imageDataUrl?: string;
  sourceType?: Memory["sourceType"];
};

const STORAGE_KEY = "confession_site:space:data";

function id(prefix: string) {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}_${crypto.randomUUID()}`;
  }

  return `${prefix}_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function now() {
  return new Date().toISOString();
}

function initialSpaceState(): SpaceState {
  const createdAt = now();

  return {
    memories: [],
    wishlist: [
      {
        id: "wish_ktv",
        title: "一起唱 K",
        description: "以后想听妳唱很多歌。",
        status: "active",
        createdAt,
      },
      {
        id: "wish_cheer",
        title: "一起去看 cheer",
        description: "看妳认真喜欢的东西。",
        status: "active",
        createdAt,
      },
      {
        id: "wish_dessert",
        title: "一起吃甜点",
        description: "PJ / Puchong 都可以。",
        status: "active",
        createdAt,
      },
      {
        id: "wish_pet_cafe",
        title: "一起去新的 pet cafe",
        description: "再去看可爱的动物。",
        status: "active",
        createdAt,
      },
      {
        id: "wish_klcc",
        title: "一起去 KLCC 拍照",
        description: "记录新的小片段。",
        status: "active",
        createdAt,
      },
      {
        id: "wish_fun_fair",
        title: "一起去 fun fair again",
        description: "这一次可以更自然一点牵手。",
        status: "active",
        createdAt,
      },
      {
        id: "wish_watson",
        title: "一起逛 Watson 买奇奇怪怪的东西",
        description: "生活化但很像我们。",
        status: "active",
        createdAt,
      },
    ],
    notes: [
      {
        id: "note_water",
        content: "练 cheer 要小心一点，也记得喝水。",
        pinned: true,
        status: "active",
        createdAt,
      },
    ],
    dates: [
      {
        id: "date_confession",
        title: "告白日",
        date: today(),
        type: "confession",
        repeatYearly: true,
        status: "active",
        createdAt,
      },
    ],
  };
}

function readSpaceState(): SpaceState {
  if (typeof window === "undefined") {
    return initialSpaceState();
  }

  const stored = window.localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    const initial = initialSpaceState();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
    return initial;
  }

  try {
    return JSON.parse(stored) as SpaceState;
  } catch {
    const initial = initialSpaceState();
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
    return initial;
  }
}

function writeSpaceState(state: SpaceState) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function daysSince(date?: string) {
  if (!date) {
    return 1;
  }

  const start = new Date(`${date}T00:00:00`);
  const current = new Date(`${today()}T00:00:00`);
  const diff = current.getTime() - start.getTime();

  return Math.max(1, Math.floor(diff / 86_400_000) + 1);
}

export function daysUntil(date: string, repeatYearly: boolean) {
  const current = new Date(`${today()}T00:00:00`);
  const target = new Date(`${date}T00:00:00`);

  if (repeatYearly) {
    target.setFullYear(current.getFullYear());

    if (target < current) {
      target.setFullYear(current.getFullYear() + 1);
    }
  }

  return Math.ceil((target.getTime() - current.getTime()) / 86_400_000);
}

export function useSpaceState() {
  const [state, setState] = useState<SpaceState | null>(null);

  useEffect(() => {
    setState(readSpaceState());
  }, []);

  function update(mutator: (current: SpaceState) => SpaceState) {
    setState((current) => {
      const next = mutator(current ?? readSpaceState());
      writeSpaceState(next);
      return next;
    });
  }

  const actions = useMemo(
    () => ({
      addMemory(input: MemoryInput) {
        const memory: Memory = {
          id: id("memory"),
          title: input.title,
          content: input.content ?? "",
          memoryDate: input.memoryDate || today(),
          location: input.location ?? "",
          mood: input.mood ?? "",
          imageDataUrl: input.imageDataUrl,
          status: "active",
          isFavorite: false,
          sourceType: input.sourceType ?? "manual",
          createdAt: now(),
        };

        update((current) => ({
          ...current,
          memories: [memory, ...current.memories],
        }));

        return memory;
      },
      hideMemory(memoryId: string) {
        update((current) => ({
          ...current,
          memories: current.memories.map((memory) =>
            memory.id === memoryId ? { ...memory, status: "inactive" } : memory,
          ),
        }));
      },
      toggleFavorite(memoryId: string) {
        update((current) => ({
          ...current,
          memories: current.memories.map((memory) =>
            memory.id === memoryId
              ? { ...memory, isFavorite: !memory.isFavorite }
              : memory,
          ),
        }));
      },
      addWish(title: string, description: string) {
        const wish: WishlistItem = {
          id: id("wish"),
          title,
          description,
          status: "active",
          createdAt: now(),
        };

        update((current) => ({
          ...current,
          wishlist: [wish, ...current.wishlist],
        }));
      },
      hideWish(wishId: string) {
        update((current) => ({
          ...current,
          wishlist: current.wishlist.map((wish) =>
            wish.id === wishId ? { ...wish, status: "inactive" } : wish,
          ),
        }));
      },
      completeWish(wishId: string) {
        update((current) => ({
          ...current,
          wishlist: current.wishlist.map((wish) =>
            wish.id === wishId
              ? { ...wish, status: "completed", completedAt: now() }
              : wish,
          ),
        }));
      },
      convertWishToMemory(wishId: string) {
        update((current) => {
          const wish = current.wishlist.find((item) => item.id === wishId);

          if (!wish) {
            return current;
          }

          const memory: Memory = {
            id: id("memory"),
            title: wish.title,
            content: wish.description,
            memoryDate: today(),
            location: "",
            mood: "完成了一件想一起做的事",
            status: "active",
            isFavorite: false,
            sourceType: "wishlist",
            createdAt: now(),
          };

          return {
            ...current,
            memories: [memory, ...current.memories],
            wishlist: current.wishlist.map((item) =>
              item.id === wishId
                ? {
                    ...item,
                    status: "completed",
                    completedAt: item.completedAt ?? now(),
                    completedMemoryId: memory.id,
                  }
                : item,
            ),
          };
        });
      },
      addNote(content: string) {
        const note: LoveNote = {
          id: id("note"),
          content,
          pinned: false,
          status: "active",
          createdAt: now(),
        };

        update((current) => ({
          ...current,
          notes: [note, ...current.notes],
        }));
      },
      hideNote(noteId: string) {
        update((current) => ({
          ...current,
          notes: current.notes.map((note) =>
            note.id === noteId ? { ...note, status: "inactive" } : note,
          ),
        }));
      },
      togglePin(noteId: string) {
        update((current) => ({
          ...current,
          notes: current.notes.map((note) =>
            note.id === noteId ? { ...note, pinned: !note.pinned } : note,
          ),
        }));
      },
      convertNoteToMemory(noteId: string) {
        update((current) => {
          const note = current.notes.find((item) => item.id === noteId);

          if (!note) {
            return current;
          }

          const memory: Memory = {
            id: id("memory"),
            title: "今天偷偷留给妳的话",
            content: note.content,
            memoryDate: today(),
            location: "",
            mood: "小纸条",
            status: "active",
            isFavorite: false,
            sourceType: "note",
            createdAt: now(),
          };

          return {
            ...current,
            memories: [memory, ...current.memories],
            notes: current.notes.map((item) =>
              item.id === noteId ? { ...item, convertedMemoryId: memory.id } : item,
            ),
          };
        });
      },
      addDate(title: string, date: string, repeatYearly: boolean) {
        const item: ImportantDate = {
          id: id("date"),
          title,
          date,
          type: "custom",
          repeatYearly,
          status: "active",
          createdAt: now(),
        };

        update((current) => ({
          ...current,
          dates: [item, ...current.dates],
        }));
      },
      hideDate(dateId: string) {
        update((current) => ({
          ...current,
          dates: current.dates.map((date) =>
            date.id === dateId ? { ...date, status: "inactive" } : date,
          ),
        }));
      },
      resetSpace() {
        const initial = initialSpaceState();
        writeSpaceState(initial);
        setState(initial);
      },
    }),
    [],
  );

  return {
    state: state ?? initialSpaceState(),
    isReady: Boolean(state),
    actions,
  };
}
