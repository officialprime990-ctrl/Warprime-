const isLocalAsset = (src) => typeof src === "string" && src.startsWith("/") && !src.startsWith("//");

export function responsiveImageUrl(src, width, quality = 65) {
  if (!isLocalAsset(src)) return src;
  return `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=${quality}`;
}

export function responsiveImageSrcSet(src, widths, quality = 65) {
  if (!isLocalAsset(src)) return undefined;
  return widths
    .map((width) => `${responsiveImageUrl(src, width, quality)} ${width}w`)
    .join(", ");
}
