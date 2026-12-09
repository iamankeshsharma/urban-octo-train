import { twMerge } from 'tailwind-merge'
import { projects } from '../../constants'
import ProjectImage from '../ui/ProjectImage'

type props = {
  project: (typeof projects)[number]
  className?: string
  children?: React.ReactNode
}

const ProjectCard = ({ project, className, children }: props) => {
  return (
    <article
      className={twMerge(
        'group flex h-full min-w-0 flex-col rounded-lg border border-white/15 p-5 gap-5',
        'transition-colors duration-300 hover:border-accent-blue/60',
        className
      )}
    >
      {children}

      <ProjectImage src={project.image} alt={`${project.name} preview`} />

      <div className="flex flex-col gap-3">
        <h3 className="text-xl font-bold break-words transition-colors group-hover:text-accent-blue">
          {project.name}
        </h3>

        <p className="text-sm leading-relaxed text-neutral-300">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags?.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/20 px-2.5 py-1 text-xs text-neutral-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-5 pt-2">
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-neutral-300 transition-colors hover:text-accent-blue"
          >
            Codebase
            <span aria-hidden="true">↗</span>
          </a>
        )}

        {project.liveLink && (
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-accent-green transition-colors hover:text-white"
          >
            Live Demo
            <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </article>
  )
}

export default ProjectCard
