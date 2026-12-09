import { twMerge } from 'tailwind-merge'
import { projects } from '../../constants'
import ProjectCard from '../ProjectCard'

type props = {
  id?: string
  data?: typeof projects
  className?: string
  children?: React.ReactNode
}

const ProjectSection = ({ id, data, className, children }: props) => {
  return (
    <section
      id={id}
      className={twMerge(
        'flex w-full min-w-0 flex-col gap-10 py-20 px-5 lg:px-12 xl:px-20',
        className
      )}
    >
      {children}

      <h2 className="text-2xl font-bold text-accent-green">
        &lt;Projects /&gt;
      </h2>

      <div className="grid w-full min-w-0 grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        {data?.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </section>
  )
}

export default ProjectSection
