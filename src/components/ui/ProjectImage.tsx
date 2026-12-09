type ProjectImageProps = {
  src?: string;
  alt: string;
  className?: string;
};

const ProjectImage = ({
  src,
  alt,
  className = '',
}: ProjectImageProps) => {
  if (!src) return null;

  return (
    <div
      className={`aspect-video w-full overflow-hidden rounded-lg bg-neutral-800 ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
      />
    </div>
  );
};

export default ProjectImage;