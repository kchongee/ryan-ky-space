"use client";

export type CompressedImage = {
  dataUrl: string;
  blob: Blob;
  sizeBytes: number;
  width: number;
  height: number;
  type: string;
};

function dataUrlToBlob(dataUrl: string): Blob {
  const [meta, base64 = ""] = dataUrl.split(",");
  const mimeMatch = meta.match(/data:([^;]+);base64/);
  const mime = mimeMatch?.[1] ?? "image/jpeg";
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mime });
}

type CompressImageOptions = {
  maxDimension?: number;
  quality?: number;
  targetBytes?: number;
};

const DEFAULT_MAX_DIMENSION = 1200;
const DEFAULT_QUALITY = 0.78;
const DEFAULT_TARGET_BYTES = 650 * 1024;

function loadImage(file: File) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("图片读取失败。"));
    };
    image.src = url;
  });
}

function canvasToDataUrl(canvas: HTMLCanvasElement, quality: number) {
  const webp = canvas.toDataURL("image/webp", quality);

  if (webp.startsWith("data:image/webp")) {
    return {
      dataUrl: webp,
      type: "image/webp",
    };
  }

  return {
    dataUrl: canvas.toDataURL("image/jpeg", quality),
    type: "image/jpeg",
  };
}

function dataUrlSizeBytes(dataUrl: string) {
  const base64 = dataUrl.split(",")[1] ?? "";
  return Math.ceil((base64.length * 3) / 4);
}

function getScaledSize(width: number, height: number, maxDimension: number) {
  const longest = Math.max(width, height);

  if (longest <= maxDimension) {
    return { width, height };
  }

  const scale = maxDimension / longest;
  return {
    width: Math.round(width * scale),
    height: Math.round(height * scale),
  };
}

export async function compressImageFile(
  file: File,
  options: CompressImageOptions = {},
): Promise<CompressedImage> {
  if (!file.type.startsWith("image/")) {
    throw new Error("请选择图片文件。");
  }

  const image = await loadImage(file);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("这个浏览器暂时不能压缩图片。");
  }

  const targetBytes = options.targetBytes ?? DEFAULT_TARGET_BYTES;
  let maxDimension = options.maxDimension ?? DEFAULT_MAX_DIMENSION;
  let quality = options.quality ?? DEFAULT_QUALITY;
  let best: CompressedImage | null = null;

  for (let attempt = 0; attempt < 6; attempt += 1) {
    const size = getScaledSize(image.naturalWidth, image.naturalHeight, maxDimension);
    canvas.width = size.width;
    canvas.height = size.height;
    context.clearRect(0, 0, size.width, size.height);
    context.drawImage(image, 0, 0, size.width, size.height);

    const encoded = canvasToDataUrl(canvas, quality);
    const sizeBytes = dataUrlSizeBytes(encoded.dataUrl);
    best = {
      dataUrl: encoded.dataUrl,
      blob: dataUrlToBlob(encoded.dataUrl),
      sizeBytes,
      width: size.width,
      height: size.height,
      type: encoded.type,
    };

    if (sizeBytes <= targetBytes) {
      return best;
    }

    quality = Math.max(0.52, quality - 0.08);

    if (attempt >= 2) {
      maxDimension = Math.max(760, Math.round(maxDimension * 0.82));
    }
  }

  if (!best) {
    throw new Error("图片压缩失败，请换一张试试。");
  }

  return best;
}

export function formatBytes(bytes: number) {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${Math.round(bytes / 1024)} KB`;
  }

  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
