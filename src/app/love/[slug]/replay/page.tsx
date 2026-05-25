import { notFound } from "next/navigation";
import { ConfessionReplayPage } from "@/components/confession/confession-replay-page";
import { getMemoryPointPhotoMapForSlug } from "@/lib/supabase/queries";
import { isAllowedLoveSlug } from "@/lib/routes";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ReplayPage({ params }: PageProps) {
  const { slug } = await params;

  if (!isAllowedLoveSlug(slug)) {
    notFound();
  }

  const photos = await getMemoryPointPhotoMapForSlug(slug);

  return <ConfessionReplayPage slug={slug} photos={photos} />;
}
