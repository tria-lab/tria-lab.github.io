"use client"

import { getYouTubeEmbedUrl, isYouTubeUrl } from "./youtube"
import { cn } from "@/lib/utils"
import Image from "next/image"
import { useState } from "react"
import { useTranslation } from "react-i18next"
import Zoom from "react-medium-image-zoom"

const getImageMetadata = (alt: string) => {
  const metadataPattern = /(?:^|\s)(?:width|w)=(\d+)(?=\s|$)/i
  const width = alt.match(metadataPattern)?.[1]

  return {
    alt: alt.replace(metadataPattern, "").trim(),
    width: width ? Number.parseInt(width, 10) : undefined,
  }
}

const getImageSrc = (src: string) => {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ""

  return src.startsWith("/") ? `${basePath}${src}` : src
}

export function YouTubeEmbed({ alt, src }: { alt?: string; src: string }) {
  const { t } = useTranslation()
  const embedUrl = getYouTubeEmbedUrl(src)

  return (
    <span className="relative block h-0 pt-6 pb-[56.25%]">
      <iframe
        src={embedUrl}
        title={alt || t("common.youtubeVideo")}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute top-0 left-0 size-full border-0"
      />
    </span>
  )
}

export default function ImageNode({ alt, src }: { alt: string; src: string }) {
  const { t } = useTranslation()
  const [isLoaded, setIsLoaded] = useState(false)
  const image = getImageMetadata(alt)
  const resolvedSrc = getImageSrc(src || "/default-image.jpg")

  if (isYouTubeUrl(src)) {
    return <YouTubeEmbed alt={alt} src={src} />
  }

  return (
    <span
      data-testid="image-wrapper"
      className={cn(
        "relative mx-auto my-4 mt-4 mb-8 flex w-full max-w-full overflow-hidden rounded-md shadow-md *:data-rmiz:w-full",
        isLoaded ? "min-h-auto" : "min-h-75",
      )}
      style={image.width && image.width > 0 ? { maxWidth: `${image.width}px` } : undefined}
    >
      <Zoom
        wrapElement="span"
        a11yNameButtonZoom={t("common.zoomImage")}
        a11yNameButtonUnzoom={t("common.unzoomImage")}
        classDialog={cn(
          // Frosted white glass behind the zoomed image instead of the library's solid white.
          // Fade the blur in and out along with the tint.
          "*:data-rmiz-modal-overlay:transition-[background-color,backdrop-filter] *:data-rmiz-modal-overlay:duration-300",
          "*:data-[rmiz-modal-overlay=visible]:bg-white/60",
          "*:data-[rmiz-modal-overlay=visible]:backdrop-blur-xl *:data-[rmiz-modal-overlay=visible]:backdrop-saturate-150",
        )}
      >
        <Image
          className={cn(
            "h-auto w-full object-cover",
            // Same hover zoom as the /team profile photos.
            "transition-transform duration-300 ease-out hover:scale-[1.03]",
            // While zoomed, react-medium-image-zoom hides this image with an inline
            // `visibility: hidden` but keeps re-measuring it, and the overlay has taken its
            // hover. Keep it grown until the zoom closes, or the zoomed copy jumps.
            "[@media(hover:hover)]:in-[[data-rmiz-content][style*=hidden]]:scale-[1.03]",
            // Grow on keyboard focus of the zoom button too, so a zoom opened from the
            // keyboard starts from the same size it is held at.
            "[@media(hover:hover)]:in-[[data-rmiz]:has([data-rmiz-btn-zoom]:focus-visible)]:scale-[1.03]",
          )}
          src={resolvedSrc}
          alt={image.alt || t("common.image")}
          unoptimized
          onLoad={() => setIsLoaded(true)}
          sizes="(max-width: 800px) 100vw, 800px"
          width={1}
          height={1}
        />
      </Zoom>
    </span>
  )
}
