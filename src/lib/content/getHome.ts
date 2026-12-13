import fs from "fs"
import { load } from "js-yaml"
import { z } from "zod"

const count = z.int().nonnegative()

const homeSchema = z.object({
  latest: z.object({
    publications: count,
    blog: count,
    news: count,
  }),
  /** Show "Coming soon" in place of the latest posts, and hide the RSS and "View all" links. */
  comingSoon: z
    .object({ blog: z.boolean().default(false), news: z.boolean().default(false) })
    .default({ blog: false, news: false }),
})

export function getHome() {
  return homeSchema.parse(load(fs.readFileSync("src/content/home.yaml", "utf8")))
}
