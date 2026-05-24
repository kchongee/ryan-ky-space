"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, HeartPulse } from "lucide-react";
import {
  progressCopy,
  type HeartProgressStep,
} from "@/features/confession/confession-content";
import { loveRoute } from "@/lib/routes";
import { JourneyKicker } from "@/components/ui/journey-kicker";
import { PageContainer } from "@/components/ui/page-container";
import { RomanticLink } from "@/components/ui/romantic-button";
import { SoftBackground } from "@/components/ui/soft-background";
import { SoftCard } from "@/components/ui/soft-card";

type HeartProgressSectionProps = {
  slug: string;
  steps: HeartProgressStep[];
};

export function HeartProgressSection({ slug, steps }: HeartProgressSectionProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < steps.length - 1) {
      const timer = window.setTimeout(
        () => setCurrentIndex((value) => value + 1),
        680,
      );
      return () => window.clearTimeout(timer);
    }
  }, [currentIndex, steps.length]);

  const currentStep = steps[currentIndex];
  const isComplete = currentStep?.percentage === 100;

  return (
    <SoftBackground>
      <PageContainer>
        <div>
          <JourneyKicker>最终确认中</JourneyKicker>
          <SoftCard>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-accent text-primary">
                <HeartPulse className="size-6" aria-hidden="true" />
              </div>
              <h1 className="text-3xl font-semibold">{progressCopy.title}</h1>
            </div>

            <div className="rounded-3xl border border-border/80 bg-white/70 p-5">
              <div className="mb-4 flex items-end justify-between gap-4">
                <p className="text-sm text-muted-foreground">心动进度</p>
                <p className="text-3xl font-semibold text-primary">
                  {currentStep.percentage}%
                </p>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-muted">
                <motion.div
                  className="h-full rounded-full bg-primary"
                  animate={{ width: `${currentStep.percentage}%` }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                />
              </div>
              <motion.p
                key={currentStep.text}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28 }}
                className="mt-5 min-h-[56px] text-[16px] leading-8 text-muted-foreground"
              >
                {currentStep.percentage}%：{currentStep.text}
              </motion.p>
            </div>

            {isComplete ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="mt-6"
              >
                <div className="rounded-3xl bg-accent/70 p-5 text-[18px] font-semibold leading-8">
                  {progressCopy.result.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <div className="mt-4 space-y-2 text-[16px] leading-8 text-muted-foreground">
                  {progressCopy.followUp.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <RomanticLink href={loveRoute(slug, "confession")} className="mt-7">
                  {progressCopy.button}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </RomanticLink>
              </motion.div>
            ) : null}
          </SoftCard>
        </div>
      </PageContainer>
    </SoftBackground>
  );
}
