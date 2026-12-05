
import { motion } from 'framer-motion'
import {
  Code2,
  Zap,
  GraduationCap,
  BriefcaseBusiness,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
} from 'lucide-react'

const highlights = [
  {
    icon: Code2,
    title: 'Developer',
  },
  {
    icon: Zap,
    title: 'Problem Solver',
  },
  {
    icon: GraduationCap,
    title: 'Lifelong Learner',
  },
]

export default function About() {
  return (
    <section
      id="about"
      className="scroll-mt-24 overflow-hidden border-t border-white/10 px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1200px]">

        <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">

         
{/* LEFT: POSTER STYLE PROFILE */}
<motion.div
  initial={{ opacity: 0, x: -35 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.8 }}
  className="relative mx-auto w-full max-w-[410px] px-3 py-5"
>
  {/* Ambient Neon Glow */}
  <div className="absolute inset-8 rounded-full bg-[#A3FF12]/15 blur-[80px]" />

  {/* Orbit Ring */}
  <div className="absolute left-1/2 top-1/2 aspect-square w-[112%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#A3FF12]/20" />

  <div className="absolute left-1/2 top-1/2 aspect-square w-[125%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/10" />

  {/* Decorative Frame */}
  <div className="absolute inset-2 rotate-[-5deg] rounded-[30px] border border-[#A3FF12]/50" />

  {/* Portrait Container */}
  <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-[#A3FF12]/30 bg-[#111711] shadow-[0_0_35px_rgba(163,255,18,0.12)]">

    <img
      src="/images/sourav-profile.png"
      alt="Sourav Kumar Panda"
      className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
    />

    {/* Dark Poster Overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-[#080A08] via-transparent to-[#080A08]/10" />

    {/* Top Label */}
    <div className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/40 px-4 py-2 backdrop-blur-md">
      <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#A3FF12]">
        Creative Mind / 2026
      </span>
    </div>

    {/* Bottom Branding */}
    <div className="absolute bottom-6 left-6">
      <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#A3FF12]">
        The Developer
      </p>
      <h3 className="mt-2 text-3xl font-extrabold tracking-wider text-white">
        SOURAV<span className="text-[#A3FF12]">.</span>
      </h3>
      <p className="mt-1 text-xs tracking-widest text-gray-300">
        BUILD. CREATE. INNOVATE.
      </p>
    </div>
  </div>

  {/* Floating Decorative Elements */}
  <div className="absolute -right-1 top-[17%] flex h-14 w-14 items-center justify-center rounded-2xl border border-[#A3FF12]/40 bg-[#111711]/90 shadow-[0_0_25px_rgba(163,255,18,0.12)]">
    <Sparkles size={24} className="text-[#A3FF12]" />
  </div>

  <div className="absolute -left-1 bottom-[20%] flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-[#111711]">
    <Code2 size={21} className="text-[#A3FF12]" />
  </div>

  {/* Portrait Caption */}
  <div className="relative mt-7 flex items-center justify-between px-2">
    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gray-500">
      Based in India
    </p>

    <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A3FF12]">
      <span className="h-2 w-2 rounded-full bg-[#A3FF12]" />
      Portfolio / 2026
    </span>
  </div>
</motion.div>


          {/* RIGHT: ABOUT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            {/* Section Label */}
            <p className="mb-6 flex items-center gap-4 text-xs font-bold uppercase tracking-[0.3em] text-[#A3FF12]">
              01 / About Me
              <span className="h-px w-20 bg-[#A3FF12]/50" />
            </p>

            {/* Main Heading */}
            <h2 className="text-5xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl">
              Who Am
              <span className="ml-3 italic text-[#A3FF12]">
                I?
              </span>
            </h2>

            {/* Introduction */}
            <h3 className="mt-8 text-2xl font-medium text-gray-300 md:text-3xl">
              Hello! I'm
              <span className="ml-2 font-bold text-[#A3FF12]">
                Sourav.
              </span>
            </h3>

            <p className="mt-6 text-sm leading-8 text-gray-400 md:text-base">
              I'm a Computer Science graduate with hands-on
              experience in MERN stack development and
              computerized system validation.
            </p>

            <p className="mt-5 text-sm leading-8 text-gray-400 md:text-base">
              I enjoy building modern web applications,
              exploring new technologies and solving practical
              problems. My experience across software development
              and GxP validation helps me bring both technical
              development and quality-focused thinking to my work.
            </p>

            <p className="mt-5 text-sm leading-8 text-gray-400 md:text-base">
              Currently, I'm focused on strengthening my
              full-stack development skills and growing as
              a software developer.
            </p>

            {/* Identity Tags */}
            <div className="mt-8 flex flex-wrap gap-3">
              {highlights.map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.title}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-3 text-xs font-semibold text-white transition-all duration-300 hover:border-[#A3FF12] hover:bg-[#A3FF12]/5"
                  >
                    <Icon size={17} className="text-[#A3FF12]" />
                    {item.title}
                  </div>
                )
              })}
            </div>

            {/* Statistics */}
            <div className="mt-9 grid grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-gradient-to-br from-[#151B13] to-[#0B0E0B] px-3 py-7 sm:px-5">

              <div className="px-2 text-center">
                <Code2 size={25} className="mx-auto text-[#A3FF12]" />
                <p className="mt-3 text-2xl font-extrabold text-white">
                  08
                </p>
                <p className="mt-1 text-[10px] text-gray-400 sm:text-xs">
                  Projects Showcased
                </p>
              </div>

              <div className="px-2 text-center">
                <BriefcaseBusiness size={25} className="mx-auto text-[#A3FF12]" />
                <p className="mt-3 text-2xl font-extrabold text-white">
                  03
                </p>
                <p className="mt-1 text-[10px] text-gray-400 sm:text-xs">
                  Career Stages
                </p>
              </div>

              <div className="px-2 text-center">
                <ShieldCheck size={25} className="mx-auto text-[#A3FF12]" />
                <p className="mt-3 text-xl font-extrabold text-white">
                  Always
                </p>
                <p className="mt-1 text-[10px] text-gray-400 sm:text-xs">
                  Learning Mindset
                </p>
              </div>

            </div>

            {/* Connect Button */}
            <div className="mt-8 flex flex-wrap items-center gap-5">

              <a
                href="#contact"
                className="inline-flex items-center gap-3 rounded-full border border-[#A3FF12] px-7 py-4 text-sm font-bold text-[#A3FF12] transition-all duration-300 hover:bg-[#A3FF12] hover:text-black hover:shadow-[0_0_25px_rgba(163,255,18,0.2)]"
              >
                Let's Connect
                <ArrowUpRight size={19} />
              </a>

              <a
                href="https://github.com/souravpanda-05"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-gray-400 transition hover:text-[#A3FF12]"
              >
                GitHub Profile
                <ArrowUpRight size={16} />
              </a>

            </div>

          </motion.div>

        </div>

        {/* Quote Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-24 overflow-hidden rounded-2xl border border-[#A3FF12]/30 bg-gradient-to-r from-[#111811] via-[#0D120D] to-[#111811] px-7 py-8 md:px-12 md:py-10"
        >
          <div className="absolute -right-12 -top-20 h-48 w-48 rounded-full bg-[#A3FF12]/10 blur-[70px]" />

          <div className="relative flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#A3FF12]">
                My Philosophy
              </p>

              <h3 className="mt-3 text-xl font-bold text-white md:text-3xl">
                Dream Big. Code Bigger.
              </h3>
            </div>

            <Code2
              size={45}
              className="shrink-0 text-[#A3FF12]"
            />
          </div>
        </motion.div>

      </div>
    </section>
  )
}
