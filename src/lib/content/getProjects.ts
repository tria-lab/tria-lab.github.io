import fs from "fs"
import { load } from "js-yaml"
import { z } from "zod"

const projectSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  titleEn: z.string().min(1),
  titleKo: z.string().min(1),
  subtitleEn: z.string().optional(),
  subtitleKo: z.string().optional(),
  descriptionEn: z.string().min(1),
  descriptionKo: z.string().min(1),
  /** One or more figures, shown side by side. */
  images: z
    .array(
      z.object({
        src: z.string().startsWith("/"),
        width: z.int().positive(),
        height: z.int().positive(),
        altEn: z.string().min(1),
        altKo: z.string().min(1),
      }),
    )
    .min(1),
  link: z.url().optional(),
  featured: z.boolean().default(false),
})

export type Project = z.infer<typeof projectSchema>

export function getProjects(): Project[] {
  const projects = z
    .array(projectSchema)
    .parse(load(fs.readFileSync("src/content/projects.yaml", "utf8")) ?? [])
  for (const { id, images } of projects) {
    for (const { src } of images) {
      if (!fs.existsSync(`public${src}`))
        throw new Error(`Image not found for project "${id}": public${src}`)
    }
  }
  return projects
}
