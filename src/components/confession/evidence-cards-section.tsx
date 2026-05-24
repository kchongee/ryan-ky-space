"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, RotateCw, ShieldCheck } from "lucide-react";
import {
  evidenceCopy,
  type EvidenceCard,
} from "@/features/confession/confession-content";
import { loveRoute } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { JourneyKicker } from "@/components/ui/journey-kicker";
import { PageContainer } from "@/components/ui/page-container";
import { RomanticLink } from "@/components/ui/romantic-button";
import { SoftBackground } from "@/components/ui/soft-background";
import { SoftCard } from "@/components/ui/soft-card";

type EvidenceCardsSectionProps = {
  slug: string;
  cards: EvidenceCard[];
};

export function EvidenceCardsSection({ slug, cards }: EvidenceCardsSectionProps) {
  const [flippedIds, setFlippedIds] = useState<string[]>([]);

  const viewedCount = flippedIds.length;
  const viewedLabel = useMemo(
    () => `${viewedCount} / ${cards.length} 已查看`,
    [cards.length, viewedCount],
  );

  function toggleCard(cardId: string) {
    setFlippedIds((current) =>
      current.includes(cardId)
        ? current.filter((id) => id !== cardId)
        : [...current, cardId],
    );
  }

  return (
    <SoftBackground>
      <PageContainer className="justify-start py-4">
        <div>
          <JourneyKicker>证据只对妳公开</JourneyKicker>
          <SoftCard>
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h1 className="text-3xl font-semibold">{evidenceCopy.title}</h1>
                <p className="mt-3 text-[16px] leading-7 text-muted-foreground">
                  {evidenceCopy.subtitle}
                </p>
              </div>
              <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-accent text-primary">
                <ShieldCheck className="size-5" aria-hidden="true" />
              </div>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${(viewedCount / cards.length) * 100}%` }}
              />
            </div>
            <p className="mt-3 text-sm text-muted-foreground">{viewedLabel}</p>
          </SoftCard>

          <div className="mt-5 grid gap-4">
            {cards.map((card) => {
              const isFlipped = flippedIds.includes(card.id);

              return (
                <motion.button
                  type="button"
                  key={card.id}
                  onClick={() => toggleCard(card.id)}
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.35 }}
                  className={cn(
                    "min-h-[238px] rounded-3xl border p-5 text-left shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isFlipped
                      ? "border-primary/35 bg-accent/70"
                      : "border-border/80 bg-white/85 hover:border-secondary/60",
                  )}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="rounded-full bg-white/70 px-3 py-1 text-sm text-muted-foreground">
                      证据 {card.number}
                    </span>
                    <span className="flex items-center gap-1 text-sm text-muted-foreground">
                      <RotateCw className="size-4" aria-hidden="true" />
                      点一下
                    </span>
                  </div>

                  {isFlipped ? (
                    <motion.p
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-8 text-[16px] leading-8 text-foreground"
                    >
                      {card.backBody}
                    </motion.p>
                  ) : (
                    <motion.h2
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-12 text-2xl font-semibold leading-[1.35]"
                    >
                      {card.frontTitle}
                    </motion.h2>
                  )}
                </motion.button>
              );
            })}
          </div>

          <RomanticLink href={loveRoute(slug, "details")} className="mt-7">
            {evidenceCopy.button}
            <ArrowRight className="size-4" aria-hidden="true" />
          </RomanticLink>
        </div>
      </PageContainer>
    </SoftBackground>
  );
}
