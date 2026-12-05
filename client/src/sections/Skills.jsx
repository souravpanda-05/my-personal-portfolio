
import { motion } from 'framer-motion'
import {
  Code2,
  Monitor,
  Server,
  Database,
  ShieldCheck,
  Atom,
  Braces,
  Cpu,
  Layers3,
  ArrowUpRight,
  Rocket,
} from 'lucide-react'

const skillGroups = [
  {
    number: '01',
    title: 'Programming Languages',
    description: 'Core programming fundamentals and problem solving.',
    icon: Code2,
    skills: ['JavaScript (ES6+)', 'Python', 'C'],
  },
  {
    number: '02',
    title: 'Frontend Engineering',
    description: 'Building responsive and interactive user interfaces.',
    icon: Monitor,
    skills: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS'],
  },
  {
    number: '03',
    title: 'Backend Engineering',
    description: 'Developing robust server-side applications and APIs.',
    icon: Server,
    skills: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    number: '04',
    title: 'Database & Development Tools',
    description: 'Efficient data management and development workflows.',
    icon: Database,
    skills: ['MySQL', 'MongoDB', 'Git', 'GitHub', 'Postman'],
  },
  {
    number: '05',
    title: 'Computerized System Validation',
    description: 'Supporting compliance with GxP and validation requirements.',
    icon: ShieldCheck,
    skills: [
      'CSV',
      'GxP',
      'IQ / OQ / PQ',
      'URS',
      'VP',
      'SRS',
      '21 CFR Part 11',
      'Validation Lifecycle',
    ],
  },
]

