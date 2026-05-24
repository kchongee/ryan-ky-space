import { notFound } from "next/navigation";
import { ConfessionReplayPage } from "@/components/confession/confession-replay-page";
import { isAllowedLoveSlug } from "@/lib/routes";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ReplayPage({ params }: PageProps) {
  const { slug } = await params;

  if (!isAllowedLoveSlug(slug)) {
    notFound();
  }

  return <ConfessionReplayPage slug={slug} />;
}
