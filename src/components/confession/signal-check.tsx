"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Activity, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { signalCheckCopy } from "@/features/confession/confession-content";
import { loveRoute } from "@/lib/routes";
import { JourneyKicker } from "@/components/ui/journey-kicker";
import { PageContainer } from "@/components/ui/page-container";
import { RomanticButton, RomanticLink } from "@/components/ui/romantic-button";
import { SoftBackground } from "@/components/ui/soft-background";
import { SoftCard } from "@/components/ui/soft-card";

type SignalCheckProps = {
  slug: string;
};

export function SignalCheck({ slug }: SignalCheckProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (currentIndex < signalCheckCopy.scanLines.length) {
      const timer = window.setTimeout(() => {
        setCurrentIndex((value) => value + 1);
      }, 720);
      return () => window.clearTimeout(timer);
    }

    const completeTimer = window.setTimeout(() => setIsComplete(true), 420);
    return () => window.clearTimeout(completeTimer);
  }, [currentIndex]);

  const visibleLines = useMemo(
    () => signalCheckCopy.scanLines.slice(0, currentIndex),
    [currentIndex],
  );

  const progress =
    (Math.min(currentIndex, signalCheckCopy.scanLines.length) /
      signalCheckCopy.scanLines.length) *
    100;

  return (
    <SoftBackground>
      <PageContainer>
        <div>
          <JourneyKicker>系统检测中</JourneyKicker>
          <SoftCard>
            <div className="mb-6 flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-secondary/25 text-secondary-foreground">
                <Activity className="size-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">
                  {signalCheckCopy.status}
                </p>
                <h1 className="mt-1 text-3xl font-semibold">
                  {signalCheckCopy.title}
                </h1>
              </div>
            </div>

            <div className="rounded-2xl border border-secondary/35 bg-white/65 p-4">
              <div className="h-2 overflow-hidden rounded-full bg-secondary/15">
                <motion.div
                  className="h-full rounded-full bg-secondary"
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                />
              </div>

              <div className="mt-4 min-h-[124px] space-y-3 text-[15px] leading-7 text-muted-foreground">
                {visibleLines.map((line) => (
                  <motion.p
                    key={line}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex items-center gap-2"
                  >
                    <Loader2 className="size-4 animate-spin text-secondary-foreground" />
                    {line}
                  </motion.p>
                ))}
                {isComplete ? (
                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 font-medium text-secondary-foreground"
                  >
                    <CheckCircle2 className="size-4" aria-hidden="true" />
                    检测完成
                  </motion.p>
                ) : null}
              </div>
            </div>

            {isComplete ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="mt-6 space-y-5"
              >
                <div className="rounded-2xl bg-accent/70 p-4 text-[16px] leading-8">
                  {signalCheckCopy.result.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {signalCheckCopy.cards.map((card) => (
                    <div
                      key={card}
                      className="rounded-2xl border border-border/70 bg-white/70 p-3 text-sm leading-6 text-muted-foreground"
                    >
                      {card}
                    </div>
                  ))}
                </div>

                <div className="text-[15px] leading-7 text-muted-foreground">
                  {signalCheckCopy.playfulText.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>

                <RomanticLink href={loveRoute(slug, "map")}>
                  {signalCheckCopy.button}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </RomanticLink>
              </motion.div>
            ) : (
              <RomanticButton className="mt-6" disabled>
                还在读取一点点讯号
              </RomanticButton>
            )}
          </SoftCard>
        </div>
      </PageContainer>
    </SoftBackground>
  );
}
