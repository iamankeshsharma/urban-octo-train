
import { useState } from 'react'
import { twMerge } from 'tailwind-merge'
import { useTypewriterEffect } from '../../Hooks/utilities'
import { tags, skills } from '../../constants'
import { SkillsStrip } from '../ui/SkillsStrip'

type props = {
  className?: string
  children?: React.ReactNode
  id?: string
}

const HeroSection = ({ id, className, children }: props) => {
  const [loadBackImage, setLoadBackImage] = useState(false)

  const loadBack = () => {
    setLoadBackImage(true)
  }

  return (
    <section
      id={id}
      className={twMerge(
        'w-full min-h-screen flex flex-col justify-evenly lg:justify-center',
        className
      )}
    >
      {children}

      <div className="flex flex-col lg:flex-row items-center justify-center w-full lg:w-6/7 lg:h-3/4 p-4 pt-10">
        {/* Hero Image */}
        <div className="flex w-full items-center justify-center p-6 sm:p-8 lg:w-1/2 lg:p-10">
          <div
            className="group [perspective:1000px]"
            onPointerEnter={loadBack}
            onTouchStart={loadBack}
            onFocus={loadBack}
            tabIndex={0}
            aria-label="Profile photo with alternate view on hover"
          >
            <div
              className={twMerge(
                'relative h-64 w-64 sm:h-72 sm:w-72 lg:h-96 lg:w-96',
                'rounded-full transition-transform duration-700',
                '[transform-style:preserve-3d]',
                'group-hover:[transform:rotateY(180deg)]',
                'group-focus:[transform:rotateY(180deg)]'
              )}
            >
              {/* Front - LCP image */}
              <div className="absolute inset-0 overflow-hidden rounded-full [backface-visibility:hidden]">
                <img
                  src="/assets/user.webp"
                  alt="Profile photo of Ankesh"
                  width={384}
                  height={384}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full rounded-full object-cover"
                />
              </div>

              {/* Back - loaded after interaction */}
              <div className="absolute inset-0 overflow-hidden rounded-full [transform:rotateY(180deg)] [backface-visibility:hidden]">
                {loadBackImage && (
                  <img
                    src="/assets/user-back.webp"
                    alt="Alternate profile photo of Ankesh"
                    width={384}
                    height={384}
                    decoding="async"
                    className="h-full w-full rounded-full object-cover object-top"
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Hero Text */}
        <div className="flex flex-col items-center justify-start lg:justify-center w-full lg:w-1/2 lg:h-2/3">
          <h1 className="text-3xl lg:text-9xl font-thin text-center">
            ANKESH SHARMA
          </h1>

          <div className="text-xl lg:text-3xl flex gap-1">
            <p className="flex items-center justify-center h-full overflow-hidden">
              &lt;{useTypewriterEffect(tags, 200)}
              <span className="animate-ping bg-white border-l border-white h-full"></span>
              /&gt;
            </p>
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="flex flex-col items-center justify-center w-full min-w-0">
        <SkillsStrip groups={skills} />
      </div>
    </section>
  )
}

export default HeroSection
