import { A } from "@/components/Link"
import type { Locale } from "@/i18n/config"
import type { Project } from "@/lib/content/getProjects"
import { ArrowRight } from "lucide-react"
import Image from "next/image"

/** Project card: figures side by side, then title, a short description and a link. */
export default function ProjectCard({
  project,
  lang,
  linkLabel,
}: {
  project: Project
  lang: Locale
  linkLabel: string
}) {
  const en = lang === "en"
  const subtitle = en ? project.subtitleEn : project.subtitleKo
  // Column widths follow each figure's aspect ratio, so all figures share one height.
  const figures = project.images.map((image) => ({ ...image, ratio: image.width / image.height }))
  return (
    <article className="overflow-hidden rounded-lg border border-hongik-light-gray">
      <div
        className="grid gap-px bg-hongik-light-gray"
        style={{ gridTemplateColumns: figures.map(({ ratio }) => `${ratio}fr`).join(" ") }}
      >
        {figures.map(({ src, altEn, altKo, width, height }) => (
          <Image
            key={src}
            src={src}
            alt={en ? altEn : altKo}
            width={width}
            height={height}
            className="size-full bg-white object-cover"
          />
        ))}
      </div>
      <div className="flex flex-col gap-3 p-6">
        <h3 className="text-2xl font-semibold">{en ? project.titleEn : project.titleKo}</h3>
        {subtitle && <p className="text-sm font-medium text-hongik-medium-blue">{subtitle}</p>}
        <p className="max-w-3xl leading-relaxed text-pretty text-hongik-stone-gray">
          {en ? project.descriptionEn : project.descriptionKo}
        </p>
        {project.link && (
          <A href={project.link} className="inline-flex items-center gap-1 self-start">
            {linkLabel}
            <ArrowRight aria-hidden="true" size={16} />
          </A>
        )}
      </div>
    </article>
  )
}
