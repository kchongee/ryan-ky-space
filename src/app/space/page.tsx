import { SpaceDashboard } from "@/components/space/space-dashboard";
import { getConfessionSnapshot } from "@/features/confession/confession-actions";
import { DEFAULT_PRIVATE_SLUG } from "@/lib/routes";

export const dynamic = "force-dynamic";

export default async function SpacePreviewPage() {
  const confessionState = await getConfessionSnapshot(DEFAULT_PRIVATE_SLUG);
  return <SpaceDashboard confessionState={confessionState} />;
}
