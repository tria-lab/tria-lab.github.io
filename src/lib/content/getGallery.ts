import fs from "fs"
import { load } from "js-yaml"
import { z } from "zod"

const gallerySchema = z.array(
  z.object({
    /** Path under `public/`, e.g. /gallery/2026-workshop.avif */
    src: z.string().startsWith("/"),
    captionEn: z.string().min(1),
    captionKo: z.string().min(1),
    /** "YYYY", "YYYY.MM" or "YYYY.MM.DD". Optional. */
    date: z
      .string()
      .regex(/^\d{4}(\.\d{2}){0,2}$/)
      .optional(),
  }),
)

export type GalleryItem = z.infer<typeof gallerySchema>[number]

export function getGallery(): GalleryItem[] {
  return gallerySchema.parse(load(fs.readFileSync("src/content/gallery.yaml", "utf8")) ?? [])
}
