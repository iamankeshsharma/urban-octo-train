
import { useEffect, useRef, useState } from 'react'
import { twMerge } from 'tailwind-merge'
import { submitContactForm } from '../../api/contact'

type props = {
  id?: string
  className?: string
  children?: React.ReactNode
}

interface FormErrors {
  email?: string
  message?: string
  turnstile?: string
  general?: string
}

// Load Cloudflare Turnstile only when required.
const loadTurnstile = (): Promise<void> => {
  if (typeof turnstile !== 'undefined') {
    return Promise.resolve()
  }

  return new Promise((resolve, reject) => {
    const existingScript =
      document.querySelector<HTMLScriptElement>('#cloudflare-turnstile')

    if (existingScript) {
      existingScript.addEventListener(
        'load',
        () => {
          if (typeof turnstile !== 'undefined') resolve()
          else reject(new Error('Turnstile failed to initialize'))
        },
        { once: true }
      )

      existingScript.addEventListener(
        'error',
        () => reject(new Error('Turnstile script failed to load')),
        { once: true }
      )

      return
    }

    const script = document.createElement('script')
    script.id = 'cloudflare-turnstile'
    script.src =
      'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    script.async = true

    script.onload = () => {
      if (typeof turnstile !== 'undefined') resolve()
      else reject(new Error('Turnstile failed to initialize'))
    }

    script.onerror = () => {
      reject(new Error('Turnstile script failed to load'))
    }

    document.head.appendChild(script)
  })
}

