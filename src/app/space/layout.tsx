import type { ReactNode } from "react";
import { SpaceProvider } from "@/features/space/space-state";
import { loadSpaceState } from "@/features/space/space-snapshot";
import { DEFAULT_PRIVATE_SLUG } from "@/lib/routes";

export const dynamic = "force-dynamic";

export default async function SpaceLayout({ children }: { children: ReactNode }) {
  const snapshot = await loadSpaceState(DEFAULT_PRIVATE_SLUG);

  return (
    <SpaceProvider slug={DEFAULT_PRIVATE_SLUG} snapshot={snapshot}>
      {children}
    </SpaceProvider>
  );
}
