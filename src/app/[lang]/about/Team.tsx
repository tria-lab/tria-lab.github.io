import { A } from "@/components/Link"
import Heading from "@/components/Markdown/Heading"
import { getTranslation, localePath, type Locale } from "@/i18n/config"
import {
  getMemberDepartment,
  getMemberName,
  getMemberResearchArea,
  getTeam,
  getTeamMemberImage,
} from "@/lib/content/getTeam"
import { SiGithub } from "@icons-pack/react-simple-icons"
import { ChevronRight, Globe, Link as LinkIcon, Mail, User } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { ViewTransition } from "react"

export default async function Team({ lang }: { lang: Locale }) {
  const { t } = await getTranslation(lang)
  const { professors, students } = getTeam()

  return (
    <section className="mt-12">
      <div className="mb-12">
        <Heading level={2} id="pi">
          {t("team.professors")}
        </Heading>
        <div className="flex flex-col gap-6">
          {professors.map((member) => {
            const { uid, email, googleScholar, homepage, profiles } = member
            const profileLinks = [
              ...(googleScholar ? [{ label: "Google Scholar", url: googleScholar }] : []),
              ...profiles,
            ]
            const name = getMemberName(member, lang)
            const imageSrc = getTeamMemberImage(uid)
            const en = lang === "en"
            const title = en ? member.titleEn : member.titleKo
            const bio = en ? member.bioEn : member.bioKo
            const education = en ? member.educationEn : member.educationKo
            const appointments = en ? member.appointmentsEn : member.appointmentsKo

            return (
              <div
                key={uid}
                className="group relative grid gap-6 rounded-lg border p-6 transition-colors hover:border-hongik-medium-blue sm:grid-cols-[10rem_minmax(0,1fr)]"
              >
                <Link
                  href={localePath(lang, `/team/${uid}`)}
                  className="absolute inset-0 z-10 rounded-lg"
                  aria-label={t("team.profile", { name })}
                />
                <ViewTransition name={`team-pfp-${uid}`}>
                  <div className="flex aspect-3/4 w-40 overflow-hidden rounded-md">
                    {imageSrc ? (
                      <Image
                        src={imageSrc}
                        alt={name}
                        width={320}
                        height={427}
                        className="size-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <User
                        className="size-full text-gray-200 transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        strokeWidth={0.5}
                      />
                    )}
                  </div>
                </ViewTransition>
                <div className="min-w-0">
                  <h3 className="inline text-xl font-semibold">{name}</h3>
                  {title && <p className="mt-1 text-zinc-600">{title}</p>}
                  {bio && <p className="mt-3 leading-relaxed">{bio}</p>}
                  {education.length > 0 && (
                    <>
                      <h4 className="mt-4 mb-1 font-semibold">{t("team.education")}</h4>
                      <ul className="list-disc pl-5 text-zinc-700">
                        {education.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  {appointments.length > 0 && (
                    <>
                      <h4 className="mt-4 mb-1 font-semibold">{t("team.appointments")}</h4>
                      <ul className="list-disc pl-5 text-zinc-700">
                        {appointments.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  <ul className="mt-4 flex flex-col gap-1">
                    <li className="flex gap-2">
                      <Mail />{" "}
                      <A href={`mailto:${email}`} className="relative z-20">
                        {email}
                      </A>
                    </li>
                    {homepage && (
                      <li className="flex gap-2">
                        <Globe />{" "}
                        <A href={homepage} className="relative z-20">
                          {t("team.homepage")}
                        </A>
                      </li>
                    )}
                    {profileLinks.length > 0 && (
                      <li className="flex gap-2">
                        <LinkIcon className="shrink-0" />
                        <span className="flex flex-wrap gap-x-4">
                          {profileLinks.map(({ label, url }) => (
                            <A key={url} href={url} className="relative z-20">
                              {label}
                            </A>
                          ))}
                        </span>
                      </li>
                    )}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <div>
        <Heading level={2} id="students">
          {t("team.students")}
        </Heading>
        <ul className="border-t border-hongik-light-gray">
          {students.map((member) => {
            const { uid, github } = member
            const name = getMemberName(member, lang)
            const department = getMemberDepartment(member, lang)
            const researchArea = getMemberResearchArea(member, lang)
            const imageSrc = getTeamMemberImage(uid)

            return (
              <li
                key={uid}
                className="group relative flex items-center gap-4 border-b border-hongik-light-gray px-2 py-4 transition-colors hover:bg-hongik-bright-gray"
              >
                <ViewTransition name={`team-pfp-${uid}`}>
                  <span className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-hongik-bright-gray">
                    {imageSrc ? (
                      <Image
                        src={imageSrc}
                        alt=""
                        width={96}
                        height={96}
                        className="size-full object-cover"
                      />
                    ) : (
                      <User
                        aria-hidden="true"
                        className="size-3/5 text-hongik-medium-gray"
                        strokeWidth={1.5}
                      />
                    )}
                  </span>
                </ViewTransition>
                <div className="min-w-0 flex-1">
                  <h3 className="flex items-center gap-2 text-lg font-semibold">
                    <Link
                      href={localePath(lang, `/team/${uid}`)}
                      className="group-hover:text-hongik-medium-blue after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-hongik-medium-blue"
                    >
                      {name}
                    </Link>
                    {github && (
                      <a
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer nofollow"
                        aria-label={`${name} GitHub`}
                        className="relative z-10 flex size-6 items-center justify-center text-hongik-dark-gray hover:text-hongik-medium-blue focus-visible:outline-2 focus-visible:outline-hongik-medium-blue"
                      >
                        <SiGithub aria-hidden="true" size={16} />
                      </a>
                    )}
                  </h3>
                  {researchArea && (
                    <p className="text-pretty text-hongik-stone-gray">
                      <span className="sr-only">{t("team.researchArea")} </span>
                      {researchArea}
                    </p>
                  )}
                  {department && (
                    <p className="text-sm text-pretty text-hongik-dark-gray">
                      <span className="sr-only">{t("team.department")} </span>
                      {department}
                    </p>
                  )}
                </div>
                <ChevronRight
                  aria-hidden="true"
                  size={20}
                  className="shrink-0 text-hongik-medium-gray transition-transform group-hover:translate-x-0.5 group-hover:text-hongik-medium-blue motion-reduce:transition-none"
                />
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
