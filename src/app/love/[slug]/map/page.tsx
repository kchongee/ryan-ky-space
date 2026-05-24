import { notFound } from "next/navigation";
import { MemoryMapSection } from "@/components/confession/memory-map";
import { memoryStops } from "@/features/confession/confession-content";
import { isAllowedLoveSlug } from "@/lib/routes";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function MemoryMapPage({ params }: PageProps) {
  const { slug } = await params;

  if (!isAllowedLoveSlug(slug)) {
    notFound();
  }

  return <MemoryMapSection slug={slug} stops={memoryStops} />;
}
