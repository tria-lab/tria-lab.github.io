import hongik_logotype from "./hongik_logotype.svg"
import tria_logo_light from "./tria_logo_light.svg"
import Image from "next/image"

export default function Footer({ hongikLogoAlt }: { hongikLogoAlt: string }) {
  return (
    <footer className="flex min-h-24 items-center justify-center bg-hongik-black text-center text-sm text-hongik-white selection:bg-hongik-white selection:text-hongik-black!">
      <div className="flex w-full max-w-350 flex-col items-center justify-between gap-5 p-6 sm:flex-row">
        <div className="flex items-center">
          <Image src={tria_logo_light} alt="TRIA Lab" className="h-12 w-auto" />
          <span className="mx-2 text-xl font-bold">@</span>
          <Image
            src={hongik_logotype}
            alt={hongikLogoAlt}
            width={321}
            height={98}
            className="aspect-321/98 w-28"
          />
        </div>
        <div className="text-center sm:text-right">
          © {new Date().getFullYear()} TRIA Lab. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
