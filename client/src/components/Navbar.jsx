
import { useState } from 'react'
import {
  Menu,
  X,
  ArrowUpRight,
  Download,
} from 'lucide-react'

import resumeUrl from "../assets/Resume/sourav_kumar_panda.pdf";

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#080A08]/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-5">

        {/* Logo */}
        <a href="#home" onClick={closeMenu}
          className="text-2xl font-extrabold tracking-wider text-white">
          SOURAV<span className="text-[#A3FF12]">.</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 xl:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-400 transition hover:text-[#A3FF12]"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#A3FF12]/50 px-4 py-2.5 text-xs font-semibold text-[#A3FF12] transition hover:bg-[#A3FF12] hover:text-black"
          >
            <Download size={15} />
            View / Download CV
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#A3FF12] px-5 py-2.5 text-sm font-bold text-black transition hover:bg-[#C2FF66]"
          >
            Let's Talk
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          className="rounded-lg border border-white/10 p-2 text-white lg:hidden"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-[#080A08] px-6 py-6 lg:hidden">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-5">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className="text-sm text-gray-300 hover:text-[#A3FF12]"
              >
                {link.name}
              </a>
            ))}

            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#A3FF12]/50 px-5 py-3 text-sm font-semibold text-[#A3FF12]"
            >
              <Download size={17} />
              View / Download CV
            </a>

            <a
              href="#contact"
              onClick={closeMenu}
              className="inline-flex w-fit items-center gap-2 rounded-full bg-[#A3FF12] px-5 py-3 text-sm font-bold text-black"
            >
              Let's Talk
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
