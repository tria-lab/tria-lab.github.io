import ImageNode from "@/components/Markdown/Image"
import { getTranslation, hasLocale } from "@/i18n/config"
import { localizedMetadata } from "@/i18n/metadata"
import { getGallery } from "@/lib/content/getGallery"
import { formatPublicationDate, publicationIsoDate } from "@/lib/publicationDate"
import type { Metadata } from "next"

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/gallery">): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  const { t } = await getTranslation(lang)
  return localizedMetadata({ lang, title: t("page.gallery"), path: "/gallery" })
}

export default async function Gallery({ params }: PageProps<"/[lang]/gallery">) {
  const { lang } = await params
  if (!hasLocale(lang)) return null
  const { t } = await getTranslation(lang)
  const photos = getGallery()

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="mb-8 text-4xl font-bold">{t("page.gallery")}</h1>

      {photos.length > 0 ? (
        <ul className="m-0 grid list-none gap-x-6 gap-y-4 p-0 sm:grid-cols-2">
          {photos.map(({ src, captionEn, captionKo, date }) => {
            const caption = lang === "en" ? captionEn : captionKo
            return (
              <li key={src}>
                <figure className="m-0">
                  <ImageNode src={src} alt={caption} />
                  <figcaption className="-mt-5 text-zinc-600">
                    {caption}
                    {date && (
                      <>
                        {" · "}
                        <time dateTime={publicationIsoDate(date)}>
                          {formatPublicationDate(date, lang)}
                        </time>
                      </>
                    )}
                  </figcaption>
                </figure>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="text-lg text-zinc-600">{t("gallery.empty")}</p>
      )}
    </div>
  )
}
