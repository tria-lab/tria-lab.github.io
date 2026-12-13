import { type Locale, formatDate } from "@/i18n/config"

// Publication dates in publications.yaml are "YYYY", "YYYY.MM" or "YYYY.MM.DD".

/** ISO form for `<time dateTime>` and JSON-LD: "2026", "2026-05" or "2026-05-01". */
export function publicationIsoDate(date: string) {
  return date.replaceAll(".", "-")
}

/** A Date for sorting and feeds; a missing month or day counts as the first. */
export function publicationDateValue(date: string) {
  const [year, month = "01", day = "01"] = date.split(".")
  return new Date(`${year}-${month}-${day}T00:00:00Z`)
}

/** Shows only as much of the date as is known. */
export function formatPublicationDate(date: string, lang: Locale) {
  const parts = date.split(".")
  if (parts.length === 1) return parts[0]
  if (parts.length === 2) {
    return new Intl.DateTimeFormat(lang, {
      year: "numeric",
      month: "long",
      timeZone: "UTC",
    }).format(publicationDateValue(date))
  }
  return formatDate(publicationIsoDate(date), lang)
}
