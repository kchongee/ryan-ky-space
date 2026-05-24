import { ArrowRight, Sparkles } from "lucide-react";
import { openingCopy } from "@/features/confession/confession-content";
import { loveRoute } from "@/lib/routes";
import { JourneyKicker } from "@/components/ui/journey-kicker";
import { PageContainer } from "@/components/ui/page-container";
import { RomanticLink } from "@/components/ui/romantic-button";
import { SoftBackground } from "@/components/ui/soft-background";
import { SoftCard } from "@/components/ui/soft-card";

type OpeningSectionProps = {
  slug: string;
};

export function OpeningSection({ slug }: OpeningSectionProps) {
  return (
    <SoftBackground>
      <PageContainer>
        <div>
          <JourneyKicker>只给妳慢慢看的入口</JourneyKicker>
          <SoftCard>
            <div className="mb-6 flex items-center justify-between gap-4">
              <div className="flex size-12 items-center justify-center rounded-2xl bg-accent text-primary">
                <Sparkles className="size-6" aria-hidden="true" />
              </div>
              <div className="rounded-full bg-secondary/20 px-3 py-1 text-sm text-secondary-foreground">
                私人页面
              </div>
            </div>

            <h1 className="text-balance text-3xl font-semibold leading-[1.25]">
              {openingCopy.title}
            </h1>

            <div className="mt-6 space-y-4 text-[16px] leading-8 text-muted-foreground">
              {openingCopy.body.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-border/70 bg-muted/45 p-4 text-[15px] leading-7 text-muted-foreground">
              {openingCopy.transition.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>

            <RomanticLink href={loveRoute(slug, "signal")} className="mt-7">
              {openingCopy.button}
              <ArrowRight className="size-4" aria-hidden="true" />
            </RomanticLink>
          </SoftCard>
        </div>
      </PageContainer>
    </SoftBackground>
  );
}
