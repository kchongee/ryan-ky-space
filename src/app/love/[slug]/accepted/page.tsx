import { notFound } from "next/navigation";
import { AcceptedUnlock } from "@/components/confession/accepted-unlock";
import { isAllowedLoveSlug } from "@/lib/routes";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function AcceptedPage({ params }: PageProps) {
  const { slug } = await params;

  if (!isAllowedLoveSlug(slug)) {
    notFound();
  }

  return <AcceptedUnlock slug={slug} />;
}