const ContactUs = ({ id, className, children }: props) => {
  const sectionRef = useRef<HTMLElement | null>(null)
  const widgetId = useRef<string | null>(null)

  const [formData, setFormData] = useState({
    email: '',
    message: '',
  })

  const [turnstileToken, setTurnstileToken] = useState<string | null>(null)
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [submissionStatus, setSubmissionStatus] = useState<{
    success: boolean
    message: string
  } | null>(null)

  // Initialize Turnstile when Contact section approaches viewport.
  useEffect(() => {
    let cancelled = false
    let observer: IntersectionObserver | undefined

    const initializeTurnstile = async () => {
      try {
        await loadTurnstile()

        if (cancelled) return

        widgetId.current = turnstile.render('#turnstile-container', {
          sitekey: import.meta.env.VITE_TURNSTILE_SITE_KEY,

          callback: (token: string) => {
            setTurnstileToken(token)
            setErrors((prev) => ({
              ...prev,
              turnstile: undefined,
            }))
          },

          'error-callback': (errorCode: string) => {
            console.error('Turnstile error:', errorCode)
            setTurnstileToken(null)

            if (widgetId.current) {
              turnstile.reset(widgetId.current)
            }
          },

          'expired-callback': () => {
            setTurnstileToken(null)

            if (widgetId.current) {
              turnstile.reset(widgetId.current)
            }
          },
        })
      } catch (error) {
        console.error('Turnstile initialization failed:', error)

        if (!cancelled) {
          setErrors((prev) => ({
            ...prev,
            turnstile:
              'Security verification could not load. Please refresh and try again.',
          }))
        }
      }
    }

    const section = sectionRef.current

    if (!section) return

    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            observer?.disconnect()
            initializeTurnstile()
          }
        },
        { rootMargin: '300px' }
      )

      observer.observe(section)
    } else {
      initializeTurnstile()
    }

    return () => {
      cancelled = true
      observer?.disconnect()

      if (widgetId.current && typeof turnstile !== 'undefined') {
        turnstile.remove(widgetId.current)
        widgetId.current = null
      }
    }
  }, [])

  // Automatically dismiss submission status.
  useEffect(() => {
    if (!submissionStatus) return

    const timer = setTimeout(() => {
      setSubmissionStatus(null)
    }, 5000)

    return () => clearTimeout(timer)
  }, [submissionStatus])

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required'
    }

    if (!turnstileToken) {
      newErrors.turnstile = 'Please complete the security challenge'
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmissionStatus(null)

    if (!validateForm()) return

    setIsSubmitting(true)

    try {
      const response = await submitContactForm({
        email: formData.email.trim(),
        message: formData.message.trim(),
        token: turnstileToken!,
      })

      if (response.success) {
        setSubmissionStatus({
          success: true,
          message: response.message || 'Message sent successfully!',
        })

        setFormData({ email: '', message: '' })
        setErrors({})
      } else {
        setSubmissionStatus({
          success: false,
          message:
            response.message || 'Failed to send message. Please try again.',
        })
      }
    } catch (error) {
      console.error('Contact form submission failed:', error)

      setSubmissionStatus({
        success: false,
        message: 'An unexpected error occurred. Please try again.',
      })
    } finally {
      setIsSubmitting(false)
      setTurnstileToken(null)

      if (widgetId.current && typeof turnstile !== 'undefined') {
        turnstile.reset(widgetId.current)
      }
    }
  }

  const inputClasses = (hasError: boolean) =>
    twMerge(
      'w-full bg-neutral-900 text-white p-3 rounded-md border outline-none',
      'transition-all duration-300',
      'placeholder:text-neutral-500',
      'focus:border-accent-blue focus:ring-2 focus:ring-accent-blue/30',
      hasError ? 'border-red-500' : 'border-white/20 hover:border-white/40'
    )

  return (
    <section
      ref={sectionRef}
      id={id}
      className={twMerge(
        'w-full min-h-screen flex flex-col justify-center py-20 px-5 lg:px-12 xl:px-20 gap-10',
        className
      )}
    >
      <h2 className="text-2xl font-bold text-accent-green">
        &lt;ContactUs /&gt;
      </h2>

      <div className="w-full flex justify-center items-center">
        <form
          className="w-full max-w-3xl mx-auto flex flex-col gap-6 md:gap-8 px-2 md:px-10 py-8 md:py-12"
          onSubmit={handleSubmit}
          noValidate
        >
          {submissionStatus && (
            <div
              role="status"
              aria-live="polite"
              className={twMerge(
                'p-4 rounded-md border text-sm',
                submissionStatus.success
                  ? 'border-green-500/30 bg-green-500/10 text-green-400'
                  : 'border-red-500/30 bg-red-500/10 text-red-400'
              )}
            >
              {submissionStatus.message}
            </div>
          )}

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-base font-medium">
              Email
            </label>

            <input
              type="email"
              name="email"
              id="email"
              autoComplete="email"
              placeholder="username@gmail.com"
              value={formData.email}
              onChange={(e) => {
                setFormData({ ...formData, email: e.target.value })

                if (errors.email) {
                  setErrors((prev) => ({ ...prev, email: undefined }))
                }
              }}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={inputClasses(!!errors.email)}
            />

            {errors.email && (
              <span id="email-error" className="text-red-500 text-sm">
                {errors.email}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-base font-medium">
              Message
            </label>

            <textarea
              name="message"
              id="message"
              placeholder="Tell me about your project or opportunity..."
              value={formData.message}
              onChange={(e) => {
                setFormData({ ...formData, message: e.target.value })

                if (errors.message) {
                  setErrors((prev) => ({ ...prev, message: undefined }))
                }
              }}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? 'message-error' : undefined}
              className={twMerge(
                inputClasses(!!errors.message),
                'h-36 resize-y'
              )}
            />

            {errors.message && (
              <span id="message-error" className="text-red-500 text-sm">
                {errors.message}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <div id="turnstile-container" />

            {errors.turnstile && (
              <span className="text-red-500 text-sm" role="alert">
                {errors.turnstile}
              </span>
            )}
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isSubmitting}
              className={twMerge(
                'px-6 py-2.5 rounded-md font-semibold transition-all duration-300',
                'bg-neutral-800 text-white/50 border border-white/20',
                'hover:border-white/70 hover:text-white',
                'hover:shadow-accent-blue/30',
                'disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none'
              )}
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </div>
        </form>
      </div>

      {children}
    </section>
  )
}

export default ContactUs
