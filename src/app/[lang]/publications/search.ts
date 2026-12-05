// Treat the query as literal text, including punctuation such as C++ or [2026].
export function createSearchPattern(query: string): RegExp | null {
  const trimmed = query.trim()
  if (!trimmed) return null
  return new RegExp(`(${trimmed.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "iu")
}

export function matchesSearch(fields: string[], pattern: RegExp | null): boolean {
  return !pattern || fields.some((field) => pattern.test(field))
}
