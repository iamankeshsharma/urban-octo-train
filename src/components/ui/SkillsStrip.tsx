import { SkillIcon } from './SkillIcon';

type SkillsGroups = Record<
  string,
  {
    label: string;
    skills: string[];
  }
>;

type SkillsStripProps = {
  groups: SkillsGroups;
};

export const SkillsStrip = ({ groups }: SkillsStripProps) => {
  return (
    <div className="flex flex-col flex-wrap justify-center gap-x-12 gap-y-8 w-full">
      {Object.entries(groups).map(([category, group]) => (
        <div
          key={category}
          className="flex flex-col items-center gap-4"
        >
          <span className="text-xs font-medium tracking-widest uppercase text-neutral-500">
            {group.label}
          </span>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {group.skills.map((skill) => (
              <div
                key={skill}
                className="flex items-center justify-center shrink-0 opacity-80 hover:opacity-100 transition-opacity"
                title={skill}
              >
                <SkillIcon name={skill} size={36} />
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};