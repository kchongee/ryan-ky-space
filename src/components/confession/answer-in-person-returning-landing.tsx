import { ArrowRight, Heart, MessageCircleHeart } from "lucide-react";
import { answerInPersonReturningCopy } from "@/features/confession/confession-content";
import { loveRoute } from "@/lib/routes";
import { JourneyKicker } from "@/components/ui/journey-kicker";
import { PageContainer } from "@/components/ui/page-container";
import { RomanticLink } from "@/components/ui/romantic-button";
import { SoftBackground } from "@/components/ui/soft-background";
import { SoftCard } from "@/components/ui/soft-card";

type AnswerInPersonReturningLandingProps = {
  slug: string;
};

export function AnswerInPersonReturningLanding({
  slug,
}: AnswerInPersonReturningLandingProps) {
  return (
    <SoftBackground>
      <PageContainer>
        <div>
          <JourneyKicker>{answerInPersonReturningCopy.kicker}</JourneyKicker>
          <SoftCard className="text-center">
            <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-3xl bg-secondary/25 text-secondary-foreground">
              <MessageCircleHeart className="size-7" aria-hidden="true" />
            </div>
            <h1 className="text-balance text-3xl font-semibold leading-[1.25]">
              {answerInPersonReturningCopy.title}
            </h1>
            <div className="mt-6 space-y-3 text-[16px] leading-8 text-muted-foreground">
              {answerInPersonReturningCopy.body.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <div className="mt-8 grid gap-3">
              <RomanticLink href={loveRoute(slug, "replay")} variant="secondary">
                <Heart className="size-4" aria-hidden="true" />
                {answerInPersonReturningCopy.primaryButton}
              </RomanticLink>
              <RomanticLink href={loveRoute(slug, "confession")} variant="ghost">
                {answerInPersonReturningCopy.secondaryButton}
                <ArrowRight className="size-4" aria-hidden="true" />
              </RomanticLink>
            </div>
          </SoftCard>
        </div>
      </PageContainer>
    </SoftBackground>
  );
}
