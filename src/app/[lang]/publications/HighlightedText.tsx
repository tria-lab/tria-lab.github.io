import { createSearchPattern } from "./search"

export default function HighlightedText({ text, query }: { text: string; query: string }) {
  const pattern = createSearchPattern(query)
  if (!pattern) return text
  return text.split(pattern).map((part, index) =>
    index % 2 === 1 ? (
      <mark
        key={index}
        className="bg-yellow-200 text-zinc-950 underline decoration-1 underline-offset-2"
      >
        {part}
      </mark>
    ) : (
      part
    ),
  )
}
