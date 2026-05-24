"use client";

import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  CalendarHeart,
  Heart,
  History,
  MapPin,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  confessionCopy,
  evidenceCards,
  herDetails,
  memoryStops,
  progressCopy,
  replayFinalCopy,
  replayIntroCopy,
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

type ConfessionReplayPageProps = {
  slug: string;
};

export function ConfessionReplayPage({ slug }: ConfessionReplayPageProps) {
  const [started, setStarted] = useState(false);
  const [photos, setPhotos] = useState<MemoryPointPhotoMap>({});

  useEffect(() => {
    setPhotos(getMemoryPointPhotos());
  }, []);

  if (!started) {
    return (
      <SoftBackground>
        <PageContainer>
          <div>
            <JourneyKicker>{replayIntroCopy.kicker}</JourneyKicker>
            <SoftCard>
              <div className="mb-6 flex size-14 items-center justify-center rounded-3xl bg-accent text-primary">
                <History className="size-7" aria-hidden="true" />
              </div>
              <h1 className="text-balance text-3xl font-semibold leading-[1.25]">
                {replayIntroCopy.title}
              </h1>
              <div className="mt-6 space-y-3 text-[16px] leading-8 text-muted-foreground">
                {replayIntroCopy.body.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setStarted(true)}
                className="mt-8 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-3 text-[15px] font-medium text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {replayIntroCopy.button}
                <ArrowDown className="size-4" aria-hidden="true" />
              </button>
            </SoftCard>
          </div>
        </PageContainer>
      </SoftBackground>
    );
  }

  return (
    <SoftBackground>
      <PageContainer className="justify-start py-4">
        <div className="space-y-5">
          <JourneyKicker>{replayIntroCopy.label}</JourneyKicker>

          <SoftCard>
            <div className="mb-5 flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-accent text-primary">
                <Sparkles className="size-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">从好像，到我们</p>
                <h1 className="text-3xl font-semibold">回看开始</h1>
              </div>
            </div>
            <p className="text-[16px] leading-8 text-muted-foreground">
              那时候这里还是一个小小的告白网站。现在再看，它已经变成我们开始的纪念。
            </p>
          </SoftCard>

          <SoftCard>
            <div className="mb-5 flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-2xl bg-secondary/25 text-secondary-foreground">
                <ShieldCheck className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">心动讯号检测</p>
                <h2 className="text-2xl font-semibold">检测结果保留中</h2>
              </div>
            </div>
            <div className="grid gap-3">
              {[
                "聊天频率：异常偏高",
                "见面期待值：持续上升",
                "想分享生活指数：明显增加",
                "心动嫌疑：高度可疑",
              ].map((item) => (
                <p
                  key={item}
                  className="rounded-2xl border border-border/70 bg-white/65 p-3 text-sm leading-6 text-muted-foreground"
                >
                  {item}
                </p>
              ))}
            </div>
          </SoftCard>

          <section className="space-y-4">
            <div className="px-1">
              <p className="text-sm text-muted-foreground">记忆地图</p>
              <h2 className="mt-1 text-2xl font-semibold">那些小片段还在。</h2>
            </div>
            {memoryStops.map((stop, index) => (
              <article
                key={stop.id}
                className="rounded-3xl border border-border/80 bg-white/85 p-5 shadow-sm"
              >
                {photos[stop.id] ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={photos[stop.id]}
                    alt=""
                    className="mb-4 aspect-[4/3] w-full rounded-3xl object-cover"
                  />
                ) : null}
                <div className="mb-3 flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="size-4 text-secondary-foreground" aria-hidden="true" />
                  记忆点 {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="text-lg font-semibold">{stop.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-muted-foreground">
                  {stop.body}
                </p>
              </article>
            ))}
          </section>

          <SoftCard>
            <div className="mb-5 flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-2xl bg-accent text-primary">
                <Heart className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">暧昧证据</p>
                <h2 className="text-2xl font-semibold">那时候提交过的证据</h2>
              </div>
            </div>
            <div className="space-y-4">
              {evidenceCards.map((card) => (
                <article
                  key={card.id}
                  className="rounded-2xl border border-border/80 bg-white/70 p-4"
                >
                  <p className="text-sm text-primary">证据 {card.number}</p>
                  <h3 className="mt-1 font-semibold">{card.frontTitle}</h3>
                  <p className="mt-3 text-[15px] leading-7 text-muted-foreground">
                    {card.backBody}
                  </p>
                </article>
              ))}
            </div>
          </SoftCard>

          <SoftCard>
            <div className="mb-5 flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-2xl bg-secondary/25 text-secondary-foreground">
                <CalendarHeart className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">关于妳</p>
                <h2 className="text-2xl font-semibold">我偷偷记得的事</h2>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {herDetails.map((detail) => (
                <span
                  key={detail.id}
                  className={cn(
                    "rounded-full border px-3 py-2 text-sm",
                    detail.color === "blue"
                      ? "border-secondary/45 bg-secondary/20 text-secondary-foreground"
                      : "border-primary/35 bg-accent text-accent-foreground",
                  )}
                >
                  {detail.label}
                </span>
              ))}
            </div>
          </SoftCard>

          <SoftCard>
            <p className="text-sm text-muted-foreground">最终心动确认</p>
            <h2 className="mt-1 text-2xl font-semibold">{progressCopy.result.join(" ")}</h2>
            <div className="mt-5 h-3 overflow-hidden rounded-full bg-muted">
              <div className="h-full w-full rounded-full bg-primary" />
            </div>
            <div className="mt-5 space-y-2 text-[16px] leading-8 text-muted-foreground">
              {progressCopy.followUp.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </SoftCard>

          <SoftCard>
            <p className="mb-4 inline-flex rounded-full bg-accent px-3 py-1 text-sm text-primary">
              {replayIntroCopy.label}
            </p>
            <h2 className="text-balance text-3xl font-semibold leading-[1.25]">
              {replayFinalCopy.title}
            </h2>
            <div className="mt-6 space-y-4 text-[16px] leading-8 text-muted-foreground">
              {confessionCopy.body.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <div className="mt-7 rounded-2xl bg-muted/55 p-4 text-[16px] leading-8 text-muted-foreground">
              {replayFinalCopy.body.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <div className="mt-7 grid gap-3">
              <RomanticLink href="/space">
                {replayFinalCopy.primaryButton}
                <ArrowRight className="size-4" aria-hidden="true" />
              </RomanticLink>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl border border-secondary/45 bg-secondary/25 px-5 py-3 text-[15px] font-medium text-secondary-foreground transition hover:bg-secondary/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
                {replayFinalCopy.secondaryButton}
              </button>
              <RomanticLink href={loveRoute(slug)} variant="ghost">
                回到私密入口
              </RomanticLink>
            </div>
          </SoftCard>
        </div>
      </PageContainer>
    </SoftBackground>
  );
}
