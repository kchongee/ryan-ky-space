import { notFound } from "next/navigation";
import { HerDetailsSection } from "@/components/confession/her-details";
import { herDetails } from "@/features/confession/confession-content";
import { isAllowedLoveSlug } from "@/lib/routes";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function DetailsPage({ params }: PageProps) {
  const { slug } = await params;

  if (!isAllowedLoveSlug(slug)) {
    notFound();
  }

  return <HerDetailsSection slug={slug} details={herDetails} />;
}
