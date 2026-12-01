"use client"

import { cn } from "@/lib/utils"

interface Avatar {
  imageUrl: string
  profileUrl: string
}
interface AvatarCirclesProps {
  className?: string
  numPeople?: number
  avatarUrls: Avatar[]
}

export const AvatarCircles = ({
  numPeople,
  className,
  avatarUrls,
}: AvatarCirclesProps) => {
  const defaultHref = avatarUrls[0]?.profileUrl || "#testimonials"

  return (
    <div className={cn("z-10 flex -space-x-2 rtl:space-x-reverse", className)}>
      {avatarUrls.map((url, index) => {
        const isExternal =
          url.profileUrl.startsWith("http://") ||
          url.profileUrl.startsWith("https://")
        return (
          <a
            key={index}
            href={url.profileUrl}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="inline-block rounded-full transition-transform duration-150 ease-[var(--ease-out)] active:scale-[0.95]"
          >
            <img
              className="size-6 sm:size-7 rounded-full border-[1.5px] border-white dark:border-gray-800 object-cover"
              src={url.imageUrl}
              width={28}
              height={28}
              alt={`Satisfied SASH Broadband customer ${index + 1}`}
            />
          </a>
        )
      })}
      {(numPeople ?? 0) > 0 && (
        <a
          className="flex size-6 sm:size-7 items-center justify-center rounded-full border-[1.5px] border-white bg-brand-navy text-center text-[10px] leading-none font-medium text-white transition-[background-color,transform] duration-150 ease-[var(--ease-out)] hover:bg-navy-80 active:scale-[0.95]"
          href={defaultHref}
          aria-label={`View ${numPeople}+ customer reviews`}
        >
          +{numPeople}
        </a>
      )}
    </div>
  )
}
