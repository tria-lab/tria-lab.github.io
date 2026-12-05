import styles from "./Publications.module.css"
import JsonLd, { publicationJsonLd } from "@/components/JsonLd"
import { A } from "@/components/Link"
import { formatDate, getTranslation, hasLocale, localePath } from "@/i18n/config"
import { localizedMetadata } from "@/i18n/metadata"
import { getPublications } from "@/lib/content/getPublications"
import { Rss } from "lucide-react"
import type { Metadata } from "next"
import { ViewTransition } from "react"

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/publications">): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  const { t } = await getTranslation(lang)
  return localizedMetadata({ lang, title: t("page.publications"), path: "/publications" })
}

export default async function Publications({ params }: PageProps<"/[lang]/publications">) {
  const { lang } = await params
  if (!hasLocale(lang)) return null
  const { t } = await getTranslation(lang)
  const publications = getPublications()
  const years = [...new Set(publications.map(({ date }) => date.split(".")[0]))]

  return (
    <div className="mx-auto max-w-4xl px-6 py-12 wrap-anywhere">
      {publications.map((publication) => (
        <JsonLd key={publication.uid} data={publicationJsonLd({ lang, publication })} />
      ))}
      <h1 className="mb-8 text-4xl font-bold">
        {t("page.publications")}{" "}
        <A
          target="_blank"
          href={localePath(lang, "/publications.xml")}
          className="text-zinc-500"
          aria-label={lang === "en" ? "Publications RSS feed" : "논문 RSS 피드"}
        >
          <Rss />
        </A>
      </h1>
      {publications.length > 0 ? (
        years.map((year) => (
          <section key={year} className={styles.year} aria-labelledby={`year-${year}`}>
            <h2 id={`year-${year}`} className={styles.yearHeading}>
              {year}
            </h2>
            <ul className={styles.list}>
              {publications
                .filter(({ date }) => date.startsWith(`${year}.`))
                .map(({ uid, titleEn, titleKo, authorsEn, authorsKo, date, link }) => (
                  <li key={uid} className={styles.entry}>
                    <ViewTransition name={`publication-title-${uid}`}>
                      <h3 className="mb-2 text-xl font-medium">
                        {lang === "en" ? titleEn : titleKo}
                      </h3>
                    </ViewTransition>
                    <ViewTransition name={`publication-authors-${uid}`}>
                      <p className="mb-2 text-zinc-600">{lang === "en" ? authorsEn : authorsKo}</p>
                    </ViewTransition>
                    <ViewTransition name={`publication-date-${uid}`}>
                      <p className="mb-2 text-zinc-600">
                        <time dateTime={date.replaceAll(".", "-")}>
                          {formatDate(date.replaceAll(".", "-"), lang)}
                        </time>
                      </p>
                    </ViewTransition>
                    <A href={link}>{t("common.read")}</A>
                  </li>
                ))}
            </ul>
          </section>
        ))
      ) : (
        <p className="text-lg text-zinc-600">{t("publications.empty")}</p>
      )}
    </div>
  )
}
