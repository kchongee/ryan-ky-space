import { notFound } from "next/navigation";
import { LoveEntry } from "@/components/confession/love-entry";
import { getConfessionSnapshot } from "@/features/confession/confession-actions";
import { isAllowedLoveSlug } from "@/lib/routes";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function OpeningPage({ params }: PageProps) {
  const { slug } = await params;

  if (!isAllowedLoveSlug(slug)) {
    notFound();
  }

  const state = await getConfessionSnapshot(slug);

  return <LoveEntry slug={slug} state={state} />;
}
