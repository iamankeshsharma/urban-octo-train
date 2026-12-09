
type ProjectImageProps = {
  src?: string
  alt: string
  className?: string
  priority?: boolean
}

const ProjectImage = ({
  src,
  alt,
  className = '',
  priority = false,
}: ProjectImageProps) => {
  if (!src) return null

  return (
    <div
      className={`aspect-video w-full overflow-hidden rounded-lg bg-neutral-800 ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        width="640"
        height="360"
        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
      />
    </div>
  )
}

export default ProjectImage
