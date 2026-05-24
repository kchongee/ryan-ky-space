import { LockKeyhole } from "lucide-react";
import { PageContainer } from "@/components/ui/page-container";
import { RomanticLink } from "@/components/ui/romantic-button";
import { SoftBackground } from "@/components/ui/soft-background";
import { SoftCard } from "@/components/ui/soft-card";
import { DEFAULT_PRIVATE_SLUG, loveRoute } from "@/lib/routes";

export default function NotFound() {
  return (
    <SoftBackground>
      <PageContainer>
        <SoftCard className="text-center">
          <div className="mx-auto mb-5 flex size-12 items-center justify-center rounded-full bg-secondary/25 text-secondary-foreground">
            <LockKeyhole className="size-6" aria-hidden="true" />
          </div>
          <h1 className="text-2xl font-semibold">这个小网站暂时打不开。</h1>
          <p className="mt-4 leading-8 text-muted-foreground">
            可能是链接不完整。
            <br />
            先回到入口，再慢慢看一次。
          </p>
          <RomanticLink href={loveRoute(DEFAULT_PRIVATE_SLUG)} className="mt-7">
            回到入口
          </RomanticLink>
        </SoftCard>
      </PageContainer>
    </SoftBackground>
  );
}
