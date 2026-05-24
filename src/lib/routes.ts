import { DEFAULT_PRIVATE_SLUG as FALLBACK_PRIVATE_SLUG } from "@/lib/constants";

export const DEFAULT_PRIVATE_SLUG =
  process.env.PRIVATE_CONFESSION_SLUG ?? FALLBACK_PRIVATE_SLUG;

export function loveRoute(slug: string, segment?: string) {
  return segment ? `/love/${slug}/${segment}` : `/love/${slug}`;
}

export function isAllowedLoveSlug(slug: string) {
  return slug === DEFAULT_PRIVATE_SLUG;
}
