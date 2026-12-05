import type { Locale } from "@/i18n/config"
import fs from "fs"
import matter from "gray-matter"
import { basename, dirname } from "path"
import readingTime from "reading-time"

export type Metadata = {
  slug: string
  title: string
  date: string
  excerpt: string
  wordCount: number
  readingTime: number
  authors: string[]
}

export function getDirMetadata(lang: Locale, dir: string): Metadata[] {
  const suffix = `.${lang}.md`

  return fs
    .readdirSync(`src/content/markdown/${dir}/`)
    .filter((file) => file.endsWith(suffix))
    .map((filename) => getFileMetadata(lang, `${dir}/${filename.slice(0, -suffix.length)}`))
    .sort((a, b) => {
      const dateDifference = new Date(b.date).getTime() - new Date(a.date).getTime()
      return dateDifference || b.slug.localeCompare(a.slug)
    })
}

export function getFileMetadata(lang: Locale, filepath: string) {
  const filePath = `src/content/markdown/${filepath}.${lang}.md`
  const content = fs.readFileSync(filePath, "utf8")
  const matterResult = matter(content)

  const slug = basename(filepath)

  if (!/^[a-zA-Z0-9-]+$/.test(slug))
    throw `slug "${slug}" should only contain alphanumeric and dash (-).`

  const dateMatch = slug.match(/^(\d{4}-\d{2}-\d{2})/) // YYYY-MM-DD
  if (!dateMatch)
    throw `filename "${slug}" in "${dirname(filePath)}" does not start with YYYY-MM-DD(-n)`

  const { words, minutes } = readingTime(matterResult.content)

  return {
    slug,
    title: matterResult.data.title,
    date: dateMatch[1],
    excerpt: matterResult.data.excerpt,
    wordCount: words,
    readingTime: Math.ceil(minutes),
    authors: matterResult.data.authors ?? [],
  } satisfies Metadata
}
