import { ArrowRight, CalendarHeart, History, Sparkles } from "lucide-react";
import { unlockedLandingCopy } from "@/features/confession/confession-content";
import type { ConfessionLocalState } from "@/features/confession/confession-state";
import { loveRoute } from "@/lib/routes";
import { JourneyKicker } from "@/components/ui/journey-kicker";
import { PageContainer } from "@/components/ui/page-container";
import { RomanticLink } from "@/components/ui/romantic-button";
import { SoftBackground } from "@/components/ui/soft-background";
import { SoftCard } from "@/components/ui/soft-card";

type UnlockedLandingProps = {
  slug: string;
  state?: ConfessionLocalState;
};

export function UnlockedLanding({ slug, state }: UnlockedLandingProps) {
  return (
    <SoftBackground>
      <PageContainer>
        <div>
          <JourneyKicker>{unlockedLandingCopy.kicker}</JourneyKicker>
          <SoftCard>
            <div className="mb-6 flex items-center justify-between gap-4">
              <div className="flex size-14 items-center justify-center rounded-3xl bg-accent text-primary">
                <Sparkles className="size-7" aria-hidden="true" />
              </div>
              <div className="rounded-full bg-secondary/20 px-3 py-1 text-sm text-secondary-foreground">
                甜蜜证据记录中
              </div>
            </div>

            <h1 className="text-balance text-3xl font-semibold leading-[1.25]">
              {unlockedLandingCopy.title}
            </h1>

            <div className="mt-6 space-y-4 text-[16px] leading-8 text-muted-foreground">
              {unlockedLandingCopy.body.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            {state?.relationshipStartDate ? (
              <div className="mt-6 rounded-2xl border border-border/70 bg-white/65 p-4 text-[15px] leading-7 text-muted-foreground">
                <div className="mb-2 flex items-center gap-2 text-foreground">
                  <CalendarHeart className="size-4 text-primary" aria-hidden="true" />
                  <span className="font-medium">我们的开始</span>
                </div>
                <p>关系开始日期：{state.relationshipStartDate}</p>
                {state.confessionDate ? <p>告白日期：{state.confessionDate}</p> : null}
              </div>
            ) : null}

            <p className="mt-6 rounded-2xl bg-muted/55 p-4 text-sm leading-7 text-muted-foreground">
              {unlockedLandingCopy.smallNote}
            </p>

            <div className="mt-7 grid gap-3">
              <RomanticLink href="/space">
                {unlockedLandingCopy.primaryButton}
                <ArrowRight className="size-4" aria-hidden="true" />
              </RomanticLink>
              <RomanticLink href={loveRoute(slug, "replay")} variant="secondary">
                <History className="size-4" aria-hidden="true" />
                {unlockedLandingCopy.secondaryButton}
              </RomanticLink>
            </div>
          </SoftCard>
        </div>
      </PageContainer>
    </SoftBackground>
  );
}
