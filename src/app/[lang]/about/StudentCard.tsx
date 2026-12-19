import { A } from "@/components/Link"
import type { Locale } from "@/i18n/config"
import {
  getMemberDepartment,
  getMemberName,
  getMemberResearchArea,
  getProjectLabel,
  getTeamMemberImage,
  type TeamData,
} from "@/lib/content/getTeam"
import { cn } from "@/lib/utils"
import { SiGithub } from "@icons-pack/react-simple-icons"
import { ChevronDown, User } from "lucide-react"
import Image from "next/image"
import { ViewTransition } from "react"

type Student = TeamData["students"][number]

/**
 * A student card that expands in place (a native <details>, so no JavaScript) to show the
 * research area, department and GitHub link. Cards with nothing to show do not expand.
 */
export default function StudentCard({
  member,
  team,
  lang,
  t,
  wide = false,
}: {
  member: Student
  team: TeamData
  lang: Locale
  t: (key: string) => string
  wide?: boolean
}) {
  const { uid, github } = member
  const name = getMemberName(member, lang)
  const department = getMemberDepartment(member, lang)
  const researchArea = getMemberResearchArea(member, lang)
  const imageSrc = getTeamMemberImage(uid)
  const otherName = lang === "ko" ? member.nameEn : undefined
  const role = lang === "en" ? member.roleEn : member.roleKo
  const hasDetails = Boolean(researchArea || department || github || otherName)

  const header = (
    <>
      <ViewTransition name={`team-pfp-${uid}`}>
        <span
          className={cn(
            "shrink-0 items-center justify-center overflow-hidden rounded-full bg-hongik-bright-gray",
            wide ? "flex size-12" : "hidden size-10 sm:flex",
          )}
        >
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
      <span className="min-w-0 flex-1">
        <span className={cn("block font-semibold", wide && "text-lg")}>{name}</span>
        {(member.degree === "phd" || member.degree === "ms") && (
          <span className="block text-sm font-medium text-hongik-medium-blue">
            {t(`team.${member.degree}`)}
          </span>
        )}
        {role && <span className="block text-xs font-medium text-hongik-medium-blue">{role}</span>}
        {member.projects.length > 0 && (
          <span className="mt-1 flex flex-wrap gap-1">
            <span className="sr-only">{t("team.projects")}: </span>
            {member.projects.map((project) => (
              <span
                key={project}
                className="rounded-sm bg-hongik-bright-gray px-1.5 py-0.5 text-xs font-medium text-hongik-stone-gray"
              >
                {getProjectLabel(team, project, lang)}
              </span>
            ))}
          </span>
        )}
      </span>
    </>
  )

  const box = "rounded-lg border border-hongik-light-gray"
  const headerRow = cn("flex items-center gap-2 p-2 sm:gap-3 sm:p-3", wide && "gap-4 sm:gap-4")

  if (!hasDetails) {
    return (
      <li className={cn(box, "h-full")}>
        <div className={headerRow}>{header}</div>
      </li>
    )
  }

  return (
    <li className="h-full">
      <details
        className={cn(
          box,
          "h-full",
          "group transition-colors open:border-hongik-medium-blue hover:border-hongik-medium-blue",
        )}
      >
        <summary
          className={cn(
            headerRow,
            "cursor-pointer list-none rounded-lg focus-visible:outline-2 focus-visible:outline-hongik-medium-blue [&::-webkit-details-marker]:hidden",
          )}
        >
          {header}
          <ChevronDown
            aria-hidden="true"
            size={18}
            className="shrink-0 text-hongik-medium-gray transition-transform group-open:rotate-180 group-hover:text-hongik-medium-blue motion-reduce:transition-none"
          />
        </summary>
        <div className="space-y-1.5 border-t border-hongik-light-gray p-3 text-sm text-pretty">
          {otherName && <p className="text-hongik-dark-gray">{otherName}</p>}
          {researchArea && (
            <p className="text-hongik-stone-gray">
              <span className="font-semibold text-hongik-black">{t("team.researchArea")}</span>{" "}
              {researchArea}
            </p>
          )}
          {department && (
            <p className="text-hongik-stone-gray">
              <span className="font-semibold text-hongik-black">{t("team.department")}</span>{" "}
              {department}
            </p>
          )}
          {github && (
            <p className="flex items-center gap-1.5">
              <SiGithub aria-hidden="true" size={14} />
              <A href={github}>GitHub</A>
            </p>
          )}
        </div>
      </details>
    </li>
  )
}
