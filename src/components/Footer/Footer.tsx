import { twMerge } from "tailwind-merge";
import { socialLinks } from "../../constants";
import { SimpleIcon } from "../ui/SimpleIcon";

type props = {
    data: typeof socialLinks;
    className?: string;
}


const Footer = ({ data, className }: props) => {
  return (
    <footer
      className={twMerge(
        'w-full flex flex-col items-center justify-center',
        'gap-12 py-10 px-5',
        className
      )}
    >
      <div className="flex flex-wrap items-center justify-center gap-6">
        {data?.map((item, index) => (
          <a
            key={index}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.icon}
            className={twMerge(
              'flex items-center justify-center size-8',
              'opacity-70 transition-all duration-300',
              'hover:opacity-100 hover:scale-110',
              'hover:drop-shadow-[0_0_8px_rgba(34,197,94,0.25)]'
            )}
          >
            <SimpleIcon
              name={item.icon}
              fill={item.fill}
              className="size-full"
            />
          </a>
        ))}
      </div>
    </footer>
  )
}


export default Footer;
