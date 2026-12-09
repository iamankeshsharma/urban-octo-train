
import { SimpleIcon } from './SimpleIcon'

type SkillsGroups = Record<
  string,
  {
    label: string
    skills: string[]
  }
>

type SkillsStripProps = {
  groups: SkillsGroups
}

export const SkillsStrip = ({ groups }: SkillsStripProps) => {
  return (
    <div className="flex w-full flex-col flex-wrap justify-center gap-x-12 gap-y-8">
      {Object.entries(groups).map(([category, group]) => (
        <div
          key={category}
          className="flex flex-col items-center gap-4"
        >
          <h2 className="text-xs font-medium tracking-widest uppercase text-neutral-400">
            {group.label}
          </h2>

          <ul
            aria-label={`${group.label} skills`}
            className="flex flex-wrap items-center justify-center gap-4"
          >
            {group.skills.map((skill) => (
              <li
                key={skill}
                className="flex shrink-0 items-center justify-center opacity-80 transition-opacity hover:opacity-100"
                title={skill}
              >
                <SimpleIcon name={skill} size={36} />
                <span className="sr-only">{skill}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}
