import Image from "next/image";

export const insightHeroSizes = "(max-width: 767px) calc(100vw - 40px), (max-width: 1100px) calc(100vw - 64px), (max-width: 1392px) calc(100vw - 112px), 1280px";
const inlineSizes = "(max-width: 767px) calc(100vw - 40px), (max-width: 900px) calc(100vw - 64px), (max-width: 1100px) calc(100vw - 314px), 742px";
const wideSizes = "(min-width: 1280px) 838px, " + inlineSizes;

/** Optional CMS media: dimensions preserve its ratio; unspecified dimensions use 16:9. */
export default function InsightMedia({ image, variant = "inline", showCaption = true, priority = false, sizes }) {
  if (!image || typeof image.src !== "string" || !image.src.trim() || typeof image.alt !== "string") return null;
  const hasDimensions = Number.isFinite(image.width) && image.width > 0 && Number.isFinite(image.height) && image.height > 0;
  const wide = variant === "inline" && image.layout === "wide";
  const responsiveSizes = sizes || (variant === "hero" ? insightHeroSizes : wide ? wideSizes : inlineSizes);
  return <figure className={`insight-media insight-media-${variant}${wide ? " insight-media-wide" : ""}${variant === "hero" ? " home-container" : ""}`}>
    <div className="insight-media-frame" style={{ aspectRatio: hasDimensions ? `${image.width} / ${image.height}` : "16 / 9" }}>
      <Image src={image.src} alt={image.alt} fill sizes={responsiveSizes} priority={priority} />
    </div>
    {showCaption && image.caption && <figcaption>{image.caption}</figcaption>}
  </figure>;
}
