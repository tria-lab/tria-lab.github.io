import { type Publication, getPublications } from "./getPublications"
import fs from "fs"
import { load } from "js-yaml"
import { z } from "zod"

const researchSchema = z.object({
  titleEn: z.string().min(1),
  titleKo: z.string().min(1),
  image: z.string().startsWith("/").optional(),
  imageAltEn: z.string().optional(),
  imageAltKo: z.string().optional(),
  descriptionEn: z.string(),
  descriptionKo: z.string(),
  publications: z.array(z.string()).default([]),
})

export type Research = Omit<z.infer<typeof researchSchema>, "publications"> & {
  /** Linked publications, newest first. */
  publications: Publication[]
}

export function getResearch(): Research[] {
  const research = z
    .array(researchSchema)
    .parse(load(fs.readFileSync("src/content/research.yaml", "utf8")))
  const publications = getPublications()
  const publicationIds = new Set(publications.map(({ uid }) => uid))

  for (const { titleEn, image, publications: linked } of research) {
    if (image && !fs.existsSync(`public${image}`))
      throw new Error(`Image not found for research "${titleEn}": public${image}`)

    for (const id of linked) {
      if (!publicationIds.has(id))
        throw new Error(`Unknown publication id "${id}" in research "${titleEn}"`)
    }
  }

  return research.map((entry) => ({
    ...entry,
    publications: publications.filter(({ uid }) => entry.publications.includes(uid)),
  }))
}
