"use client"

import { ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"
import { useRef } from "react"
import { useTranslation } from "react-i18next"

export type ReelPhoto = { src: string; caption: string; href: string }

/** Horizontally scrolling strip of highlight photos; swipe on touch screens, arrows elsewhere. */
export default function Reel({ photos }: { photos: ReelPhoto[] }) {
  const { t } = useTranslation()
  const strip = useRef<HTMLUListElement>(null)
  const scroll = (direction: 1 | -1) =>
    strip.current?.scrollBy({
      left: direction * strip.current.clientWidth * 0.8,
      behavior: "smooth",
    })

  return (
    <section aria-label={t("gallery.reel")} className="relative mb-14">
      <ul
        ref={strip}
        className="m-0 flex snap-x snap-mandatory scrollbar-thin list-none gap-4 overflow-x-auto scroll-smooth p-0 pb-2"
      >
        {photos.map(({ src, caption, href }) => (
          <li key={src} className="w-[85%] shrink-0 snap-start sm:w-[70%] lg:w-[60%]">
            <a href={href} className="group relative block overflow-hidden rounded-md">
              <Image
                src={src}
                alt={caption}
                width={1600}
                height={900}
                className="aspect-video w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />
              <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 to-transparent px-4 pt-10 pb-3 text-white">
                {caption}
              </span>
            </a>
          </li>
        ))}
      </ul>
      {photos.length > 1 && (
        <div className="mt-3 hidden justify-end gap-2 sm:flex">
          <button
            type="button"
            onClick={() => scroll(-1)}
            aria-label={t("gallery.previous")}
            className="rounded-full border p-2 hover:border-hongik-medium-blue"
          >
            <ChevronLeft aria-hidden="true" size={20} />
          </button>
          <button
            type="button"
            onClick={() => scroll(1)}
            aria-label={t("gallery.next")}
            className="rounded-full border p-2 hover:border-hongik-medium-blue"
          >
            <ChevronRight aria-hidden="true" size={20} />
          </button>
        </div>
      )}
    </section>
  )
}
