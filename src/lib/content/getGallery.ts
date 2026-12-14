import fs from "fs"
import { load } from "js-yaml"
import { z } from "zod"

const date = z
  .string()
  .regex(/^\d{4}(\.\d{2}){0,2}$/)
  .optional()

const photoSchema = z.object({
  /** Path under `public/`, e.g. /gallery/2026-workshop-1.avif */
  src: z.string().startsWith("/"),
  /** Optional; without a caption the photo shows its date (or nothing). */
  captionEn: z.string().min(1).optional(),
  captionKo: z.string().min(1).optional(),
  /** "YYYY", "YYYY.MM" or "YYYY.MM.DD"; shown under the photo when there is no caption. */
  date,
  /** Also show this photo in the reel at the top of the page. */
  reel: z.boolean().default(false),
})

const eventSchema = z.object({
  /** Anchor on /gallery, e.g. "lab-members". */
  id: z.string().regex(/^[a-z0-9-]+$/),
  titleEn: z.string().min(1),
  titleKo: z.string().min(1),
  /** "YYYY", "YYYY.MM" or "YYYY.MM.DD". */
  date,
  descriptionEn: z.string().optional(),
  descriptionKo: z.string().optional(),
  photos: z.array(photoSchema).min(1),
})

const gallerySchema = z.object({ events: z.array(eventSchema).default([]) })

export type GalleryPhoto = z.infer<typeof photoSchema>
export type GalleryEvent = z.infer<typeof eventSchema>

export function getGallery(): GalleryEvent[] {
  const { events } = gallerySchema.parse(
    load(fs.readFileSync("src/content/gallery.yaml", "utf8")) ?? {},
  )

  const ids = new Set<string>()
  for (const { id } of events) {
    if (ids.has(id)) throw new Error(`Duplicate gallery event id: ${id}`)
    ids.add(id)
  }

  return events
}
