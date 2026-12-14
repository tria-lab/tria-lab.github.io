import Reel from "./Reel"
import Heading from "@/components/Markdown/Heading"
import ImageNode from "@/components/Markdown/Image"
import { getTranslation, hasLocale } from "@/i18n/config"
import { localizedMetadata } from "@/i18n/metadata"
import { getGallery, type GalleryPhoto } from "@/lib/content/getGallery"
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
  const en = lang === "en"
  const events = getGallery()
  // Text under a photo: its caption, else its date. Alt text falls back to the event title.
  const label = (photo: GalleryPhoto) =>
    (en ? photo.captionEn : photo.captionKo) ??
    (photo.date ? formatPublicationDate(photo.date, lang) : undefined)
  const altText = (photo: GalleryPhoto, title: string) =>
    [en ? photo.captionEn : photo.captionKo, title].find(Boolean) +
    (photo.date ? `, ${formatPublicationDate(photo.date, lang)}` : "")
  const reel = events.flatMap(({ id, titleEn, titleKo, photos }) =>
    photos
      .filter((photo) => photo.reel)
      .map((photo) => ({
        src: photo.src,
        caption: label(photo) ?? (en ? titleEn : titleKo),
        href: `#${id}`,
      })),
  )

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="mb-8 text-4xl font-bold">{t("page.gallery")}</h1>

      {events.length === 0 && <p className="text-lg text-zinc-600">{t("gallery.empty")}</p>}

      {reel.length > 0 && <Reel photos={reel} />}

      {events.map(({ id, titleEn, titleKo, date, descriptionEn, descriptionKo, photos }) => {
        const description = en ? descriptionEn : descriptionKo
        return (
          <section key={id} className="mb-12 border-t pt-2">
            <Heading level={2} id={id} className="mb-1">
              {en ? titleEn : titleKo}
            </Heading>
            {date && (
              <p className="mb-4 text-zinc-600">
                <time dateTime={publicationIsoDate(date)}>{formatPublicationDate(date, lang)}</time>
              </p>
            )}
            {description && <p className="mb-4 max-w-3xl">{description}</p>}
            <ul className="m-0 grid list-none gap-x-6 gap-y-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {photos.map((photo) => {
                const { src } = photo
                const caption = label(photo)
                return (
                  <li key={src}>
                    {/* Same-shape thumbnails; the zoomed view still shows the whole photo. */}
                    <figure className="m-0 **:data-[testid=image-wrapper]:min-h-0! [&_[data-testid=image-wrapper]_img]:aspect-4/3 [&_[data-testid=image-wrapper]_img]:object-cover">
                      <ImageNode src={src} alt={altText(photo, en ? titleEn : titleKo)} />
                      {caption && (
                        <figcaption className="-mt-5 mb-4 text-sm text-zinc-600">
                          {photo.date && !(en ? photo.captionEn : photo.captionKo) ? (
                            <time dateTime={publicationIsoDate(photo.date)}>{caption}</time>
                          ) : (
                            caption
                          )}
                        </figcaption>
                      )}
                    </figure>
                  </li>
                )
              })}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
