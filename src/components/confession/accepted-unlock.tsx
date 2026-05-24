import { ArrowRight, Sparkles } from "lucide-react";
import { acceptedCopy } from "@/features/confession/confession-content";
import { JourneyKicker } from "@/components/ui/journey-kicker";
import { PageContainer } from "@/components/ui/page-container";
import { RomanticLink } from "@/components/ui/romantic-button";
import { SoftBackground } from "@/components/ui/soft-background";
import { SoftCard } from "@/components/ui/soft-card";

type AcceptedUnlockProps = {
  slug: string;
};

export function AcceptedUnlock({ slug }: AcceptedUnlockProps) {
  return (
    <SoftBackground>
      <PageContainer>
        <div>
          <JourneyKicker>第 1 天</JourneyKicker>
          <SoftCard className="text-center">
            <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-3xl bg-accent text-primary">
              <Sparkles className="size-7" aria-hidden="true" />
            </div>
            <h1 className="text-balance text-3xl font-semibold leading-[1.25]">
              {acceptedCopy.title}
            </h1>
            <div className="mt-6 space-y-4 text-[16px] leading-8 text-muted-foreground">
              {acceptedCopy.body.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <RomanticLink href="/space" className="mt-8">
              {acceptedCopy.button}
              <ArrowRight className="size-4" aria-hidden="true" />
            </RomanticLink>
            <RomanticLink
              href={`/love/${slug}/replay`}
              variant="ghost"
              className="mt-3"
            >
              重看那天的小网站
            </RomanticLink>
          </SoftCard>
        </div>
      </PageContainer>
    </SoftBackground>
  );
}
