"use client";

import { ChangeEvent, useEffect, useState } from "react";
import Link from "next/link";
import {
  Camera,
  Check,
  Clipboard,
  Download,
  HeartHandshake,
  RotateCcw,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import QRCode from "qrcode";
import { memoryStops } from "@/features/confession/confession-content";
import {
  resetConfessionState,
  setAcceptedState,
  setPausedState,
} from "@/features/confession/confession-state";
import {
  getMemoryPointPhotos,
  removeMemoryPointPhoto,
  setMemoryPointPhoto,
  type MemoryPointPhotoMap,
} from "@/features/confession/memory-point-photos";
import { compressImageFile, formatBytes } from "@/lib/image-compression";
import { DEFAULT_PRIVATE_SLUG, loveRoute } from "@/lib/routes";
import { useSpaceState } from "@/features/space/space-state";
import { SpaceCard } from "@/components/space/space-card";
import { SoftBackground } from "@/components/ui/soft-background";

export function SettingsPage() {
  const { actions } = useSpaceState();
  const [memoryPointPhotos, setMemoryPointPhotos] = useState<MemoryPointPhotoMap>({});
  const [photoStatus, setPhotoStatus] = useState<Record<string, string>>({});
  const [activeTab, setActiveTab] = useState<"confession" | "space">("confession");
  const [privateLink, setPrivateLink] = useState("");
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState("");
  const [linkCopied, setLinkCopied] = useState(false);

  useEffect(() => {
    setMemoryPointPhotos(getMemoryPointPhotos());

    const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
    const baseUrl = configuredSiteUrl || window.location.origin;
    const link = `${baseUrl}${loveRoute(DEFAULT_PRIVATE_SLUG)}`;
    setPrivateLink(link);

    QRCode.toDataURL(link, {
      margin: 2,
      scale: 8,
      color: {
        dark: "#3b3330",
        light: "#fffaf7",
      },
      errorCorrectionLevel: "M",
    }).then(setQrCodeDataUrl);
  }, []);

  async function handleMemoryPointPhoto(stopId: string, event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    setPhotoStatus((current) => ({
      ...current,
      [stopId]: "正在压缩照片...",
    }));

    try {
      const compressed = await compressImageFile(file, {
        maxDimension: 1200,
        quality: 0.78,
        targetBytes: 650 * 1024,
      });
      const next = setMemoryPointPhoto(stopId, compressed.dataUrl);
      setMemoryPointPhotos(next);
      setPhotoStatus((current) => ({
        ...current,
        [stopId]: `已压缩成 ${formatBytes(compressed.sizeBytes)}，尺寸 ${compressed.width}×${compressed.height}`,
      }));
    } catch (error) {
      setPhotoStatus((current) => ({
        ...current,
        [stopId]: error instanceof Error ? error.message : "图片压缩失败，请换一张试试。",
      }));
    } finally {
      event.target.value = "";
    }
  }

  async function copyPrivateLink() {
    if (!privateLink) {
      return;
    }

    await navigator.clipboard.writeText(privateLink);
    setLinkCopied(true);
    window.setTimeout(() => setLinkCopied(false), 1600);
  }

  function downloadQrCode() {
    if (!qrCodeDataUrl) {
      return;
    }

    const link = document.createElement("a");
    link.href = qrCodeDataUrl;
    link.download = "from-maybe-to-us-qr.png";
    link.click();
  }

  return (
    <SoftBackground>
      <div className="mx-auto min-h-svh w-full max-w-6xl px-4 py-5 md:px-6">
        <header className="mb-5 rounded-3xl border border-border/80 bg-white/75 p-5 shadow-sm backdrop-blur">
          <p className="text-sm text-primary">只给你看的后台</p>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-3xl font-semibold leading-tight">后台设置</h1>
              <p className="mt-3 text-[15px] leading-7 text-muted-foreground">
                小空间给两个人一起用；这里负责告白状态、照片和本地测试资料。
              </p>
            </div>
            <Link
              href="/space"
              className="inline-flex min-h-11 items-center rounded-2xl border border-border bg-white/70 px-4 text-sm font-medium"
            >
              回到小空间
            </Link>
          </div>
        </header>

        <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setActiveTab("confession")}
            className={`min-h-10 shrink-0 rounded-full px-4 text-sm transition ${
              activeTab === "confession"
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-white/70 text-muted-foreground"
            }`}
          >
            告白设置
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("space")}
            className={`min-h-10 shrink-0 rounded-full px-4 text-sm transition ${
              activeTab === "space"
                ? "bg-primary text-primary-foreground"
                : "border border-border bg-white/70 text-muted-foreground"
            }`}
          >
            小空间设置
          </button>
        </div>

        {activeTab === "confession" ? (
          <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="grid gap-4">
              <SpaceCard>
                <div className="mb-4 flex size-11 items-center justify-center rounded-2xl bg-accent text-primary">
                  <ShieldCheck className="size-5" aria-hidden="true" />
                </div>
                <h2 className="text-xl font-semibold">私密入口</h2>
                <p className="mt-3 break-all text-[15px] leading-7 text-muted-foreground">
                  {privateLink || loveRoute(DEFAULT_PRIVATE_SLUG)}
                </p>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  目前使用 private slug + noindex。正式上线前再接 Supabase RLS 和 owner 权限。
                </p>
                {qrCodeDataUrl ? (
                  <div className="mt-5 rounded-3xl border border-border/80 bg-white/75 p-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={qrCodeDataUrl}
                      alt="私密入口 QR Code"
                      className="mx-auto size-56 rounded-2xl"
                    />
                  </div>
                ) : (
                  <div className="mt-5 rounded-3xl border border-border/80 bg-white/65 p-6 text-center text-sm text-muted-foreground">
                    正在生成 QR code...
                  </div>
                )}
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={copyPrivateLink}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl border border-secondary/45 bg-secondary/20 px-4 text-sm font-medium text-secondary-foreground"
                  >
                    {linkCopied ? (
                      <Check className="size-4" aria-hidden="true" />
                    ) : (
                      <Clipboard className="size-4" aria-hidden="true" />
                    )}
                    {linkCopied ? "已复制" : "复制链接"}
                  </button>
                  <button
                    type="button"
                    onClick={downloadQrCode}
                    disabled={!qrCodeDataUrl}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl bg-primary px-4 text-sm font-medium text-primary-foreground disabled:opacity-50"
                  >
                    <Download className="size-4" aria-hidden="true" />
                    下载 QR Code
                  </button>
                </div>
                <p className="mt-4 text-xs leading-6 text-muted-foreground">
                  上线后设置 `NEXT_PUBLIC_SITE_URL`，这里会自动变成正式域名的 QR code。
                </p>
              </SpaceCard>

              <SpaceCard>
                <div className="mb-4 flex size-11 items-center justify-center rounded-2xl bg-accent text-primary">
                  <HeartHandshake className="size-5" aria-hidden="true" />
                </div>
                <h2 className="text-xl font-semibold">她当面答应了</h2>
                <p className="mt-3 text-[15px] leading-7 text-muted-foreground">
                  如果她没有在网站上点 `我愿意`，而是当面跟你说愿意，可以在这里手动把状态升级成
                  active。下次打开私密链接，就会进入欢迎回来页面。
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setAcceptedState(DEFAULT_PRIVATE_SLUG);
                    window.location.href = loveRoute(DEFAULT_PRIVATE_SLUG);
                  }}
                  className="mt-5 min-h-11 w-full rounded-2xl bg-primary px-4 text-sm font-medium text-primary-foreground"
                >
                  把这里升级成我们的小空间
                </button>
              </SpaceCard>

              <SpaceCard>
                <div className="mb-4 flex size-11 items-center justify-center rounded-2xl bg-secondary/25 text-secondary-foreground">
                  <RotateCcw className="size-5" aria-hidden="true" />
                </div>
                <h2 className="text-xl font-semibold">告白流程测试</h2>
                <p className="mt-3 text-[15px] leading-7 text-muted-foreground">
                  这些按钮只影响这个浏览器的 localStorage，方便你重复测试告白状态。
                </p>
                <div className="mt-5 grid gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      resetConfessionState(DEFAULT_PRIVATE_SLUG);
                      window.location.href = loveRoute(DEFAULT_PRIVATE_SLUG);
                    }}
                    className="min-h-11 rounded-2xl border border-border bg-white/70 px-4 text-sm font-medium"
                  >
                    重置成第一次打开
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPausedState(DEFAULT_PRIVATE_SLUG);
                      window.location.href = loveRoute(DEFAULT_PRIVATE_SLUG);
                    }}
                    className="min-h-11 rounded-2xl border border-border bg-white/70 px-4 text-sm font-medium"
                  >
                    测试暂停页面
                  </button>
                </div>
              </SpaceCard>
            </div>

            <SpaceCard>
              <div className="mb-4 flex size-11 items-center justify-center rounded-2xl bg-secondary/25 text-secondary-foreground">
                <Camera className="size-5" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-semibold">告白记忆点照片</h2>
              <p className="mt-3 text-[15px] leading-7 text-muted-foreground">
                这里上传的照片会显示在告白 journey 的记忆地图和 replay 里。建议只放 2-4
                张最有代表性的照片。
              </p>
              <div className="mt-5 grid gap-3">
                {memoryStops.map((stop) => {
                  const photo = memoryPointPhotos[stop.id];

                  return (
                    <div
                      key={stop.id}
                      className="rounded-3xl border border-border/80 bg-white/70 p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm text-muted-foreground">记忆点照片</p>
                          <h3 className="mt-1 font-semibold">{stop.title}</h3>
                        </div>
                        {photo ? (
                          <button
                            type="button"
                            onClick={() => {
                              const next = removeMemoryPointPhoto(stop.id);
                              setMemoryPointPhotos(next);
                              setPhotoStatus((current) => ({
                                ...current,
                                [stop.id]: "照片已移除。",
                              }));
                            }}
                            aria-label="移除照片"
                            className="flex size-10 shrink-0 items-center justify-center rounded-2xl border border-border bg-white text-muted-foreground"
                          >
                            <Trash2 className="size-4" aria-hidden="true" />
                          </button>
                        ) : null}
                      </div>
                      {photo ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={photo}
                          alt=""
                          className="mt-4 aspect-[4/3] w-full rounded-3xl object-cover"
                        />
                      ) : null}
                      <label className="mt-4 inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-2xl border border-secondary/45 bg-secondary/20 px-4 text-sm font-medium text-secondary-foreground">
                        {photo ? "换一张照片" : "上传照片"}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(event) => handleMemoryPointPhoto(stop.id, event)}
                          className="sr-only"
                        />
                      </label>
                      {photoStatus[stop.id] ? (
                        <p className="mt-3 text-sm leading-6 text-muted-foreground">
                          {photoStatus[stop.id]}
                        </p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </SpaceCard>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            <SpaceCard>
              <div className="mb-4 flex size-11 items-center justify-center rounded-2xl bg-secondary/25 text-secondary-foreground">
                <RotateCcw className="size-5" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-semibold">小空间资料</h2>
              <p className="mt-3 text-[15px] leading-7 text-muted-foreground">
                这里管理 shared app 的本地资料。正式上线后，这里应该只给 owner 或双方都同意的设置。
              </p>
              <button
                type="button"
                onClick={() => actions.resetSpace()}
                className="mt-5 min-h-11 w-full rounded-2xl bg-primary px-4 text-sm font-medium text-primary-foreground"
              >
                重置小空间资料
              </button>
            </SpaceCard>

            <SpaceCard>
              <h2 className="text-xl font-semibold">权限说明</h2>
              <p className="mt-3 text-[15px] leading-7 text-muted-foreground">
                `/space` 是两个人都可以访问和新增内容的地方；`/admin` 是你管理告白状态、照片和测试资料的地方。
                等接 Supabase 后，会用 owner role 保护这里。
              </p>
            </SpaceCard>
          </div>
        )}
      </div>
    </SoftBackground>
  );
}
