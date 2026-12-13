import { NO_POSTS_SLUG } from "./page"
import OpenGraphImage, { openGraphImageSize } from "@/components/OpenGraphImage"
import { getTranslation, hasLocale, locales } from "@/i18n/config"
import { getDirMetadata, getFileMetadata } from "@/lib/content/getMetadata"
import { ImageResponse } from "@vercel/og"

export const dynamic = "force-static"
export const alt = "TRIA Lab blog post"
export const size = openGraphImageSize
export const contentType = "image/png"

export function generateStaticParams() {
  const params = locales.flatMap((lang) =>
    getDirMetadata(lang, "blog").map(({ slug }) => ({ lang, slug })),
  )
  // A static export needs at least one image; see NO_POSTS_SLUG in page.tsx.
  return params.length > 0 ? params : locales.map((lang) => ({ lang, slug: NO_POSTS_SLUG }))
}

export default async function Image({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>
}) {
  const { lang, slug } = await params
  if (!hasLocale(lang)) return new Response(null, { status: 404 })
  const { t } = await getTranslation(lang)
  if (slug === NO_POSTS_SLUG)
    return new ImageResponse(
      <OpenGraphImage label={t("page.blog")} title="TRIA Lab" detail="" />,
      size,
    )
  const post = getFileMetadata(lang, `blog/${slug}`)

  return new ImageResponse(
    <OpenGraphImage label={t("page.blog")} title={post.title} detail={post.date} />,
    size,
  )
}
