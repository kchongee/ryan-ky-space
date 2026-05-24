"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import {
  memoryMapCopy,
  type MemoryStop,
} from "@/features/confession/confession-content";
import {
  getMemoryPointPhotos,
  type MemoryPointPhotoMap,
} from "@/features/confession/memory-point-photos";
import { loveRoute } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { JourneyKicker } from "@/components/ui/journey-kicker";
import { PageContainer } from "@/components/ui/page-container";
import { RomanticLink } from "@/components/ui/romantic-button";
import { SoftBackground } from "@/components/ui/soft-background";
import { SoftCard } from "@/components/ui/soft-card";

type MemoryMapSectionProps = {
  slug: string;
  stops: MemoryStop[];
};

export function MemoryMapSection({ slug, stops }: MemoryMapSectionProps) {
  const [openStopId, setOpenStopId] = useState(stops[0]?.id);
  const [photos, setPhotos] = useState<MemoryPointPhotoMap>({});

  useEffect(() => {
    setPhotos(getMemoryPointPhotos());
  }, []);

  return (
    <SoftBackground>
      <PageContainer className="justify-start py-4">
        <div>
          <JourneyKicker>小地图已打开</JourneyKicker>
          <SoftCard>
            <h1 className="text-balance text-3xl font-semibold leading-[1.25]">
              {memoryMapCopy.title}
            </h1>
            <div className="mt-5 space-y-2 text-[16px] leading-8 text-muted-foreground">
              {memoryMapCopy.intro.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </SoftCard>

          <div className="relative mt-6 space-y-4">
            <div className="absolute bottom-8 left-6 top-8 w-px border-l border-dashed border-secondary/45" />
            {stops.map((stop, index) => {
              const isOpen = openStopId === stop.id;
              const photo = photos[stop.id];

              return (
                <motion.article
                  key={stop.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24) }}
                  className="relative pl-14"
                >
                  <button
                    type="button"
                    onClick={() => setOpenStopId(isOpen ? "" : stop.id)}
                    className={cn(
                      "group w-full rounded-3xl border bg-white/85 p-4 text-left shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isOpen
                        ? "border-primary/35"
                        : "border-border/80 hover:border-secondary/55",
                    )}
                  >
                    <span className="absolute left-[13px] top-5 flex size-7 items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow-sm">
                      <MapPin className="size-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs text-muted-foreground">
                      记忆点 {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="mt-1 text-lg font-semibold leading-7">
                      {stop.title}
                    </h2>
                    {isOpen ? (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-3"
                      >
                        {photo ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={photo}
                            alt=""
                            className="mb-3 aspect-[4/3] w-full rounded-2xl object-cover"
                          />
                        ) : null}
                        <p className="text-[15px] leading-7 text-muted-foreground">
                          {stop.body}
                        </p>
                      </motion.div>
                    ) : null}
                  </button>
                </motion.article>
              );
            })}
          </div>

          <RomanticLink href={loveRoute(slug, "evidence")} className="mt-7">
            {memoryMapCopy.button}
            <ArrowRight className="size-4" aria-hidden="true" />
          </RomanticLink>
        </div>
      </PageContainer>
    </SoftBackground>
  );
}
