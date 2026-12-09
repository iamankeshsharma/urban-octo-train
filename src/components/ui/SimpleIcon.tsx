import {
  siNextdotjs,
  siTypescript,
  siJavascript,
  siHtml5,
  siCss,
  siReact,
  siPostgresql,
  siPrisma,
  siFirebase,
  siVitest,
  siBluesky,
  siDiscord,
  siX,
  siGithub,
} from 'simple-icons/icons'

import * as svgs from './svgs'
import { twMerge } from 'tailwind-merge'

type SvgName = keyof typeof svgs

const icons = {
  siNextdotjs,
  siTypescript,
  siJavascript,
  siHtml5,
  siCss,
  siBluesky,
  siDiscord,
  siX,
  siGithub,
  siReact,
  siPostgresql,
  siPrisma,
  siFirebase,
  siVitest,
}

const iconAliases: Record<string, string> = {
  Nextdotjs: "siNextdotjs",
  Typescript: "siTypescript",
  Javascript: "siJavascript",
  Html5: "siHtml5",
  Css: "siCss",
  Bluesky: "siBluesky",
  Discord: "siDiscord",
  X: "siX",
  Github: "siGithub",
  React: "siReact",
  Postgresql: "siPostgresql",
  Prisma: "siPrisma",
  Firebase: "siFirebase",
  Vitest: "siVitest",
}

type SkillIconProps = {
  name: string
  size?: number
  fill?: boolean
  className?: string
}

export const SimpleIcon = ({
  name,
  size,
  fill = true,
  className,
}: SkillIconProps) => {
  const iconName = iconAliases[name] ?? `si${name}`
  const icon = icons[iconName as keyof typeof icons]

  if (icon) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        className={twMerge(className)}
      >
        <path d={icon.path} fill={fill ? `#${icon.hex}` : 'currentColor'} />
      </svg>
    )
  }

  const CustomIcon = svgs[name as SvgName]

  if (CustomIcon) {
    return (
      <CustomIcon
        className={twMerge(className)}
        aria-hidden="true"
        width={size}
        height={size}
      />
    )
  }

  console.warn(`Icon not found: ${name}`)
  return null
}
