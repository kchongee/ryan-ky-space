"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { OpeningSection } from "@/components/confession/opening-section";
import { AnswerInPersonReturningLanding } from "@/components/confession/answer-in-person-returning-landing";
import { PausedLanding } from "@/components/confession/paused-landing";
import { UnlockedLanding } from "@/components/confession/unlocked-landing";
import {
  getConfessionState,
  type ConfessionLocalState,
} from "@/features/confession/confession-state";
import { PageContainer } from "@/components/ui/page-container";
import { SoftBackground } from "@/components/ui/soft-background";
import { SoftCard } from "@/components/ui/soft-card";

type LoveEntryProps = {
  slug: string;
};

export function LoveEntry({ slug }: LoveEntryProps) {
  const [state, setState] = useState<ConfessionLocalState | null>(null);

  useEffect(() => {
    setState(getConfessionState(slug));
  }, [slug]);

  if (!state) {
    return (
      <SoftBackground>
        <PageContainer>
          <SoftCard className="text-center">
            <Loader2 className="mx-auto size-6 animate-spin text-primary" />
            <p className="mt-4 text-sm text-muted-foreground">
              正在读取这个小网站的状态...
            </p>
          </SoftCard>
        </PageContainer>
      </SoftBackground>
    );
  }

  if (state.coupleStatus === "active") {
    return <UnlockedLanding slug={slug} state={state} />;
  }

  if (state.coupleStatus === "paused") {
    return <PausedLanding />;
  }

  if (state.latestResponse === "answer_in_person") {
    return <AnswerInPersonReturningLanding slug={slug} />;
  }

  return <OpeningSection slug={slug} />;
}
