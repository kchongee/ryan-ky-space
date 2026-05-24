import { MessageCircleHeart } from "lucide-react";
import { answerInPersonCopy } from "@/features/confession/confession-content";
import { loveRoute } from "@/lib/routes";
import { JourneyKicker } from "@/components/ui/journey-kicker";
import { PageContainer } from "@/components/ui/page-container";
import { RomanticLink } from "@/components/ui/romantic-button";
import { SoftBackground } from "@/components/ui/soft-background";
import { SoftCard } from "@/components/ui/soft-card";

type AnswerInPersonSectionProps = {
  slug: string;
};

export function AnswerInPersonSection({ slug }: AnswerInPersonSectionProps) {
  return (
    <SoftBackground>
      <PageContainer>
        <div>
          <JourneyKicker>我会认真等妳</JourneyKicker>
          <SoftCard className="text-center">
            <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-3xl bg-secondary/25 text-secondary-foreground">
              <MessageCircleHeart className="size-7" aria-hidden="true" />
            </div>
            <h1 className="text-balance text-3xl font-semibold leading-[1.25]">
              {answerInPersonCopy.title}
            </h1>
            <div className="mt-6 space-y-4 text-[16px] leading-8 text-muted-foreground">
              {answerInPersonCopy.body.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              {answerInPersonCopy.tinyText}
            </p>
            <RomanticLink
              href={loveRoute(slug)}
              variant="secondary"
              className="mt-8"
            >
              {answerInPersonCopy.button}
            </RomanticLink>
          </SoftCard>
        </div>
      </PageContainer>
    </SoftBackground>
  );
}
