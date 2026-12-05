import { locales } from "@/i18n/config"
import { describe, expect, test } from "bun:test"
import fs from "fs"

const localeSuffix = new RegExp(`\\.(${locales.join("|")})\\.md$`)

describe("markdown content", () => {
  const files = fs.readdirSync("src/content/markdown", { recursive: true, encoding: "utf8" })
  const markdownFiles = files.filter((file) => file.endsWith(".md"))

  test("every markdown file has a locale suffix", () => {
    expect(markdownFiles.filter((file) => !localeSuffix.test(file))).toEqual([])
  })

  test("every markdown file is translated into every locale", () => {
    const bases = new Set(markdownFiles.map((file) => file.replace(localeSuffix, "")))
    const missing = [...bases].flatMap((base) =>
      locales.map((lang) => `${base}.${lang}.md`).filter((file) => !files.includes(file)),
    )

    expect(missing).toEqual([])
  })
})
