import StudentCard from "./StudentCard"
import { A } from "@/components/Link"
import Heading from "@/components/Markdown/Heading"
import { getTranslation, localePath, type Locale } from "@/i18n/config"
import { getMemberName, getTeam, getTeamMemberImage } from "@/lib/content/getTeam"
import { Globe, Link as LinkIcon, Mail, User } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { ViewTransition } from "react"

export default async function Team({ lang }: { lang: Locale }) {
  const { t } = await getTranslation(lang)
  const team = getTeam()
  const { professors, students, alumni } = team
  const degreeOrder = { phd: 0, ms: 1, undergrad: 2, intern: 3 } as const
  const graduates = students
    .filter((member) => member.degree === "phd" || member.degree === "ms")
    .sort((a, b) => degreeOrder[a.degree] - degreeOrder[b.degree])
  const undergraduates = students.filter((member) => member.degree === "undergrad")
  const interns = students.filter((member) => member.degree === "intern")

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

        {graduates.length > 0 && (
          <div className="mb-10">
            <Heading level={3} id="graduate-students">
              {t("team.graduates")}
            </Heading>
            <ul className="flex flex-col gap-3">
              {graduates.map((member) => (
                <StudentCard key={member.uid} member={member} team={team} lang={lang} t={t} wide />
              ))}
            </ul>
          </div>
        )}

        {undergraduates.length > 0 && (
          <div>
            <Heading level={3} id="undergraduate-researchers">
              {t("team.undergraduates")}{" "}
              <span className="text-base font-normal text-hongik-dark-gray">
                ({undergraduates.length})
              </span>
            </Heading>
            <ul className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
              {undergraduates.map((member) => (
                <StudentCard key={member.uid} member={member} team={team} lang={lang} t={t} />
              ))}
            </ul>
          </div>
        )}

        {interns.length > 0 && (
          <div className="mt-10">
            <Heading level={3} id="research-interns">
              {t("team.interns")}{" "}
              <span className="text-base font-normal text-hongik-dark-gray">
                ({interns.length})
              </span>
            </Heading>
            <ul className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
              {interns.map((member) => (
                <StudentCard key={member.uid} member={member} team={team} lang={lang} t={t} />
              ))}
            </ul>
          </div>
        )}
      </div>

      {alumni.length > 0 && (
        <div className="mt-12">
          <Heading level={2} id="alumni">
            {t("team.alumni")}
          </Heading>
          <ul className="divide-y divide-hongik-light-gray border-y border-hongik-light-gray">
            {alumni.map((member) => {
              const position = lang === "en" ? member.positionEn : member.positionKo
              return (
                <li
                  key={member.uid}
                  className="flex flex-col gap-x-4 gap-y-0.5 py-3 sm:flex-row sm:items-baseline"
                >
                  <span className="font-semibold sm:w-48 sm:shrink-0">
                    {getMemberName(member, lang)}
                  </span>
                  {position && <span className="text-hongik-dark-gray">{position}</span>}
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </section>
  )
}
