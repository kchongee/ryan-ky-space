"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useTransition,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import {
  addDateAction,
  addMemoryAction,
  addNoteAction,
  addWishAction,
  completeWishAction,
  convertNoteToMemoryAction,
  convertWishToMemoryAction,
  hideDateAction,
  hideMemoryAction,
  hideNoteAction,
  hideWishAction,
  resetSpaceAction,
  toggleMemoryFavoriteAction,
  toggleNotePinAction,
  type AddMemoryInput as ServerAddMemoryInput,
} from "@/features/space/space-actions";

export type ContentStatus = "active" | "inactive";
export type WishStatus = "active" | "completed" | "inactive";

export type Memory = {
  id: string;
  title: string;
  content: string;
  memoryDate: string;
  location: string;
  mood: string;
  imageUrl?: string;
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
  imageFile?: File;
  sourceType?: Memory["sourceType"];
};

export function daysSince(date?: string) {
  if (!date) {
    return 1;
  }

  const start = new Date(`${date}T00:00:00`);
  const current = new Date(`${new Date().toISOString().slice(0, 10)}T00:00:00`);
  const diff = current.getTime() - start.getTime();

  return Math.max(1, Math.floor(diff / 86_400_000) + 1);
}

export function daysUntil(date: string, repeatYearly: boolean) {
  const today = new Date().toISOString().slice(0, 10);
  const current = new Date(`${today}T00:00:00`);
  const target = new Date(`${date}T00:00:00`);

  if (repeatYearly) {
    target.setFullYear(current.getFullYear());
    if (target < current) {
      target.setFullYear(current.getFullYear() + 1);
    }
  }

  return Math.ceil((target.getTime() - current.getTime()) / 86_400_000);
}

type SpaceContextValue = {
  slug: string;
  state: SpaceState;
  isPending: boolean;
  errorMessage: string;
};

const SpaceContext = createContext<SpaceContextValue | null>(null);

type SpaceProviderProps = {
  slug: string;
  snapshot: SpaceState;
  children: ReactNode;
};

export function SpaceProvider({ slug, snapshot, children }: SpaceProviderProps) {
  const [errorMessage] = useState("");
  const [isPending] = useTransition();

  const value = useMemo<SpaceContextValue>(
    () => ({ slug, state: snapshot, isPending, errorMessage }),
    [slug, snapshot, isPending, errorMessage],
  );

  return <SpaceContext.Provider value={value}>{children}</SpaceContext.Provider>;
}

function useSpaceContext() {
  const ctx = useContext(SpaceContext);
  if (!ctx) {
    throw new Error("useSpaceState must be used inside <SpaceProvider>");
  }
  return ctx;
}

type ServerActionRunner = <T>(action: () => Promise<T>) => Promise<T | undefined>;

function useActionRunner(): {
  run: ServerActionRunner;
  isPending: boolean;
  errorMessage: string;
} {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [errorMessage, setErrorMessage] = useState("");

  const run: ServerActionRunner = useCallback(
    (action) =>
      new Promise((resolve) => {
        setErrorMessage("");
        startTransition(async () => {
          try {
            const result = await action();
            router.refresh();
            resolve(result);
          } catch (error) {
            console.error(error);
            setErrorMessage(
              error instanceof Error ? error.message : "操作没成功，请再试一次。",
            );
            resolve(undefined);
          }
        });
      }),
    [router],
  );

  return { run, isPending, errorMessage };
}

export function useSpaceState() {
  const ctx = useSpaceContext();
  const { run, isPending, errorMessage } = useActionRunner();
  const slug = ctx.slug;

  const actions = useMemo(
    () => ({
      addMemory: (input: MemoryInput) => {
        const { imageFile, ...rest } = input;
        const payload: ServerAddMemoryInput = {
          title: rest.title,
          content: rest.content,
          memoryDate: rest.memoryDate,
          location: rest.location,
          mood: rest.mood,
          sourceType: rest.sourceType,
        };
        return run(() => addMemoryAction(slug, payload, imageFile ?? null));
      },
      hideMemory: (memoryId: string) =>
        run(() => hideMemoryAction(slug, memoryId)),
      toggleFavorite: (memoryId: string) =>
        run(() => toggleMemoryFavoriteAction(slug, memoryId)),
      addWish: (title: string, description: string) =>
        run(() => addWishAction(slug, title, description)),
      hideWish: (wishId: string) => run(() => hideWishAction(slug, wishId)),
      completeWish: (wishId: string) => run(() => completeWishAction(slug, wishId)),
      convertWishToMemory: (wishId: string) =>
        run(() => convertWishToMemoryAction(slug, wishId)),
      addNote: (content: string) => run(() => addNoteAction(slug, content)),
      hideNote: (noteId: string) => run(() => hideNoteAction(slug, noteId)),
      togglePin: (noteId: string) => run(() => toggleNotePinAction(slug, noteId)),
      convertNoteToMemory: (noteId: string) =>
        run(() => convertNoteToMemoryAction(slug, noteId)),
      addDate: (title: string, date: string, repeatYearly: boolean) =>
        run(() => addDateAction(slug, title, date, repeatYearly)),
      hideDate: (dateId: string) => run(() => hideDateAction(slug, dateId)),
      resetSpace: () => run(() => resetSpaceAction(slug)),
    }),
    [run, slug],
  );

  return {
    state: ctx.state,
    isReady: true,
    isPending,
    errorMessage,
    actions,
  };
}
