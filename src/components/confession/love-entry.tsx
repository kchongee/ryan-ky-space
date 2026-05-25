import { OpeningSection } from "@/components/confession/opening-section";
import { AnswerInPersonReturningLanding } from "@/components/confession/answer-in-person-returning-landing";
import { PausedLanding } from "@/components/confession/paused-landing";
import { UnlockedLanding } from "@/components/confession/unlocked-landing";
import type { ConfessionLocalState } from "@/features/confession/confession-state";

type LoveEntryProps = {
  slug: string;
  state: ConfessionLocalState;
};

export function LoveEntry({ slug, state }: LoveEntryProps) {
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
