"use client"

import { cn } from "@/lib/utils"
import React from "react"
import { useTranslation } from "react-i18next"

const styles = {
  1: "mb-6 text-4xl font-bold",
  2: "mt-8 mb-5 text-3xl font-semibold",
  3: "mt-6 mb-4 text-2xl font-semibold",
  4: "mt-5 mb-3 text-xl font-semibold",
  5: "mt-4 mb-2 text-base font-semibold",
  6: "mt-3 mb-1 text-sm font-semibold",
} as const

export default function Heading({
  level,
  children,
  className,
  id,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement> & { level: number }) {
  const { t } = useTranslation()
  const anchor = id ? (
    <a
      aria-label={t("common.headingLink", { heading: id })}
      // After the text and only on hover or keyboard focus, so it doesn't clutter headings
      // (touch screens never show it).
      className="ml-2 text-black/30 no-underline opacity-0 transition group-hover:opacity-100 hover:text-black focus-visible:opacity-100"
      href={`#${id}`}
    >
      #
    </a>
  ) : null

  const headingProps = {
    className: cn("group scroll-mt-24", styles[level as keyof typeof styles], className),
    id,
    ...props,
  }

  switch (level) {
    case 1:
      return (
        <h1 {...headingProps}>
          {children}
          {anchor}
        </h1>
      )
    case 2:
      return (
        <h2 {...headingProps}>
          {children}
          {anchor}
        </h2>
      )
    case 3:
      return (
        <h3 {...headingProps}>
          {children}
          {anchor}
        </h3>
      )
    case 4:
      return (
        <h4 {...headingProps}>
          {children}
          {anchor}
        </h4>
      )
    case 5:
      return (
        <h5 {...headingProps}>
          {children}
          {anchor}
        </h5>
      )
    case 6:
      return (
        <h6 {...headingProps}>
          {children}
          {anchor}
        </h6>
      )
    default:
      return (
        <h1 {...headingProps}>
          {children}
          {anchor}
        </h1>
      )
  }
}
