import { SettingsPage } from "@/components/space/settings-page";
import { getMemoryPointPhotoMapForSlug } from "@/lib/supabase/queries";
import { DEFAULT_PRIVATE_SLUG } from "@/lib/routes";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const memoryPointPhotos = await getMemoryPointPhotoMapForSlug(DEFAULT_PRIVATE_SLUG);
  return <SettingsPage memoryPointPhotos={memoryPointPhotos} />;
}
