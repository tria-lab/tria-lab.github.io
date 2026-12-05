import HighlightedText from "./HighlightedText"
import { createSearchPattern, matchesSearch } from "./search"
import { describe, expect, test } from "bun:test"
import { renderToStaticMarkup } from "react-dom/server"

function markedText(text: string, query: string) {
  const html = renderToStaticMarkup(<HighlightedText text={text} query={query} />)
  return [...html.matchAll(/<mark\b[^>]*>(.*?)<\/mark>/g)].map((match) => match[1])
}

describe("publication search", () => {
  const entries = [
    ["Trustworthy autonomy", "Author A", "January 1, 2026", "2026"],
    ["Robot learning", "Author B", "April 10, 2025", "2025"],
  ]
  const find = (query: string) =>
    entries.filter((fields) => matchesSearch(fields, createSearchPattern(query)))

  test("updates from a title prefix to a narrower query, including a single character", () => {
    expect(find("t")).toHaveLength(2)
    expect(find("tr")).toHaveLength(1)
    expect(find("TRUSTWORTHY")).toHaveLength(1)
    expect(find("trustworthy x")).toHaveLength(0)
  })

  test("searches authors and dates and restores the list when cleared", () => {
    expect(find("author b")).toEqual([entries[1]])
    expect(find("2026")).toEqual([entries[0]])
    expect(find("april")).toEqual([entries[1]])
    expect(find(" ")).toHaveLength(2)
    expect(find("")).toHaveLength(2)
  })

  test("treats regular-expression punctuation literally", () => {
    for (const query of ["C++", "[2026]", "(", ".", "*", "\\", "$", "?"]) {
      expect(matchesSearch([`Title ${query}`], createSearchPattern(query))).toBe(true)
      expect(matchesSearch(["unrelated"], createSearchPattern(query))).toBe(false)
      expect(markedText(`Title ${query}`, query)).toEqual([query])
    }
  })

  test("highlights all matches with original casing and Korean text", () => {
    expect(markedText("Robot ROBOT robot", "robot")).toEqual(["Robot", "ROBOT", "robot"])
    expect(markedText("논문 저자 논문", "논문")).toEqual(["논문", "논문"])
    expect(markedText("Title", " ")).toEqual([])
  })

  test("escapes HTML-looking publication content instead of interpreting it", () => {
    const html = renderToStaticMarkup(
      <HighlightedText text="<script>alert(1)</script>" query="<script>" />,
    )
    expect(html).not.toContain("<script>")
    expect(html).toContain("&lt;script&gt;</mark>")
  })
})
