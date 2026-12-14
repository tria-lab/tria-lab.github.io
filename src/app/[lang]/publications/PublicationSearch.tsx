"use client"

import HighlightedText from "./HighlightedText"
import styles from "./Publications.module.css"
import { createSearchPattern, matchesSearch } from "./search"
import { A } from "@/components/Link"
import { type Locale } from "@/i18n/config"
import type { Publication } from "@/lib/content/getPublications"
import { formatPublicationDate, publicationIsoDate } from "@/lib/publicationDate"
import { Search, X } from "lucide-react"
import { useId, useRef, useState, ViewTransition } from "react"
import { useTranslation } from "react-i18next"

export default function PublicationSearch({
  publications,
  lang,
}: {
  publications: Publication[]
  lang: Locale
}) {
  const { t } = useTranslation()
  const [query, setQuery] = useState("")
  const inputId = useId()
  const input = useRef<HTMLInputElement>(null)
  const pattern = createSearchPattern(query)
  const filtered = publications
    .map((publication) => ({
      ...publication,
      title: lang === "en" ? publication.titleEn : publication.titleKo,
      authors: lang === "en" ? publication.authorsEn : publication.authorsKo,
      venue: publication.venue ?? "",
      typeLabel: t(`publications.type.${publication.type}`),
      formattedDate: formatPublicationDate(publication.date, lang),
      year: publication.date.split(".")[0],
    }))
    .filter(({ title, authors, venue, typeLabel, formattedDate, year }) =>
      matchesSearch([title, authors, venue, typeLabel, formattedDate, year], pattern),
    )
  const years = [...new Set(filtered.map(({ year }) => year))]

  return (
    <>
      <search aria-label={t("publications.searchLabel")} className="mb-8">
        <label htmlFor={inputId} className="mb-2 block font-medium">
          {t("publications.searchLabel")}
        </label>
        <div className="relative">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-zinc-500"
          />
          <input
            ref={input}
            id={inputId}
            name="q"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("publications.searchPlaceholder")}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            aria-describedby={`${inputId}-results`}
            aria-controls={`${inputId}-list`}
            className="min-h-12 w-full rounded-md border border-zinc-500 bg-white py-3 pr-14 pl-10 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hongik-medium-blue [&::-webkit-search-cancel-button]:appearance-none"
          />
          {query && (
            <button
              type="button"
              aria-label={t("publications.clearSearch")}
              onClick={() => {
                setQuery("")
                input.current?.focus()
              }}
              className="absolute inset-y-0 right-0 flex w-12 cursor-pointer items-center justify-center rounded-md text-zinc-600 hover:text-hongik-medium-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hongik-medium-blue"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          )}
        </div>
        <p
          id={`${inputId}-results`}
          role="status"
          aria-atomic="true"
          className="mt-2 text-sm text-zinc-600"
        >
          {t("publications.results", { count: filtered.length })}
        </p>
      </search>
      <div id={`${inputId}-list`}>
        {filtered.length > 0 ? (
          years.map((year) => (
            <section key={year} className={styles.year} aria-labelledby={`year-${year}`}>
              <h2 id={`year-${year}`} className={styles.yearHeading}>
                <HighlightedText text={year} query={query} />
              </h2>
              <ul className={styles.list}>
                {filtered
                  .filter((publication) => publication.year === year)
                  .map(({ uid, title, authors, venue, typeLabel, formattedDate, date, link }) => (
                    <li key={uid} className={styles.entry}>
                      <p className="mb-1 text-xs font-semibold tracking-wide text-hongik-medium-blue uppercase">
                        <HighlightedText text={typeLabel} query={query} />
                      </p>
                      <ViewTransition name={`publication-title-${uid}`}>
                        <h3 className="mb-2 text-xl font-medium">
                          <HighlightedText text={title} query={query} />
                        </h3>
                      </ViewTransition>
                      <ViewTransition name={`publication-authors-${uid}`}>
                        <p className="mb-2 text-zinc-600">
                          <HighlightedText text={authors} query={query} />
                        </p>
                      </ViewTransition>
                      {venue && (
                        <p className="mb-2 text-zinc-600 italic">
                          <HighlightedText text={venue} query={query} />
                        </p>
                      )}
                      {/* A year-only date would repeat the year heading. */}
                      {date.includes(".") && (
                        <ViewTransition name={`publication-date-${uid}`}>
                          <p className="mb-2 text-zinc-600">
                            <time dateTime={publicationIsoDate(date)}>
                              <HighlightedText text={formattedDate} query={query} />
                            </time>
                          </p>
                        </ViewTransition>
                      )}
                      {link && <A href={link}>{t("common.read")}</A>}
                    </li>
                  ))}
              </ul>
            </section>
          ))
        ) : (
          <p className="text-lg text-zinc-600">
            {t(publications.length ? "publications.noMatches" : "publications.empty")}
          </p>
        )}
      </div>
    </>
  )
}
