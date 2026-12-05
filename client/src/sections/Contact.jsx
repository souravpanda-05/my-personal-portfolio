
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Code2,
  Camera,
  BriefcaseBusiness,
  Send,
  Mail,
} from 'lucide-react'

const socialLinks = [
  {
    name: 'GitHub',
    detail: 'Explore my work',
    href: 'https://github.com/souravpanda-05',
    icon: Code2,
  },
  {
    name: 'LinkedIn',
    detail: 'Professional network',
    href: 'https://www.linkedin.com/in/sourav-panda-902b1b299/',
    icon: BriefcaseBusiness,
  },
  {
    name: 'Instagram',
    detail: 'Connect socially',
    href: 'https://www.instagram.com/sourav_panda_03?stkn=MTF5Y2I2ZHlnN2lsZQ==/',
    icon: Camera,
  },
]

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [status, setStatus] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (isSubmitting) return

    setStatus('')
    setIsSuccess(false)
    setIsSubmitting(true)

    try {
      const apiUrl = import.meta.env.VITE_API_URL

      if (!apiUrl) {
        throw new Error('API URL is not configured.')
      }

      const response = await fetch(
        `${apiUrl.replace(/\/$/, '')}/api/contact`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        }
      )

      // Read response safely
      const responseText = await response.text()

      let data = null

      if (responseText.trim()) {
        try {
          data = JSON.parse(responseText)
        } catch {
          throw new Error(
            `Invalid server response. HTTP ${response.status}`
          )
        }
      }

      if (!response.ok) {
        throw new Error(
          data?.message || `Request failed. HTTP ${response.status}`
        )
      }

      if (!data?.success) {
        throw new Error(
          data?.message || 'Unable to send your message.'
        )
      }

      // Success
      setStatus(
        'Message sent successfully! Thank you for contacting me.'
      )

      setIsSuccess(true)

      setFormData({
        name: '',
        email: '',
        message: '',
      })

    } catch (error) {
      console.error('Contact form error:', error)

      setStatus(
        error.message || 'Something went wrong. Please try again.'
      )

      setIsSuccess(false)

    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-t border-white/10 px-6 py-20 md:py-24"
    >
      {/* Background Bubbles */}
      <div className="pointer-events-none absolute -left-24 top-20 h-56 w-56 rounded-full bg-[#A3FF12]/10 blur-[100px]" />

      <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-emerald-500/10 blur-[110px]" />

      <div className="relative mx-auto max-w-[1100px]">

        {/* Heading */}
        <div className="relative -top-4 mb-10 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-[#A3FF12]">
            05 / Get In Touch
          </p>

          <h2 className="text-4xl font-extrabold text-white md:text-5xl">
            Let's Talk<span className="text-[#A3FF12]">.</span>
          </h2>

          <p className="mt-3 text-sm text-gray-400">
            Have an idea? Let's connect.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">

          {/* Left Glass Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-[26px] border border-white/15 bg-white/[0.035] p-6 backdrop-blur-2xl"
          >
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full border border-[#A3FF12]/20 bg-[#A3FF12]/[0.04]" />

            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#A3FF12]">
                Get Connected
              </p>

              <h3 className="mt-3 text-2xl font-bold text-white">
                Let's create something great.
              </h3>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                Open to development opportunities and meaningful collaborations.
              </p>

              {/* Social Links */}
              <div className="mt-7 space-y-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon

                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.035] p-3.5 backdrop-blur-xl transition duration-300 hover:border-[#A3FF12]/50 hover:bg-[#A3FF12]/[0.06]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#A3FF12]/25 bg-[#A3FF12]/10">
                          <Icon
                            size={19}
                            className="text-[#A3FF12]"
                          />
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-white">
                            {social.name}
                          </p>

                          <p className="text-xs text-gray-500">
                            {social.detail}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight
                        size={17}
                        className="text-gray-500 transition group-hover:text-[#A3FF12]"
                      />
                    </a>
                  )
                })}
              </div>

              {/* Email Bubble */}
              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#A3FF12]/10">
                  <Mail
                    size={19}
                    className="text-[#A3FF12]"
                  />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    Contact
                  </p>

                  <p className="text-xs text-gray-500">
                    Let's start a conversation
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Glass Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative overflow-hidden rounded-[26px] border border-white/15 bg-white/[0.045] p-6 backdrop-blur-2xl md:p-8"
          >
            <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#A3FF12]/[0.08] blur-3xl" />

            <div className="relative">

              <div className="mb-7 flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#A3FF12]">
                    Drop a Message
                  </p>

                  <h3 className="mt-2 text-2xl font-bold text-white">
                    Send me a message.
                  </h3>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#A3FF12]/30 bg-[#A3FF12]/10">
                  <Send
                    size={21}
                    className="text-[#A3FF12]"
                  />
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-4"
              >

                {/* Name and Email */}
                <div className="grid gap-4 sm:grid-cols-2">

                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-xs font-medium text-gray-400"
                    >
                      Your Name
                    </label>

                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter name"
                      maxLength={100}
                      required
                      disabled={isSubmitting}
                      className="w-full rounded-xl border border-white/10 bg-[#080C09]/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#A3FF12]/60 disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-xs font-medium text-gray-400"
                    >
                      Email Address
                    </label>

                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your email"
                      maxLength={255}
                      required
                      disabled={isSubmitting}
                      className="w-full rounded-xl border border-white/10 bg-[#080C09]/70 px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#A3FF12]/60 disabled:opacity-50"
                    />
                  </div>

                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-xs font-medium text-gray-400"
                  >
                    Your Message
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message..."
                    rows={4}
                    maxLength={5000}
                    required
                    disabled={isSubmitting}
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#080C09]/70 px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-gray-600 focus:border-[#A3FF12]/60 disabled:opacity-50"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#A3FF12] px-6 py-3.5 text-sm font-bold text-black transition duration-300 hover:bg-[#C2FF66] hover:shadow-[0_0_25px_rgba(163,255,18,0.18)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}

                  <ArrowUpRight
                    size={18}
                    className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </button>

                {/* Response Status */}
                {status && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`text-xs leading-5 ${
                      isSuccess
                        ? 'text-[#A3FF12]'
                        : 'text-red-400'
                    }`}
                  >
                    {status}
                  </p>
                )}

              </form>
            </div>
          </motion.div>

        </div>

        {/* Bottom Text */}
        <p className="mt-7 text-center text-xs tracking-wide text-gray-500">
          Every great collaboration starts with a conversation.
        </p>

      </div>
    </section>
  )
}
