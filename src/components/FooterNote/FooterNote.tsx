import { twMerge } from 'tailwind-merge'
import { socialLinks } from '../../constants'

type Props = {
  className?: string
}

const FooterNote = ({ className }: Props) => {
  return (
    <footer
      className={twMerge(
        'w-full flex justify-center items-center py-4 text-sm text-gray-400 font-code',
        className
      )}
    >
      <span className="text-center w-fit md:whitespace-nowrap">
        Designed and Developed by{' '}
        <a
          href={socialLinks[4].url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit Ankesh Sharma's GitHub profile"
          className="w-fit text-accent-green underline underline-offset-4 hover:text-white transition-colors"
        >
          iamankeshsharma
        </a>
      </span>
    </footer>
  )
}

export default FooterNote
