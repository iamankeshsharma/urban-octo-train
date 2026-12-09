import { twMerge } from "tailwind-merge";
import { projects } from "../../constants";

type props = {
    project: typeof projects[0];
    className?: string;
    children?: React.ReactNode;
}

const ProjectCard = ({ project, className, children }: props) => {
    return (
        <div
            className={twMerge(
                'w-full h-full min-w-0 flex flex-col justify-start border border-gray-500 rounded-lg p-5 gap-4',
                className
            )}
        >
            {children}

            <h2 className="text-xl font-bold break-words">
                {project?.name}
            </h2>

            <div className="flex flex-1 flex-col justify-between gap-5 min-w-0">
                <div className="flex flex-col gap-3">
                    <p className="text-sm leading-relaxed">
                        {project?.description}
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {project?.tags?.map((tag) => (
                            <span
                                key={tag}
                                className="text-xs rounded-full border border-gray-500 px-2 py-1 text-gray-500"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {project?.link && (
                    <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:border-accent-blue transition-all duration-300 border-b py-1 w-fit"
                    >
                        Codebase
                    </a>
                )}
            </div>
        </div>
    );
};

export default ProjectCard;