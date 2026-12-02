"use client";

import Image, { type ImageLoaderProps } from "next/image";
import { getCloudinaryUrl } from "@/lib/cloudinary";

interface ResponsiveImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

function cloudinaryLoader({ src, width, quality }: ImageLoaderProps): string {
  if (src.startsWith("http://") || src.startsWith("https://") || src.startsWith("/")) {
    return src;
  }
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  if (!cloudName) return src;
  const q = quality ? `q_${quality}` : "q_auto";
  return `https://res.cloudinary.com/${cloudName}/image/upload/f_auto,${q},w_${width}/${src}`;
}

export function ResponsiveImage({
  src,
  alt,
  width = 1200,
  height = 800,
  fill = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  priority = false,
  className = "",
}: ResponsiveImageProps) {
  const isDirectSrc =
    src.startsWith("http://") || src.startsWith("https://") || src.startsWith("/");
  const resolvedSrc = isDirectSrc ? src : getCloudinaryUrl(src, { width });

  if (fill) {
    return (
      <Image
        loader={isDirectSrc ? undefined : cloudinaryLoader}
        src={resolvedSrc || src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        className={className}
      />
    );
  }

  return (
    <Image
      loader={isDirectSrc ? undefined : cloudinaryLoader}
      src={resolvedSrc || src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      loading={priority ? "eager" : "lazy"}
      className={className}
    />
  );
}
