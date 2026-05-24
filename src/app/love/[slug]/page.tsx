import { notFound } from "next/navigation";
import { LoveEntry } from "@/components/confession/love-entry";
import { isAllowedLoveSlug } from "@/lib/routes";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function OpeningPage({ params }: PageProps) {
  const { slug } = await params;

  if (!isAllowedLoveSlug(slug)) {
    notFound();
  }

  return <LoveEntry slug={slug} />;
}