function TechIllustration() {
  return (
    <div className="relative mx-auto h-[300px] w-full max-w-[570px] overflow-hidden sm:h-[350px]">

      {/* Green Ambient Glow */}
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A3FF12]/10 blur-[90px]" />

      {/* Orbit */}
      <div className="absolute left-1/2 top-1/2 h-36 w-[90%] -translate-x-1/2 -translate-y-1/2 rotate-[-12deg] rounded-[50%] border border-[#A3FF12]/30" />

      <div className="absolute left-[8%] top-[10%] h-2 w-2 rounded-full bg-[#A3FF12] shadow-[0_0_15px_#A3FF12]" />

      <div className="absolute right-[10%] top-[20%] h-2 w-2 rounded-full bg-[#A3FF12] shadow-[0_0_15px_#A3FF12]" />

      {/* Floating React Icon */}
      <div className="absolute left-[8%] top-[8%] z-20 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-[#111711]/90 shadow-[0_0_25px_rgba(163,255,18,0.08)] sm:h-20 sm:w-20">
        <Atom size={38} className="text-cyan-400" />
      </div>

      {/* JavaScript */}
      <div className="absolute right-[8%] top-[9%] z-20 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-[#111711]/90 shadow-[0_0_25px_rgba(163,255,18,0.08)] sm:h-20 sm:w-20">
        <Braces size={39} className="text-[#A3FF12]" />
      </div>

      {/* Python */}
      <div className="absolute bottom-[19%] left-[2%] z-20 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-[#111711]/90 sm:h-20 sm:w-20">
        <Cpu size={37} className="text-[#A3FF12]" />
      </div>

      {/* MySQL */}
      <div className="absolute bottom-[16%] right-[3%] z-20 flex h-16 w-16 flex-col items-center justify-center rounded-2xl border border-white/15 bg-[#111711]/90 sm:h-20 sm:w-20">
        <Database size={29} className="text-cyan-400" />
        <span className="mt-1 text-[9px] font-bold text-gray-300">
          MySQL
        </span>
      </div>

      {/* Laptop Screen */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-1/2 top-[47%] z-10 w-[58%] max-w-[310px] -translate-x-1/2 -translate-y-1/2 -rotate-[7deg]"
      >
        <div className="relative flex aspect-[1.48] items-center justify-center overflow-hidden rounded-xl border-2 border-[#A3FF12]/70 bg-gradient-to-br from-[#172017] via-[#080A08] to-black shadow-[0_0_35px_rgba(163,255,18,0.25)]">
          <div className="absolute inset-3 rounded-lg border border-white/5" />

          <Code2
            size={75}
            strokeWidth={1.7}
            className="text-[#A3FF12] drop-shadow-[0_0_20px_rgba(163,255,18,0.8)]"
          />

          <div className="absolute bottom-4 left-5 flex gap-1">
            <span className="h-1 w-5 rounded-full bg-[#A3FF12]/60" />
            <span className="h-1 w-3 rounded-full bg-white/20" />
            <span className="h-1 w-4 rounded-full bg-white/20" />
          </div>
        </div>

        {/* Laptop Base */}
        <div className="mx-auto h-3 w-[112%] -translate-x-[5%] rounded-b-xl border border-white/20 bg-gradient-to-b from-gray-400/50 to-gray-800/80 shadow-xl" />
      </motion.div>

    </div>
  )
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-24 overflow-hidden border-t border-white/10 px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1400px]">

        {/* Top Hero Area */}
        <div className="mb-10 grid items-center gap-5 lg:grid-cols-2">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-6 text-xs font-bold uppercase tracking-[0.3em] text-[#A3FF12] sm:text-sm">
              02 / Technical Expertise
            </p>

            <h2 className="text-5xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-6xl md:text-7xl">
              Skills &
              <span className="block italic text-[#A3FF12]">
                Expertise.
              </span>
            </h2>

            <p className="mt-7 max-w-xl text-sm leading-8 text-gray-400 md:text-base">
              A combination of software engineering technologies,
              databases and Computerized System Validation knowledge.
            </p>

            {/* Expertise Categories */}
            <div className="mt-7 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#A3FF12]/30 bg-[#A3FF12] px-4 py-3 text-xs font-bold text-black">
                <Code2 size={17} />
                Development
              </span>

              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-3 text-xs font-semibold text-white transition hover:border-[#A3FF12]">
                <Database size={17} className="text-[#A3FF12]" />
                Databases
              </span>

              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-3 text-xs font-semibold text-white transition hover:border-[#A3FF12]">
                <ShieldCheck size={17} className="text-[#A3FF12]" />
                Validation
              </span>
            </div>
          </motion.div>

          {/* Right Illustration */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <TechIllustration />
          </motion.div>

        </div>

        {/* Skill Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-12">

          {skillGroups.map((group, index) => {
            const Icon = group.icon

            const cardWidth =
              index < 3
                ? 'xl:col-span-4'
                : index === 3
                  ? 'xl:col-span-5'
                  : 'xl:col-span-7'

            return (
              <motion.article
                key={group.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className={`group relative flex min-h-[245px] flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#131913] via-[#0D110D] to-[#080A08] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#A3FF12]/60 ${cardWidth}`}
              >

                {/* Card Glow */}
                <div className="pointer-events-none absolute -bottom-20 -left-10 h-40 w-40 rounded-full bg-[#A3FF12]/10 blur-[70px] opacity-0 transition duration-500 group-hover:opacity-100" />

                {/* Card Header */}
                <div className="relative flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="text-xl font-extrabold text-[#A3FF12]">
                        {group.number}
                      </span>
                      <span className="h-px w-8 bg-[#A3FF12]/70" />
                    </div>

                    <h3 className="mt-4 max-w-[370px] text-xl font-bold leading-tight text-white md:text-2xl">
                      {group.title}
                    </h3>
                  </div>

                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-[#A3FF12]/[0.06] transition-all duration-300 group-hover:border-[#A3FF12]/50 group-hover:bg-[#A3FF12]/10">
                    <Icon
                      size={32}
                      strokeWidth={1.8}
                      className="text-[#A3FF12]"
                    />
                  </div>
                </div>

                {/* Description */}
                <p className="relative mt-4 max-w-lg text-sm leading-6 text-gray-400">
                  {group.description}
                </p>

                {/* Skill Tags */}
                <div className="relative mt-auto flex flex-wrap gap-2 pt-5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/20 bg-white/[0.025] px-4 py-2 text-xs font-medium text-white transition-all hover:border-[#A3FF12] hover:text-[#A3FF12]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 h-[3px] w-1/3 bg-gradient-to-r from-[#A3FF12] to-transparent transition-all duration-500 group-hover:w-full" />

              </motion.article>
            )
          })}

        </div>

        {/* Bottom Statistics */}
        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3 lg:grid-cols-4 lg:items-center">

          <div className="flex items-center gap-4">
            <Code2 size={30} className="text-[#A3FF12]" />
            <div>
              <p className="text-2xl font-extrabold text-white">05</p>
              <p className="text-xs text-gray-400">Skill Categories</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Layers3 size={30} className="text-[#A3FF12]" />
            <div>
              <p className="text-2xl font-extrabold text-white">03</p>
              <p className="text-xs text-gray-400">Technical Focus Areas</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Rocket size={30} className="text-[#A3FF12]" />
            <div>
              <p className="text-xl font-extrabold text-white">Always</p>
              <p className="text-xs text-gray-400">Learning & Growing</p>
            </div>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-3 rounded-full border border-[#A3FF12] px-6 py-4 text-sm font-bold text-white transition-all hover:bg-[#A3FF12] hover:text-black"
          >
            Let's Build Together
            <ArrowUpRight size={18} />
          </a>

        </div>

      </div>
    </section>
  )
}
