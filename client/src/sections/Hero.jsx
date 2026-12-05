
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  Code2,
  Database,
  ShieldCheck,
  Terminal,
  Layers3,
  Sparkles,
} from 'lucide-react'

const techStack = [
  { name: 'React.js', icon: Code2 },
  { name: 'Node.js', icon: Terminal },
  { name: 'MySQL', icon: Database },
  { name: 'CSV / GxP', icon: ShieldCheck },
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden border-b border-white/10 px-6 pb-10 pt-28"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -right-40 top-10 h-[450px] w-[450px] rounded-full bg-[#A3FF12]/[0.06] blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-72 w-72 rounded-full bg-[#A3FF12]/[0.04] blur-[100px]" />

      <div className="relative mx-auto grid w-full max-w-[1200px] grid-cols-1 items-stretch gap-12 lg:min-h-[590px] lg:grid-cols-2 lg:gap-14">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center"
        >
          <div className="mb-6 inline-flex w-fit items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-[#A3FF12] shadow-[0_0_12px_#A3FF12]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-300">
              Welcome to my portfolio
            </span>
          </div>

          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#A3FF12] sm:text-sm">
            Hello, I'm Sourav Kumar Panda
          </p>

          <h1 className="text-5xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl">
            CODE.
            <br />
            CREATE.
            <br />
            <span className="text-[#A3FF12]">
              VALIDATE.
            </span>
          </h1>

          <p className="mt-6 max-w-[520px] text-sm leading-7 text-gray-400 md:text-base">
            I build responsive web applications and contribute
            to reliable, compliant computerized systems through
            technology, creativity and precision.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-gray-300">
            <span>Full-Stack Developer</span>
            <span className="text-[#A3FF12]">/</span>
            <span>CSV Validation Analyst</span>
          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-3 rounded-full bg-[#A3FF12] px-6 py-3.5 text-sm font-bold text-black transition-all duration-300 hover:bg-[#C2FF66] hover:shadow-[0_0_25px_rgba(163,255,18,0.25)]"
            >
              Explore Projects
              <ArrowUpRight size={18} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#A3FF12] hover:text-[#A3FF12]"
            >
              Let's Connect
              <ArrowUpRight size={17} />
            </a>
          </div>

          {/* Focus Areas */}
          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs">
            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500">
              Focused On
            </span>
            <span className="h-px w-6 bg-white/20" />
            <span className="text-gray-400">Development</span>
            <span className="text-gray-400">Technology</span>
            <span className="text-gray-400">Quality</span>
          </div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="flex items-center justify-center"
        >
          <div className="relative w-full max-w-[510px]">

            {/* Ambient Glow */}
            <div className="pointer-events-none absolute inset-10 rounded-full bg-[#A3FF12]/10 blur-[90px]" />

            {/* Developer Card */}
            <div className="relative rounded-[25px] border border-[#A3FF12]/25 bg-gradient-to-br from-[#182018] via-[#0D110D] to-[#080A08] p-5 shadow-[0_0_40px_rgba(163,255,18,0.07)] sm:p-6">

              {/* Card Header */}
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#A3FF12]/10">
                    <Terminal size={21} className="text-[#A3FF12]" />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-white">
                      Developer Profile
                    </p>
                    <p className="mt-1 text-[10px] text-gray-500">
                      Technology & Innovation
                    </p>
                  </div>
                </div>

                <Sparkles size={21} className="text-[#A3FF12]" />
              </div>

              {/* Code Window */}
              <div className="rounded-2xl border border-white/10 bg-[#070907] p-5">
                <div className="mb-5 flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#A3FF12]/80" />
                  <span className="ml-auto text-[10px] text-gray-600">
                    sourav.js
                  </span>
                </div>

                <div className="space-y-3 font-mono text-[11px] leading-relaxed sm:text-xs">
                  <p>
                    <span className="text-purple-400">const</span>
                    <span className="text-white"> developer </span>
                    <span className="text-gray-400">= {'{'}</span>
                  </p>

                  <p className="pl-4">
                    <span className="text-cyan-400">name</span>
                    <span className="text-gray-400">: </span>
                    <span className="text-[#A3FF12]">'Sourav Panda'</span>,
                  </p>

                  <p className="pl-4">
                    <span className="text-cyan-400">role</span>
                    <span className="text-gray-400">: </span>
                    <span className="text-[#A3FF12]">'Full-Stack Developer'</span>,
                  </p>

                  <p className="pl-4">
                    <span className="text-cyan-400">stack</span>
                    <span className="text-gray-400">: [</span>
                  </p>

                  <p className="pl-8 text-[#A3FF12]">
                    'React.js', 'Node.js', 'MySQL'
                  </p>

                  <p className="pl-4 text-gray-400">],</p>

                  <p className="pl-4">
                    <span className="text-cyan-400">mindset</span>
                    <span className="text-gray-400">: </span>
                    <span className="text-[#A3FF12]">
                      'Always Learning'
                    </span>
                  </p>

                  <p className="text-gray-400">{'};'}</p>
                </div>
              </div>

              {/* Technology Cards */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                {techStack.map((item) => {
                  const Icon = item.icon

                  return (
                    <div
                      key={item.name}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-4 transition-colors hover:border-[#A3FF12]/40"
                    >
                      <Icon size={19} className="text-[#A3FF12]" />
                      <span className="text-xs font-semibold text-gray-300">
                        {item.name}
                      </span>
                    </div>
                  )
                })}
              </div>

              {/* Card Footer */}
              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5">
                <div className="flex items-center gap-2">
                  <Layers3 size={17} className="text-[#A3FF12]" />
                  <span className="text-[9px] uppercase tracking-[0.15em] text-gray-500">
                    Build / Create / Validate
                  </span>
                </div>

                <Code2 size={20} className="text-[#A3FF12]" />
              </div>

            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
