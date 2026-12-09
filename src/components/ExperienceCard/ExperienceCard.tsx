import { twMerge } from "tailwind-merge";
import { experiences } from "../../constants";


type props = {
    className?: string;
    children?: React.ReactNode;
    data?: typeof experiences[0];
}

const ExperienceCard = ({
  data,
  className,
  children,
}: props) => {
  return (
    <div
      className={twMerge(
        'relative w-full border border-secondary py-4 px-5 rounded-md',
        'ring-1 ring-white/10',
        'transition-all duration-300 ease-out',
        'hover:border-accent-blue/60',
        'hover:ring-accent-blue/70',
        'hover:shadow-[0_0_12px_rgba(59,130,246,0.25)]',
        className
      )}
    >
      {children}

      <div className="flex flex-col gap-2">
        <div className="flex flex-col items-start gap-2">
          <span className="text-sm text-neutral-300">
            {data?.duration?.from} -{' '}
            <mark className="bg-transparent text-accent-yellow">
              {data?.duration?.to}
            </mark>
          </span>

          <h3 className="text-base font-medium leading-relaxed break-words">
            {data?.position} at{' '}
            <mark className="bg-transparent text-accent-blue font-semibold">
              {data?.company}
            </mark>
          </h3>
        </div>

        <ul className="text-sm leading-relaxed list-disc list-outside pl-5 py-3 space-y-1">
          {data?.description?.map((desc, index) => (
            <li key={index}>{desc}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ExperienceCard;