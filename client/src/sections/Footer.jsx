
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  ArrowUp,
  Code2,
  BriefcaseBusiness,
  Camera,
} from 'lucide-react'

const footerLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/souravpanda-05',
    icon: Code2,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/your-profile/',
    icon: BriefcaseBusiness,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/your-username/',
    icon: Camera,
  },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-white/10 px-6 pb-7 pt-14">

      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-24 -top-20 h-64 w-64 rounded-full bg-[#A3FF12]/[0.06] blur-[100px]" />

      <div className="relative mx-auto max-w-[1200px]">

        {/* Main Glass Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid gap-10 rounded-[26px] border border-white/10 bg-white/[0.025] p-7 backdrop-blur-xl md:grid-cols-2 md:p-10 lg:grid-cols-[1.3fr_0.8fr_0.9fr]"
        >

          {/* Brand */}
          <div>
            <a
              href="#home"
              className="text-3xl font-extrabold tracking-wider text-white"
            >
              SOURAV<span className="text-[#A3FF12]">.</span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400">
              Building digital experiences through software
              development, creativity and technical precision.
            </p>

            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#A3FF12]/20 bg-[#A3FF12]/[0.05] px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-[#A3FF12]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#A3FF12]">
                Build. Create. Validate.
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.25em] text-white">
              Navigation
            </h3>

            <div className="grid grid-cols-2 gap-x-5 gap-y-4">
              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="w-fit text-sm text-gray-400 transition-colors hover:text-[#A3FF12]"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.25em] text-white">
              Connect With Me
            </h3>

            <div className="flex flex-col gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.025] px-4 py-3 transition-all hover:border-[#A3FF12]/40 hover:bg-[#A3FF12]/[0.05]"
                  >
                    <div className="flex items-center gap-3">
                      <Icon
                        size={18}
                        className="text-[#A3FF12]"
                      />
                      <span className="text-sm font-medium text-gray-300">
                        {social.name}
                      </span>
                    </div>

                    <ArrowUpRight
                      size={16}
                      className="text-gray-500 transition-colors group-hover:text-[#A3FF12]"
                    />
                  </a>
                )
              })}
            </div>
          </div>

        </motion.div>

        {/* Bottom Bar */}
        <div className="mt-7 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-7 sm:flex-row">

          <div className="text-center sm:text-left">
            <p className="text-xs text-gray-500">
              © {currentYear} Sourav Kumar Panda.
              All rights reserved.
            </p>
            <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-gray-600">
              Designed with precision.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs text-gray-500">
              Back to top
            </span>

            <a
              href="#home"
              aria-label="Back to top"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#A3FF12]/30 bg-[#A3FF12]/[0.05] text-[#A3FF12] transition-all duration-300 hover:bg-[#A3FF12] hover:text-black hover:shadow-[0_0_20px_rgba(163,255,18,0.2)]"
            >
              <ArrowUp size={19} />
            </a>
          </div>

        </div>

      </div>
    </footer>
  )
}
