import BlogMetadata from "@/components/BlogMetadata"
import { A } from "@/components/Link"
import ProjectCard from "@/components/ProjectCard"
import { formatDate, getTranslation, hasLocale, localePath, locales } from "@/i18n/config"
import { localizedMetadata } from "@/i18n/metadata"
import { getHome } from "@/lib/content/getHome"
import { getDirMetadata } from "@/lib/content/getMetadata"
import { getProjects } from "@/lib/content/getProjects"
import { getPublications } from "@/lib/content/getPublications"
import { formatPublicationDate, publicationIsoDate } from "@/lib/publicationDate"
import { ArrowRight, Rss } from "lucide-react"
import type { Metadata } from "next"
import { ViewTransition } from "react"

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params
  if (!hasLocale(lang)) return {}
  const { t } = await getTranslation(lang)
  return localizedMetadata({ lang, title: t("page.home") })
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params
  if (!hasLocale(lang)) return null
  const { t } = await getTranslation(lang)
  const { latest, comingSoon, pillars } = getHome()
  const latestPublications = getPublications().slice(0, latest.publications)
  const latestBlogPosts = comingSoon.blog ? [] : getDirMetadata(lang, "blog").slice(0, latest.blog)
  const latestNewsPosts = comingSoon.news ? [] : getDirMetadata(lang, "news").slice(0, latest.news)
  const showLatest = latest.publications > 0 || latest.blog > 0 || latest.news > 0
  const en = lang === "en"
  const featured = getProjects().filter((project) => project.featured)

  return (
    <div className="overflow-x-clip">
      <section className="bg-hongik-midnight-blue text-hongik-white selection:bg-hongik-white selection:text-hongik-black!">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[minmax(0,3fr)_minmax(16rem,2fr)] md:items-end md:py-28">
          <div className="min-w-0">
            <h1 className="mb-6 text-5xl font-bold tracking-tight text-balance sm:text-6xl md:text-7xl">
              TRIA Lab
            </h1>
            <p className="max-w-3xl text-lg/relaxed font-semibold text-pretty text-hongik-light-gray sm:text-xl">
              {/* cSpell: disable-next-line */}
              <span className="font-bold text-hongik-white">TR</span>ustworthy
              {" " /* cSpell: disable-next-line */}
              <span className="font-bold text-hongik-white">I</span>ntelligence for
              {" " /* cSpell: disable-next-line */}
              <span className="font-bold text-hongik-white">A</span>utonomous systems Laboratory
            </p>
          </div>

          <div className="border-t border-hongik-white/30 pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-8">
            <p className="mb-3 text-sm font-semibold tracking-wide text-hongik-mint uppercase">
              {t("home.vision")}
            </p>
            <p className="text-xl/relaxed font-medium text-pretty">{t("home.mission")}</p>
            <A
              href={localePath(lang, "/about")}
              className="mt-6 text-hongik-white decoration-hongik-white/50 hover:text-hongik-mint hover:decoration-hongik-mint focus-visible:outline-hongik-mint"
            >
              {t("home.aboutLab")}
              <ArrowRight aria-hidden="true" size={16} />
            </A>
          </div>
        </div>
      </section>

      {pillars.length > 0 && (
        <section aria-labelledby="home-research" className="border-t border-hongik-light-gray">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <h2 id="home-research" className="mb-8 text-3xl font-bold tracking-tight text-balance">
              {t("home.researchTitle")}
            </h2>
            <ol className="m-0 grid list-none gap-6 p-0 md:grid-cols-3">
              {pillars.map((pillar, i) => (
                <li key={pillar.titleEn} className="rounded-lg border border-hongik-light-gray p-6">
                  <p className="mb-2 text-sm font-semibold text-hongik-medium-blue">
                    {["I", "II", "III", "IV", "V"][i]} · {en ? pillar.taglineEn : pillar.taglineKo}
                  </p>
                  <h3 className="mb-3 text-xl/snug font-semibold text-balance">
                    {en ? pillar.titleEn : pillar.titleKo}
                  </h3>
                  <p className="text-pretty text-hongik-stone-gray">
                    {en ? pillar.keywordsEn : pillar.keywordsKo}
                  </p>
                </li>
              ))}
            </ol>
            <A href={localePath(lang, "/research")} className="mt-8 inline-flex items-center gap-1">
              {t("home.researchMore")}
              <ArrowRight aria-hidden="true" size={16} />
            </A>
          </div>
        </section>
      )}

      {featured.length > 0 && (
        <section aria-labelledby="home-featured" className="border-t border-hongik-light-gray">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <h2 id="home-featured" className="mb-8 text-3xl font-bold tracking-tight text-balance">
              {t("home.featuredTitle")}
            </h2>
            <div className="flex flex-col gap-6">
              {featured.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  lang={lang}
                  linkLabel={t("research.projectLink")}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {showLatest && (
        <section aria-label={t("home.latestFromLab")} className="border-t border-hongik-light-gray">
          <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
            <div className="flex flex-col gap-16">
              {latest.news > 0 && (
                <div>
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                    <h2 className="flex items-center gap-2 text-3xl font-bold tracking-tight">
                      {t("home.latestNews")}
                      {!comingSoon.news && (
                        <A
                          target="_blank"
                          href={localePath(lang, "/news.xml")}
                          aria-label="RSS"
                          className="text-zinc-500"
                        >
                          <Rss aria-hidden="true" size={16} />
                        </A>
                      )}
                    </h2>
                    {!comingSoon.news && (
                      <A href={localePath(lang, "/news")} className="text-sm whitespace-nowrap">
                        {t("home.viewAllNews")}
                      </A>
                    )}
                  </div>
                  {latestNewsPosts.length > 0 ? (
                    <div className="flex flex-col divide-y divide-hongik-light-gray border-y border-hongik-light-gray *:py-4">
                      {latestNewsPosts.map((post) => (
                        <article key={post.slug}>
                          <ViewTransition name={`news-title-${post.slug}`}>
                            <h3 className="mb-1 text-lg/snug font-semibold text-balance">
                              <A href={localePath(lang, `/news/${post.slug}`)}>{post.title}</A>
                            </h3>
                          </ViewTransition>
                          <ViewTransition name={`news-meta-${post.slug}`}>
                            <time dateTime={post.date} className="block text-sm text-zinc-500">
                              {formatDate(post.date, lang)}
                            </time>
                          </ViewTransition>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <p className="text-zinc-600">
                      {t(comingSoon.news ? "home.comingSoon" : "home.noNews")}
                    </p>
                  )}
                </div>
              )}

              {latest.blog > 0 && (
                <div>
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                    <h2 className="flex items-center gap-2 text-3xl font-bold tracking-tight">
                      {t("home.latestBlog")}
                      {!comingSoon.blog && (
                        <A
                          target="_blank"
                          href={localePath(lang, "/blog.xml")}
                          aria-label="RSS"
                          className="text-zinc-500"
                        >
                          <Rss aria-hidden="true" size={16} />
                        </A>
                      )}
                    </h2>
                    {!comingSoon.blog && (
                      <A href={localePath(lang, "/blog")} className="text-sm whitespace-nowrap">
                        {t("home.viewAllBlog")}
                      </A>
                    )}
                  </div>
                  {latestBlogPosts.length > 0 ? (
                    <div className="flex flex-col gap-10">
                      {latestBlogPosts.map((post) => (
                        <article key={post.slug}>
                          <ViewTransition name={`blog-title-${post.slug}`}>
                            <h3 className="mb-3 text-2xl/snug font-semibold text-balance">
                              <A href={localePath(lang, `/blog/${post.slug}`)}>{post.title}</A>
                            </h3>
                          </ViewTransition>
                          <ViewTransition name={`blog-meta-${post.slug}`}>
                            <BlogMetadata metadata={post} lang={lang} className="mb-4 flex-wrap" />
                          </ViewTransition>
                          <p className="leading-relaxed text-pretty text-hongik-stone-gray">
                            {post.excerpt}
                          </p>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <p className="text-zinc-600">
                      {t(comingSoon.blog ? "home.comingSoon" : "home.noBlog")}
                    </p>
                  )}
                </div>
              )}

              {latest.publications > 0 && (
                <div>
                  <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                    <h2 className="flex items-center gap-2 text-3xl font-bold tracking-tight">
                      {t("home.latestPublications")}
                      <A
                        target="_blank"
                        href={localePath(lang, "/publications.xml")}
                        aria-label="RSS"
                        className="text-zinc-500"
                      >
                        <Rss aria-hidden="true" size={16} />
                      </A>
                    </h2>
                    <A
                      href={localePath(lang, "/publications")}
                      className="text-sm whitespace-nowrap"
                    >
                      {t("home.viewAllPublications")}
                    </A>
                  </div>
                  {latestPublications.length > 0 ? (
                    <div className="flex flex-col gap-10">
                      {latestPublications.map((publication) => (
                        <article key={publication.uid}>
                          <ViewTransition name={`publication-title-${publication.uid}`}>
                            <h3 className="mb-3 text-2xl/snug font-semibold text-balance">
                              {publication.link ? (
                                <A href={publication.link}>
                                  {lang === "en" ? publication.titleEn : publication.titleKo}
                                </A>
                              ) : lang === "en" ? (
                                publication.titleEn
                              ) : (
                                publication.titleKo
                              )}
                            </h3>
                          </ViewTransition>
                          <ViewTransition name={`publication-date-${publication.uid}`}>
                            <time
                              dateTime={publicationIsoDate(publication.date)}
                              className="mb-4 block text-sm text-zinc-500"
                            >
                              {formatPublicationDate(publication.date, lang)}
                            </time>
                          </ViewTransition>
                          <ViewTransition name={`publication-authors-${publication.uid}`}>
                            <p className="leading-relaxed text-pretty text-hongik-stone-gray">
                              {lang === "en" ? publication.authorsEn : publication.authorsKo}
                            </p>
                          </ViewTransition>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <p>{t("home.noPublication")}</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      <section
        aria-labelledby="home-contact"
        className="bg-hongik-midnight-blue text-hongik-white selection:bg-hongik-white selection:text-hongik-black!"
      >
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-[minmax(0,3fr)_minmax(12rem,1fr)] md:items-end md:py-20">
          <div>
            <h2
              id="home-contact"
              className="mb-4 max-w-4xl text-3xl/tight font-bold text-balance sm:text-4xl"
            >
              {t("home.contactTitle")}
            </h2>
            <p className="max-w-2xl text-lg/relaxed text-pretty text-hongik-light-gray">
              {t("home.contactBody")}
            </p>
          </div>
          <A
            href={localePath(lang, "/contact")}
            className="min-h-11 justify-center bg-hongik-white px-5 py-3 text-hongik-midnight-blue no-underline hover:bg-hongik-mint hover:text-hongik-midnight-blue hover:no-underline md:justify-self-end"
          >
            {t("home.contactLab")}
            <ArrowRight aria-hidden="true" size={18} />
          </A>
        </div>
      </section>
    </div>
  )
}
