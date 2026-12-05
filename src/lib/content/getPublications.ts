import fs from "fs"
import { load } from "js-yaml"
import { z } from "zod"

const publicationSchema = z.object({
  uid: z.string().min(1),
  titleEn: z.string().min(1),
  titleKo: z.string().min(1),
  authorsEn: z.string(),
  authorsKo: z.string(),
  date: z.string(),
  link: z.url(),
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
    (a, b) =>
      new Date(b.date.replaceAll(".", "-")).getTime() -
      new Date(a.date.replaceAll(".", "-")).getTime(),
  )
}
