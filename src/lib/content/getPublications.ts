import { publicationDateValue } from "@/lib/publicationDate"
import fs from "fs"
import { load } from "js-yaml"
import { z } from "zod"

const publicationSchema = z.object({
  uid: z.string().min(1),
  titleEn: z.string().min(1),
  titleKo: z.string().min(1),
  authorsEn: z.string(),
  authorsKo: z.string(),
  /** "YYYY", "YYYY.MM" or "YYYY.MM.DD" */
  date: z.string().regex(/^\d{4}(\.\d{2}){0,2}$/),
  /** Kind of publication, shown as a label. */
  type: z.enum(["journal", "conference", "workshop", "abstract", "poster", "preprint"]),
  /** Journal, conference or workshop name. */
  venue: z.string().optional(),
  link: z.url().optional(),
})

export type Publication = z.infer<typeof publicationSchema>

export function getPublications(): Publication[] {
  const publications = z
    .array(publicationSchema)
    .parse(load(fs.readFileSync("src/content/publications.yaml", "utf8")))

  const ids = new Set<string>()
  for (const publication of publications) {
    if (ids.has(publication.uid)) {
      throw new Error(`Duplicate publication id: ${publication.uid}`)
    }
    ids.add(publication.uid)
  }

  return publications.sort(
    (a, b) => publicationDateValue(b.date).getTime() - publicationDateValue(a.date).getTime(),
  )
}
