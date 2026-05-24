import { notFound } from "next/navigation";
import { HeartProgressSection } from "@/components/confession/heart-progress";
import { progressSteps } from "@/features/confession/confession-content";
import { isAllowedLoveSlug } from "@/lib/routes";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProgressPage({ params }: PageProps) {
  const { slug } = await params;

  if (!isAllowedLoveSlug(slug)) {
    notFound();
  }

  return <HeartProgressSection slug={slug} steps={progressSteps} />;
}
