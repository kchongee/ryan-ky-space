"use client";

import { FormEvent, useState } from "react";
import { LockKeyhole } from "lucide-react";
import { PageContainer } from "@/components/ui/page-container";
import { SoftBackground } from "@/components/ui/soft-background";
import { SpaceCard } from "@/components/space/space-card";

type AdminLoginProps = {
  missingEnv?: boolean;
};

export function AdminLogin({ missingEnv = false }: AdminLoginProps) {
  const [passcode, setPasscode] = useState("");
  const [message, setMessage] = useState(
    missingEnv ? "生产环境还没有设置 ADMIN_PASSCODE / ADMIN_SESSION_SECRET。" : "",
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ passcode }),
    });

    if (response.ok) {
      window.location.href = "/admin";
      return;
    }

    const payload = (await response.json().catch(() => null)) as {
      error?: string;
    } | null;
    setMessage(payload?.error ?? "暂时进不去后台。");
    setIsSubmitting(false);
  }

  return (
    <SoftBackground>
      <PageContainer>
        <SpaceCard>
          <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-accent text-primary">
            <LockKeyhole className="size-6" aria-hidden="true" />
          </div>
          <h1 className="text-3xl font-semibold">后台设置</h1>
          <p className="mt-4 text-[15px] leading-7 text-muted-foreground">
            这里是只给你调整告白状态和管理照片的地方。小空间本身还是给两个人一起用。
          </p>
          <form onSubmit={submit} className="mt-6 grid gap-3">
            <input
              type="password"
              value={passcode}
              onChange={(event) => setPasscode(event.target.value)}
              placeholder="输入后台暗号"
              className="min-h-11 rounded-2xl border border-border bg-white/80 px-4 outline-none focus:ring-2 focus:ring-ring"
            />
            {message ? <p className="text-sm leading-6 text-primary">{message}</p> : null}
            <button
              disabled={isSubmitting}
              className="min-h-11 rounded-2xl bg-primary px-5 text-sm font-medium text-primary-foreground disabled:opacity-60"
            >
              {isSubmitting ? "正在进入..." : "进入后台"}
            </button>
          </form>
          <p className="mt-5 text-xs leading-6 text-muted-foreground">
            本地默认暗号是 `from-maybe-admin`。正式上线时请在 Vercel 设置更安全的
            `ADMIN_PASSCODE`。
          </p>
        </SpaceCard>
      </PageContainer>
    </SoftBackground>
  );
}
