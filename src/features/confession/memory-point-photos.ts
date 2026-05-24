"use client";

export type MemoryPointPhotoMap = Record<string, string>;

const STORAGE_KEY = "confession_site:memory_point_photos";

export function getMemoryPointPhotos(): MemoryPointPhotoMap {
  if (typeof window === "undefined") {
    return {};
  }

  const stored = window.localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    return {};
  }

  try {
    return JSON.parse(stored) as MemoryPointPhotoMap;
  } catch {
    return {};
  }
}

export function setMemoryPointPhoto(stopId: string, imageDataUrl: string) {
  const photos = getMemoryPointPhotos();
  const next = {
    ...photos,
    [stopId]: imageDataUrl,
  };

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export function removeMemoryPointPhoto(stopId: string) {
  const photos = getMemoryPointPhotos();
  const { [stopId]: _removed, ...next } = photos;

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}
