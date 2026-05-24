import { notFound } from "next/navigation";
import { AnswerInPersonSection } from "@/components/confession/answer-in-person-section";
import { isAllowedLoveSlug } from "@/lib/routes";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function AnswerInPersonPage({ params }: PageProps) {
  const { slug } = await params;

  if (!isAllowedLoveSlug(slug)) {
    notFound();
  }

  return <AnswerInPersonSection slug={slug} />;
}
