import { getTranslation, hasLocale, localePath, locales } from "@/i18n/config"
import { siteConfig } from "@/lib/config"
import { getPublications } from "@/lib/content/getPublications"
import { publicationDateValue } from "@/lib/publicationDate"
import { Feed } from "feed"

export const dynamic = "force-static"
export const revalidate = false

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!hasLocale(lang)) return new Response(null, { status: 404 })
  const { t } = await getTranslation(lang)
  const publications = getPublications()
  const siteUrl = siteConfig.url
  const feedUrl = `${siteUrl}${localePath(lang, "/publications")}`

  const feed = new Feed({
    title: `${siteConfig.title} - ${t("page.publications")}`,
    description: t("site.description"),
    id: feedUrl,
    link: feedUrl,
    language: lang,
    copyright: `© ${new Date().getFullYear()} ${siteConfig.title}`,
    updated: publications[0] ? publicationDateValue(publications[0].date) : new Date(),
  })

  for (const pub of publications) {
    feed.addItem({
      title: lang === "en" ? pub.titleEn : pub.titleKo,
      id: pub.link ?? `${feedUrl}#${pub.uid}`,
      link: pub.link ?? feedUrl,
      description: [lang === "en" ? pub.authorsEn : pub.authorsKo, pub.venue, pub.date]
        .filter(Boolean)
        .join(" - "),
      author: (lang === "en" ? pub.authorsEn : pub.authorsKo).split(", ").map((a) => ({ name: a })),
      date: publicationDateValue(pub.date),
    })
  }

  return new Response(feed.rss2(), {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  })
}
