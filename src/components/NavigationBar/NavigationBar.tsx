import * as React from 'react'
import { useEffect, useState } from 'react'
import { twMerge } from 'tailwind-merge'

type link = {
  name: string
  url: string
}

type props = {
  children?: React.ReactNode
  links: link[]
  className?: string
}

const NavigationBar = ({ className, children, links }: props) => {
  const [openHamburger, setOpenHamburger] = useState(false)

  const closeMenu = () => setOpenHamburger(false)

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu()
    }

    window.addEventListener('keydown', handleEscape)
    return () => window.removeEventListener('keydown', handleEscape)
  }, [])

  return (
    <>
      {/* Mobile menu toggle */}
      <button
        type="button"
        onClick={() => setOpenHamburger((prev) => !prev)}
        aria-label={
          openHamburger ? 'Close navigation menu' : 'Open navigation menu'
        }
        aria-expanded={openHamburger}
        aria-controls="main-navigation"
        className="lg:hidden fixed right-10 top-10 z-[60] flex flex-col gap-2 cursor-pointer p-2"
      >
        {openHamburger ? (
          <span aria-hidden="true" className="text-4xl font-thin leading-none">
            ×
          </span>
        ) : (
          <>
            <span aria-hidden="true" className="block h-1 w-7 bg-white" />
            <span aria-hidden="true" className="block h-1 w-7 bg-white" />
            <span aria-hidden="true" className="block h-1 w-7 bg-white" />
          </>
        )}
      </button>

      <nav
        id="main-navigation"
        aria-label="Main navigation"
        className={twMerge(
          'fixed inset-0 flex-col items-center justify-center h-screen w-full lg:relative lg:inset-auto lg:flex lg:h-auto',
          className,
          openHamburger ? 'flex' : 'hidden lg:flex'
        )}
      >
        {children}

        <ul className="relative rounded-lg bg-gray-900 shadow-2xl lg:shadow-none lg:bg-transparent flex flex-col lg:flex-row items-center justify-center h-full w-full lg:gap-12 gap-10 text-2xl lg:py-7">
          {links?.map((link) => (
            <li
              key={link.url}
              className="hover:text-accent-blue transition-colors duration-300"
            >
              <a
                href={link.url}
                onClick={closeMenu}
                className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent-blue focus-visible:outline-offset-4 rounded-sm"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}

export default NavigationBar
