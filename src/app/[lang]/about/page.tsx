import { A } from "@/components/Link"
import Markdown from "@/components/Markdown"
import { getTranslation, hasLocale, localePath } from "@/i18n/config"
import { localizedMetadata } from "@/i18n/metadata"
import getContent from "@/lib/content/getContent"
import { getDirMetadata } from "@/lib/content/getMetadata"
import { getPublications } from "@/lib/content/getPublications"
import { getTeam } from "@/lib/content/getTeam"
import { ArrowRight } from "lucide-react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  const { t } = await getTranslation(lang)
  return localizedMetadata({ lang, title: t("page.about"), path: "/about" })
}

export default async function About({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params
  if (!hasLocale(lang)) notFound()
  const { t } = await getTranslation(lang)
  const about = getContent(lang, "about")

  if (!about) return notFound()

  const { professors, students } = getTeam()
  const teamCount = professors.length + students.length
  const publicationCount = getPublications().length
  const blogCount = getDirMetadata(lang, "blog").length
  const newsCount = getDirMetadata(lang, "news").length

  const stats = [
    {
      count: teamCount,
      label: t("about.stats.team", { count: teamCount }),
      href: "/team",
    },
    {
      count: publicationCount,
      label: t("about.stats.publications", { count: publicationCount }),
      href: "/publications",
    },
    {
      count: blogCount,
      label: t("about.stats.blog", { count: blogCount }),
      href: "/blog",
    },
    {
      count: newsCount,
      label: t("about.stats.news", { count: newsCount }),
      href: "/news",
    },
  ] as const

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="mb-8 text-4xl font-bold">{t("page.about")}</h1>

      <article>
        <Markdown lang={lang}>{about.content}</Markdown>
      </article>

      <section className="mt-12">
        <ul className="grid border-y border-hongik-light-gray sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ count, label, href }, index) => (
            <li
              key={href}
              className={`border-hongik-light-gray ${
                index < stats.length - 1 ? "border-b" : ""
              } ${index === 2 ? "sm:border-b-0" : ""} ${index % 2 === 0 ? "sm:border-r" : ""} ${
                index === 1 ? "lg:border-r" : ""
              } lg:border-b-0`}
            >
              <A
                href={localePath(lang, href)}
                className="group flex min-h-36 w-full flex-col items-start justify-between p-5 no-underline hover:bg-hongik-bright-gray hover:no-underline lg:min-h-40 lg:p-6"
              >
                <span className="text-4xl font-bold tracking-tight text-hongik-black tabular-nums lg:text-5xl">
                  {count}
                </span>
                <span className="flex w-full items-center justify-between gap-4 text-hongik-stone-gray group-hover:text-hongik-medium-blue">
                  {label}
                  <ArrowRight
                    aria-hidden="true"
                    size={18}
                    className="shrink-0 transition-transform group-hover:translate-x-1"
                  />
                </span>
              </A>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
