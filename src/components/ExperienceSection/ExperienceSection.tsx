import { twMerge } from "tailwind-merge";
import ExperienceCard from "../ExperienceCard";
import { experiences } from "../../constants";

type props = {
    className?: string;
    children?: React.ReactNode;
    data?: typeof experiences;
    id?: string;
};

const ExperienceSection = ({
  id,
  data,
  className,
  children,
}: props) => {
  return (
    <section
      id={id}
      className={twMerge(
        'w-full flex flex-col py-20 px-5 sm:px-8 lg:px-12 xl:px-20 2xl:px-32 gap-10',
        className
      )}
    >
      {children}

      <h2 className="text-2xl font-bold text-accent-green">
        &lt;Experience /&gt;
      </h2>

      <div className="relative w-full">
        {/* Timeline line */}
        <div className="hidden lg:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 border-l border-white/70">
          <span className="absolute z-10 -top-10 left-1/2 -translate-x-1/2">PRESENT</span>
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 size-3 rounded-full bg-white" />
          <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 size-3 rounded-full bg-white" />
          {data && <span className="absolute z-10 -bottom-10 left-1/2 -translate-x-1/2 w-fit whitespace-nowrap">{data[data?.length-1].duration.from}</span>}
        </div>

        {/* Experience items */}
        <div className="flex flex-col gap-10 lg:gap-12">
          {data?.map((item, index) => {
            const isRight = index % 2 === 1;

            return (
              <div
                key={`${item.company}-${item.duration?.from}`}
                className={twMerge(
                  'flex w-full justify-start',
                  isRight ? 'lg:justify-end' : 'lg:justify-start'
                )}
              >
                <ExperienceCard
                  className="w-full lg:w-[calc(50%-3rem)]"
                  data={item}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;