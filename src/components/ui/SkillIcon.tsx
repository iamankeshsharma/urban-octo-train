import * as icons from 'simple-icons/icons';
import * as svgs from './svgs';
import type { ComponentType, SVGProps } from 'react';

type SvgName = keyof typeof svgs;

const iconAliases: Record<string, string> = {
  Nextdotjs: 'siNextdotjs',
  Typescript: 'siTypescript',
  Javascript: 'siJavascript',
  Html5: 'siHtml5',
  Css: 'siCss',
};

const customIconAliases: Record<string, SvgName> = {
  React: 'ReactIcon',
  CSS: 'CSS',
  TypeScript: 'TypeScript',
  JavaScript: 'JavaScript',
  Html: 'Html',
  Next: 'Next',
  MongoDb: 'MongoDb',
  TailwindCss: 'TailwindCss',
  Playwright: 'Playwright',
};

const customIcons: Record<string, string> = {
  // Example: Playwright: '/playwright.svg',
};

type SkillIconProps = {
  name: string;
  size?: number;
};

export const SkillIcon = ({ name, size = 50 }: SkillIconProps) => {
  // 1. Simple Icons lookup
  const iconName = iconAliases[name] ?? `si${name}`;
  const icon = icons[iconName as keyof typeof icons];

  if (icon && typeof icon === 'object' && 'path' in icon) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        role="img"
        aria-label={icon.title}
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d={icon.path} fill={`#${icon.hex}`} />
      </svg>
    );
  }

  // 2. Custom React SVG lookup
  const customIconName = customIconAliases[name] ??
    (name in svgs ? (name as SvgName) : undefined);

  if (customIconName) {
    const CustomIcon = svgs[customIconName] as ComponentType<
      SVGProps<SVGSVGElement>
    >;

    return <CustomIcon width={size} height={size} />;
  }

  // 3. Custom image fallback
  const customIcon = customIcons[name];

  if (customIcon) {
    return (
      <img
        src={customIcon}
        width={size}
        height={size}
        alt={name}
        className="object-contain"
      />
    );
  }

  console.warn(`Icon not found: ${name}`);
  return null;
};