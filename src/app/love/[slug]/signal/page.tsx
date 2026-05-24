import { notFound } from "next/navigation";
import { SignalCheck } from "@/components/confession/signal-check";
import { isAllowedLoveSlug } from "@/lib/routes";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function SignalPage({ params }: PageProps) {
  const { slug } = await params;

  if (!isAllowedLoveSlug(slug)) {
    notFound();
  }

  return <SignalCheck slug={slug} />;
}
