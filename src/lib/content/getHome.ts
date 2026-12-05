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
})

export function getHome() {
  return homeSchema.parse(load(fs.readFileSync("src/content/home.yaml", "utf8")))
}
