"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Heart, MessageCircleHeart } from "lucide-react";
import { confessionCopy } from "@/features/confession/confession-content";
import {
  acceptConfessionAction,
  answerInPersonAction,
} from "@/features/confession/confession-actions";
import { loveRoute } from "@/lib/routes";
import { JourneyKicker } from "@/components/ui/journey-kicker";
import { PageContainer } from "@/components/ui/page-container";
import { RomanticButton } from "@/components/ui/romantic-button";
import { SoftBackground } from "@/components/ui/soft-background";
import { SoftCard } from "@/components/ui/soft-card";

type ConfessionSectionProps = {
  slug: string;
};

export function ConfessionSection({ slug }: ConfessionSectionProps) {
  const router = useRouter();
  const [pendingChoice, setPendingChoice] = useState<"accepted" | "answer" | null>(
    null,
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [, startTransition] = useTransition();

  function saveChoice(choice: "accepted" | "answer") {
    setPendingChoice(choice);
    setErrorMessage("");

    startTransition(async () => {
      try {
        if (choice === "accepted") {
          await acceptConfessionAction(slug);
          router.push(loveRoute(slug, "accepted"));
        } else {
          await answerInPersonAction(slug);
          router.push(loveRoute(slug, "answer-in-person"));
        }
      } catch (error) {
        console.error(error);
        setErrorMessage(
          "刚刚没有保存成功，但这句话还是算数。可以再按一次。",
        );
        setPendingChoice(null);
      }
    });
  }

  return (
    <SoftBackground>
      <PageContainer className="justify-start py-4">
        <div>
          <JourneyKicker>最后一页</JourneyKicker>
          <SoftCard>
            <h1 className="text-balance text-3xl font-semibold leading-[1.25]">
              {confessionCopy.title}
            </h1>

            <div className="mt-6 space-y-5 text-[16px] leading-8 text-muted-foreground">
              {confessionCopy.body.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            {pendingChoice ? (
              <p className="mt-7 rounded-2xl bg-muted/60 p-4 text-center text-sm text-muted-foreground">
                {confessionCopy.savingText}
              </p>
            ) : null}

            {errorMessage ? (
              <p className="mt-5 rounded-2xl bg-accent/70 p-4 text-center text-sm leading-7 text-primary">
                {errorMessage}
              </p>
            ) : null}

            <div className="mt-7 grid gap-3">
              <RomanticButton
                type="button"
                disabled={Boolean(pendingChoice)}
                onClick={() => saveChoice("accepted")}
              >
                <Heart className="size-4" aria-hidden="true" />
                {pendingChoice === "accepted"
                  ? "正在进入我们的第 1 天"
                  : confessionCopy.primaryButton}
              </RomanticButton>
              <RomanticButton
                type="button"
                variant="secondary"
                disabled={Boolean(pendingChoice)}
                onClick={() => saveChoice("answer")}
              >
                <MessageCircleHeart className="size-4" aria-hidden="true" />
                {pendingChoice === "answer"
                  ? "我会等妳当面说"
                  : confessionCopy.secondaryButton}
              </RomanticButton>
            </div>
          </SoftCard>
        </div>
      </PageContainer>
    </SoftBackground>
  );
}
