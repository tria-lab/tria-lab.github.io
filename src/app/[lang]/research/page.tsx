import { A } from "@/components/Link"
import Markdown from "@/components/Markdown"
import Heading from "@/components/Markdown/Heading"
import ProjectCard from "@/components/ProjectCard"
import { getTranslation, hasLocale } from "@/i18n/config"
import { localizedMetadata } from "@/i18n/metadata"
import getContent from "@/lib/content/getContent"
import { getProjects } from "@/lib/content/getProjects"
import { getResearch } from "@/lib/content/getResearch"
import { formatPublicationDate, publicationIsoDate } from "@/lib/publicationDate"
import { cn } from "@/lib/utils"
import type { Metadata } from "next"
import Image from "next/image"

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/research">): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  const { t } = await getTranslation(lang)
  return localizedMetadata({ lang, title: t("page.research"), path: "/research" })
}

export default async function Research({ params }: PageProps<"/[lang]/research">) {
  const { lang } = await params
  if (!hasLocale(lang)) return null
  const { t } = await getTranslation(lang)
  const research = getResearch()
  const vision = getContent(lang, "research")
  const applications = getContent(lang, "research-applications")
  const projects = getProjects()

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="mb-8 text-4xl font-bold">{t("page.research")}</h1>

      {vision.content.trim() && (
        <section className="mb-12">
          <Heading level={2} id="vision">
            {t("research.vision")}
          </Heading>
          <Markdown lang={lang}>{vision.content}</Markdown>
        </section>
      )}

      <section>
        <Heading level={2} id="projects">
          {t("research.projects")}
        </Heading>

        {research.length > 0 ? (
          research.map(
            (
              {
                titleEn,
                titleKo,
                image,
                imageAltEn,
                imageAltKo,
                descriptionEn,
                descriptionKo,
                publications,
              },
              index,
            ) => (
              <section
                key={index}
                className={cn(
                  "grid gap-6 border-t py-10",
                  image && "md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8",
                )}
              >
                {image && (
                  <Image
                    src={image}
                    alt={(lang === "en" ? imageAltEn : imageAltKo) ?? ""}
                    width={1200}
                    height={900}
                    className="h-auto w-full rounded-md"
                  />
                )}

                <div>
                  <Heading level={3} className="mt-0">
                    {lang === "en" ? titleEn : titleKo}
                  </Heading>

                  <Markdown lang={lang}>{lang === "en" ? descriptionEn : descriptionKo}</Markdown>

                  {publications.length > 0 && (
                    <>
                      <Heading level={4}>{t("research.publications")}</Heading>
                      <ul className="m-0 flex list-none flex-col gap-6 p-0">
                        {publications.map((publication) => (
                          <li key={publication.uid}>
                            <h5 className="mb-1 text-lg/snug font-semibold text-balance">
                              {publication.link ? (
                                <A href={publication.link}>
                                  {lang === "en" ? publication.titleEn : publication.titleKo}
                                </A>
                              ) : lang === "en" ? (
                                publication.titleEn
                              ) : (
                                publication.titleKo
                              )}
                            </h5>
                            <p className="mb-2 text-zinc-600">
                              {lang === "en" ? publication.authorsEn : publication.authorsKo}
                            </p>
                            <p className="text-zinc-600">
                              <time dateTime={publicationIsoDate(publication.date)}>
                                {formatPublicationDate(publication.date, lang)}
                              </time>
                            </p>
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </section>
            ),
          )
        ) : (
          <p className="text-lg text-zinc-600">{t("research.empty")}</p>
        )}
      </section>

      {projects.length > 0 && (
        <section className="mt-12">
          <Heading level={2} id="selected-projects">
            {t("research.selectedProjects")}
          </Heading>
          <div className="flex flex-col gap-6">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                lang={lang}
                linkLabel={t("research.projectLink")}
              />
            ))}
          </div>
        </section>
      )}

      {applications.content.trim() && (
        <section className="mt-12">
          <Heading level={2} id="applications">
            {t("research.applications")}
          </Heading>
          <Markdown lang={lang}>{applications.content}</Markdown>
        </section>
      )}
    </div>
  )
}
