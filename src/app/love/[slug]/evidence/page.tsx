import { notFound } from "next/navigation";
import { EvidenceCardsSection } from "@/components/confession/evidence-cards-section";
import { evidenceCards } from "@/features/confession/confession-content";
import { isAllowedLoveSlug } from "@/lib/routes";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function EvidencePage({ params }: PageProps) {
  const { slug } = await params;

  if (!isAllowedLoveSlug(slug)) {
    notFound();
  }

  return <EvidenceCardsSection slug={slug} cards={evidenceCards} />;
}
