import { notFound } from "next/navigation";
import { MemoryMapSection } from "@/components/confession/memory-map";
import { memoryStops } from "@/features/confession/confession-content";
import { getMemoryPointPhotoMapForSlug } from "@/lib/supabase/queries";
import { isAllowedLoveSlug } from "@/lib/routes";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function MemoryMapPage({ params }: PageProps) {
  const { slug } = await params;

  if (!isAllowedLoveSlug(slug)) {
    notFound();
  }

  const photos = await getMemoryPointPhotoMapForSlug(slug);

  return <MemoryMapSection slug={slug} stops={memoryStops} photos={photos} />;
}
