"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Heart, Tags } from "lucide-react";
import {
  herDetailsCopy,
  type HerDetail,
} from "@/features/confession/confession-content";
import { loveRoute } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { JourneyKicker } from "@/components/ui/journey-kicker";
import { PageContainer } from "@/components/ui/page-container";
import { RomanticLink } from "@/components/ui/romantic-button";
import { SoftBackground } from "@/components/ui/soft-background";
import { SoftCard } from "@/components/ui/soft-card";

type HerDetailsSectionProps = {
  slug: string;
  details: HerDetail[];
};

export function HerDetailsSection({ slug, details }: HerDetailsSectionProps) {
  const [selectedId, setSelectedId] = useState(details[0]?.id ?? "");
  const selected = details.find((detail) => detail.id === selectedId) ?? details[0];

  return (
    <SoftBackground>
      <PageContainer>
        <div>
          <JourneyKicker>关于妳的资料夹</JourneyKicker>
          <SoftCard>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-balance text-3xl font-semibold leading-[1.25]">
                  {herDetailsCopy.title}
                </h1>
                <p className="mt-4 text-[16px] leading-8 text-muted-foreground">
                  点一下标签，看看我到底偷偷记得了什么。
                </p>
              </div>
              <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-secondary/25 text-secondary-foreground">
                <Tags className="size-5" aria-hidden="true" />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {details.map((detail) => {
                const isSelected = selectedId === detail.id;
                const colorClass =
                  detail.color === "blue"
                    ? "border-secondary/45 bg-secondary/20 text-secondary-foreground"
                    : "border-primary/35 bg-accent text-accent-foreground";

                return (
                  <button
                    type="button"
                    key={detail.id}
                    onClick={() => setSelectedId(detail.id)}
                    className={cn(
                      "min-h-0 rounded-full border px-3 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      colorClass,
                      isSelected ? "shadow-sm ring-1 ring-ring/30" : "opacity-75",
                    )}
                  >
                    {detail.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 min-h-[176px] rounded-3xl border border-border/80 bg-white/70 p-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22 }}
                >
                  <div className="mb-4 flex items-center gap-2 text-primary">
                    <Heart className="size-4" aria-hidden="true" />
                    <h2 className="font-semibold">{selected.label}</h2>
                  </div>
                  <p className="text-[16px] leading-8 text-muted-foreground">
                    {selected.body}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <RomanticLink href={loveRoute(slug, "progress")} className="mt-7">
              {herDetailsCopy.button}
              <ArrowRight className="size-4" aria-hidden="true" />
            </RomanticLink>
          </SoftCard>
        </div>
      </PageContainer>
    </SoftBackground>
  );
}
