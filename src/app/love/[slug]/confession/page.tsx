import { notFound } from "next/navigation";
import { ConfessionSection } from "@/components/confession/confession-section";
import { isAllowedLoveSlug } from "@/lib/routes";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ConfessionPage({ params }: PageProps) {
  const { slug } = await params;

  if (!isAllowedLoveSlug(slug)) {
    notFound();
  }

  return <ConfessionSection slug={slug} />;
}
