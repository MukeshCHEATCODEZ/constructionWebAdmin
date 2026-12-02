const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "";

export function isCloudinaryConfigured(): boolean {
  return Boolean(CLOUD_NAME);
}

/**
 * Builds an optimized Cloudinary URL with f_auto, q_auto, and responsive width.
 * If a full https:// URL is passed (e.g. seed fallback image), returns it directly.
 */
export function getCloudinaryUrl(
  publicIdOrUrl: string,
  options: { width?: number; height?: number; crop?: string; blur?: boolean } = {}
): string {
  if (!publicIdOrUrl) return "";
  if (
    publicIdOrUrl.startsWith("http://") ||
    publicIdOrUrl.startsWith("https://") ||
    publicIdOrUrl.startsWith("/")
  ) {
    return publicIdOrUrl;
  }
  if (!CLOUD_NAME) {
    return publicIdOrUrl;
  }

  const transforms = ["f_auto", "q_auto"];
  if (options.width) transforms.push(`w_${options.width}`);
  if (options.height) transforms.push(`h_${options.height}`);
  if (options.crop) transforms.push(`c_${options.crop}`);
  if (options.blur) transforms.push("e_blur:1000,q_1");

  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${transforms.join(",")}/${publicIdOrUrl}`;
}

export function getCloudinaryBlurUrl(publicIdOrUrl: string): string | undefined {
  if (!publicIdOrUrl || publicIdOrUrl.startsWith("http")) {
    return undefined;
  }
  if (!CLOUD_NAME) return undefined;
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/f_auto,q_1,w_32,e_blur:1000/${publicIdOrUrl}`;
}
