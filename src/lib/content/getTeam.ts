import type { Locale } from "@/i18n/config"
import fs from "fs"
import { load } from "js-yaml"
import { parse } from "path"
import { z } from "zod"

const baseMemberSchema = z.object({
  uid: z.string(),
  nameKo: z.string(),
  nameEn: z.string().optional(),
})

const studentSchema = baseMemberSchema.extend({
  /** Graduate students (phd, ms) get full rows; undergrads and interns get compact grids. */
  degree: z.enum(["phd", "ms", "undergrad", "intern"]).default("undergrad"),
  /** Optional lab role shown under the name, e.g. Webmaster. */
  roleEn: z.string().optional(),
  roleKo: z.string().optional(),
  /** Project ids from the top-level `projects` map. */
  projects: z.array(z.string()).default([]),
  departmentEn: z.string().optional(),
  departmentKo: z.string().optional(),
  researchAreaEn: z.string().optional(),
  researchAreaKo: z.string().optional(),
  github: z.url().optional(),
})

/** Former members, listed by name with where they are now. */
const alumnusSchema = baseMemberSchema.extend({
  positionEn: z.string().optional(),
  positionKo: z.string().optional(),
})

const professorSchema = baseMemberSchema.extend({
  email: z.email(),
  googleScholar: z.url().optional(),
  homepage: z.url().optional(),
  /** Other scholarly or professional profiles, shown after Google Scholar. */
  profiles: z.array(z.object({ label: z.string().min(1), url: z.url() })).default([]),
  titleEn: z.string().optional(),
  titleKo: z.string().optional(),
  bioEn: z.string().optional(),
  bioKo: z.string().optional(),
  educationEn: z.array(z.string()).default([]),
  educationKo: z.array(z.string()).default([]),
  appointmentsEn: z.array(z.string()).default([]),
  appointmentsKo: z.array(z.string()).default([]),
})

const projectSchema = z.object({ labelEn: z.string().min(1), labelKo: z.string().min(1) })

const teamSchema = z.object({
  projects: z.record(z.string(), projectSchema).default({}),
  professors: z.array(professorSchema),
  students: z.array(studentSchema),
  alumni: z.array(alumnusSchema).default([]),
})

export type TeamData = z.infer<typeof teamSchema>
export type TeamMember = TeamData["professors"][number] | TeamData["students"][number]

export function getMemberName(member: Pick<TeamMember, "nameKo" | "nameEn">, lang: Locale) {
  return lang === "en" ? (member.nameEn ?? member.nameKo) : member.nameKo
}

export function getMemberDepartment(member: TeamMember, lang: Locale) {
  if (!("departmentEn" in member)) return
  return lang === "en" ? member.departmentEn : member.departmentKo
}

export function getMemberResearchArea(member: TeamMember, lang: Locale) {
  if (!("researchAreaEn" in member)) return
  return lang === "en" ? member.researchAreaEn : member.researchAreaKo
}

export function getTeam(): TeamData {
  const data = teamSchema.parse(load(fs.readFileSync("src/content/team.yaml", "utf8")))

  for (const student of data.students) {
    for (const project of student.projects) {
      if (!(project in data.projects)) {
        throw new Error(`Unknown project "${project}" for team member ${student.uid}`)
      }
    }
  }

  const ids = new Set<string>()
  for (const member of [...data.professors, ...data.students, ...data.alumni]) {
    if (ids.has(member.uid)) {
      throw new Error(`Duplicate team member id: ${member.uid}`)
    }
    ids.add(member.uid)
  }

  return data
}

export function getTeamMemberById(id: string): TeamMember | undefined {
  const { professors, students } = getTeam()
  return [...professors, ...students].find((member) => member.uid === id || member.nameKo === id)
}

export function getTeamMemberByUid(uid: string): TeamMember | undefined {
  const { professors, students } = getTeam()
  return [...professors, ...students].find((member) => member.uid === uid)
}

export function getTeamMemberImage(uid: string): string | undefined {
  const matches = fs.readdirSync("public/team").filter((f) => parse(f).name === uid)

  if (matches.length === 0) return

  if (matches.length > 1)
    throw new Error(`Multiple images found for "${uid}": ${matches.join(", ")}`)

  return `/team/${matches[0]}`
}

/**
 * The `uid` value to return from `generateStaticParams()`.
 *
 * Next.js 16.4–16.5's dev server checks the percent-encoded request path against the raw
 * static params under `output: "export"`, so every non-ASCII uid (all of ours) fails with
 * "missing param … in generateStaticParams()". Encoding in dev only works around that, and
 * builds keep the raw uid so exported folder names stay readable.
 */
export function staticUidParam(uid: string) {
  return process.env.NODE_ENV === "development" ? encodeURIComponent(uid) : uid
}

export function getProjectLabel(team: TeamData, id: string, lang: Locale) {
  const project = team.projects[id]
  return lang === "en" ? project.labelEn : project.labelKo
}
