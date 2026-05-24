import { PauseCircle } from "lucide-react";
import { pausedLandingCopy } from "@/features/confession/confession-content";
import { JourneyKicker } from "@/components/ui/journey-kicker";
import { PageContainer } from "@/components/ui/page-container";
import { SoftBackground } from "@/components/ui/soft-background";
import { SoftCard } from "@/components/ui/soft-card";

export function PausedLanding() {
  return (
    <SoftBackground>
      <PageContainer>
        <div>
          <JourneyKicker>{pausedLandingCopy.kicker}</JourneyKicker>
          <SoftCard className="text-center">
            <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-3xl bg-muted text-muted-foreground">
              <PauseCircle className="size-7" aria-hidden="true" />
            </div>
            <h1 className="text-balance text-3xl font-semibold leading-[1.25]">
              {pausedLandingCopy.title}
            </h1>
            <div className="mt-6 space-y-3 text-[16px] leading-8 text-muted-foreground">
              {pausedLandingCopy.body.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </SoftCard>
        </div>
      </PageContainer>
    </SoftBackground>
  );
}
