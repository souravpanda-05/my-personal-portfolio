
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  KeyRound,
  QrCode,
  ShoppingBag,
  Boxes,
  CloudSun,
  UsersRound,
  Calculator,
  UserRound,
} from 'lucide-react'

const projects = [
  {
    number: '01',
    title: 'Login Credential',
    category: 'Frontend Development',
    description:
      'A responsive login interface with structured form elements and a clean, user-focused experience.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    icon: KeyRound,
    visual: 'login',
    featured: true,
  },
  {
    number: '02',
    title: 'QR Code Generator',
    category: 'Web Application',
    description:
      'A QR code generation application built using vanilla JavaScript with a responsive user interface.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    icon: QrCode,
    visual: 'qr',
    featured: true,
  },
  {
    number: '03',
    title: 'E-Commerce Website',
    category: 'Full-Stack Development',
    description:
      'A full-stack shopping application combining modern frontend interfaces with backend functionality.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    icon: ShoppingBag,
    visual: 'commerce',
  },
  {
    number: '04',
    title: 'Employee Management System',
    category: 'Full-Stack Development',
    description:
      'An application designed to organize employee records and support structured management workflows.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL'],
    icon: UsersRound,
    visual: 'employee',
    status: 'In Progress',
  },
  {
    number: '05',
    title: 'Inventory Management',
    category: 'Database Application',
    description:
      'An inventory application focused on product records and organized database management.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'MySQL'],
    icon: Boxes,
    visual: 'inventory',
  },
  {
    number: '06',
    title: 'Weather Forecast App',
    category: 'Frontend Development',
    description:
      'A responsive weather application interface designed to present weather information clearly.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    icon: CloudSun,
    visual: 'weather',
  },
  {
    number: '07',
    title: 'Calculator App',
    category: 'Frontend Development',
    description:
      'A responsive calculator application with a clean interface and interactive calculation controls.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    icon: Calculator,
    visual: 'calculator',
  },
  {
    number: '08',
    title: 'Signup Interface',
    category: 'Frontend Development',
    description:
      'A registration interface designed with structured form fields and responsive styling.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    icon: UserRound,
    visual: 'signup',
  },
]

const qrPattern = [
  '11101011111',
  '10101010001',
  '11101011101',
  '00011000100',
  '11010110110',
  '00111001001',
  '11100111101',
  '10010100011',
  '11100111111',
  '10101010001',
  '11101111101',
]

function ProjectVisual({ type }) {
  switch (type) {
    case 'login':
      return (
        <div className="flex h-full items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(163,255,18,0.12),transparent_70%)] p-4">
          <div className="w-full max-w-[270px] rounded-2xl border border-white/10 bg-[#111711] p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <KeyRound size={21} className="text-[#A3FF12]" />
              <span className="text-[9px] tracking-[0.2em] text-gray-500">
                SECURE ACCESS
              </span>
            </div>
            <p className="text-lg font-bold text-white">
              Welcome back.
            </p>
            <p className="mt-1 text-[10px] text-gray-500">
              Sign in to continue
            </p>
            <div className="mt-5 space-y-3">
              <div className="rounded-lg border border-white/10 bg-[#080A08] px-3 py-3 text-[10px] text-gray-500">
                Email address
              </div>
              <div className="rounded-lg border border-white/10 bg-[#080A08] px-3 py-3 text-[10px] text-gray-500">
                Password
              </div>
              <div className="rounded-lg bg-[#A3FF12] py-3 text-center text-[10px] font-bold text-black">
                SIGN IN
              </div>
            </div>
          </div>
        </div>
      )

    case 'qr':
      return (
        <div className="flex h-full items-center justify-center gap-5 bg-[radial-gradient(ellipse_at_center,rgba(163,255,18,0.12),transparent_70%)] p-4">
          <div className="rounded-2xl bg-[#F1F3EB] p-3 shadow-2xl">
            <div className="grid grid-cols-[repeat(11,minmax(0,1fr))] gap-[3px]">
              {qrPattern.map((line, rowIndex) =>
                line.split('').map((cell, colIndex) => (
                  <span
                    key={`${rowIndex}-${colIndex}`}
                    className={`h-3 w-3 rounded-[1px] ${
                      cell === '1'
                        ? 'bg-[#111711]'
                        : 'bg-transparent'
                    }`}
                  />
                ))
              )}
            </div>
          </div>
          <div className="hidden sm:block">
            <QrCode size={36} className="text-[#A3FF12]" />
            <p className="mt-4 text-sm font-semibold text-white">
              Scan. Connect.
            </p>
            <p className="mt-1 text-xs text-gray-500">
              Generate QR codes
            </p>
          </div>
        </div>
      )

    case 'commerce':
      return (
        <div className="flex h-full flex-col justify-center bg-[radial-gradient(ellipse_at_center,rgba(163,255,18,0.09),transparent_75%)] p-5">
          <div className="mb-5 flex items-center justify-between">
            <span className="text-xs font-bold tracking-widest text-white">
              STORE<span className="text-[#A3FF12]">.</span>
            </span>
            <ShoppingBag size={18} className="text-[#A3FF12]" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {['01', '02', '03'].map((item, index) => (
              <div
                key={item}
                className="rounded-xl border border-white/10 bg-[#111711] p-2"
              >
                <div
                  className={`h-20 rounded-lg ${
                    index === 0
                      ? 'bg-[#687B53]'
                      : index === 1
                        ? 'bg-[#60636C]'
                        : 'bg-[#8A765E]'
                  }`}
                />
                <div className="mt-3 h-1.5 w-4/5 rounded-full bg-white/30" />
                <div className="mt-2 h-1.5 w-2/5 rounded-full bg-[#A3FF12]" />
              </div>
            ))}
          </div>
        </div>
      )

    case 'employee':
      return (
        <div className="flex h-full items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(163,255,18,0.09),transparent_75%)] p-5">
          <div className="w-full max-w-sm rounded-xl border border-white/10 bg-[#111711] p-4">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-xs font-semibold text-white">
                Team Overview
              </span>
              <UsersRound size={18} className="text-[#A3FF12]" />
            </div>
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="mb-3 flex items-center gap-3 rounded-lg bg-white/[0.03] p-3"
              >
                <div className="h-8 w-8 rounded-full bg-[#A3FF12]/20" />
                <div className="flex-1">
                  <div className="h-2 w-24 rounded-full bg-white/30" />
                  <div className="mt-2 h-1.5 w-16 rounded-full bg-white/10" />
                </div>
                <div className="h-2 w-10 rounded-full bg-[#A3FF12]/50" />
              </div>
            ))}
          </div>
        </div>
      )

    case 'inventory':
      return (
        <div className="flex h-full items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(163,255,18,0.09),transparent_75%)] p-5">
          <div className="w-full max-w-sm rounded-xl border border-white/10 bg-[#111711] p-4">
            <div className="mb-5 flex items-center justify-between">
              <span className="text-xs font-semibold text-white">
                Inventory Overview
              </span>
              <Boxes size={18} className="text-[#A3FF12]" />
            </div>
            <div className="mb-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-white/[0.04] p-3">
                <p className="text-[9px] text-gray-500">
                  PRODUCT RECORDS
                </p>
                <div className="mt-3 h-2 w-16 rounded-full bg-[#A3FF12]/60" />
              </div>
              <div className="rounded-lg bg-white/[0.04] p-3">
                <p className="text-[9px] text-gray-500">
                  CATEGORIES
                </p>
                <div className="mt-3 h-2 w-12 rounded-full bg-white/30" />
              </div>
            </div>
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="mb-3 flex items-center justify-between border-b border-white/5 pb-2"
              >
                <div className="h-2 w-24 rounded-full bg-white/20" />
                <div className="h-2 w-10 rounded-full bg-[#A3FF12]/50" />
              </div>
            ))}
          </div>
        </div>
      )

    case 'calculator':
      return (
        <div className="flex h-full items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(163,255,18,0.12),transparent_70%)] p-4">
          <div className="w-64 rounded-2xl border border-white/10 bg-[#111711] p-4 shadow-2xl">
            <div className="mb-4 rounded-lg bg-[#080A08] p-4 text-right">
              <p className="text-xs text-gray-500">
                CALCULATION
              </p>
              <p className="mt-2 text-3xl font-bold text-white">
                12,480
              </p>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[
                'AC', '±', '%', '÷',
                '7', '8', '9', '×',
                '4', '5', '6', '−',
                '1', '2', '3', '+',
                '0', '.', '⌫', '=',
              ].map((item) => (
                <div
                  key={item}
                  className={`flex h-10 items-center justify-center rounded-lg text-sm font-semibold ${
                    ['÷', '×', '−', '+', '='].includes(item)
                      ? 'bg-[#A3FF12] text-black'
                      : 'bg-white/[0.06] text-white'
                  }`}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      )

    case 'signup':
      return (
        <div className="flex h-full items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(163,255,18,0.12),transparent_70%)] p-4">
          <div className="w-full max-w-[270px] rounded-2xl border border-white/10 bg-[#111711] p-6">
            <UserRound size={25} className="text-[#A3FF12]" />
            <h4 className="mt-4 text-xl font-bold text-white">
              Create Account
            </h4>
            <p className="mt-1 text-xs text-gray-500">
              Join and get started
            </p>
            <div className="mt-5 space-y-3">
              {['Full Name', 'Email Address', 'Password'].map((field) => (
                <div
                  key={field}
                  className="rounded-lg border border-white/10 bg-[#080A08] px-3 py-3 text-[10px] text-gray-500"
                >
                  {field}
                </div>
              ))}
              <div className="rounded-lg bg-[#A3FF12] py-3 text-center text-[10px] font-bold text-black">
                CREATE ACCOUNT
              </div>
            </div>
          </div>
        </div>
      )

    case 'weather':
    default:
      return (
        <div className="flex h-full items-center justify-center bg-[radial-gradient(ellipse_at_center,rgba(163,255,18,0.13),transparent_70%)]">
          <div className="text-center">
            <CloudSun
              size={76}
              strokeWidth={1.2}
              className="mx-auto text-[#A3FF12]"
            />
            <p className="mt-4 text-5xl font-light tracking-tight text-white">
              24°
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-gray-500">
              Weather Overview
            </p>
          </div>
        </div>
      )
  }
}

function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 border-t border-white/10 px-6 py-28 md:py-36"
    >
      <div className="mx-auto max-w-[1200px]">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 text-center md:mb-20"
        >
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.35em] text-[#A3FF12]">
            04 / The Portfolio Collection
          </p>

          <h2 className="text-5xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl">
            Selected
            <span className="block text-[#A3FF12]">
              Works.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-gray-400 md:text-base">
            A collection of ideas, experiments and applications
            shaped through code, creativity and continuous learning.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4 text-[10px] font-medium uppercase tracking-[0.25em] text-gray-500">
            <span>Development</span>
            <span className="h-1 w-1 rounded-full bg-[#A3FF12]" />
            <span>Design</span>
            <span className="h-1 w-1 rounded-full bg-[#A3FF12]" />
            <span>Innovation</span>
          </div>
        </motion.div>

        {/* Equal Size Project Grid */}
        <div className="grid auto-rows-fr grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">

          {projects.map((project, index) => {
            const Icon = project.icon

            return (
              <motion.article
                key={project.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group flex h-full min-h-[650px] flex-col overflow-hidden rounded-[24px] border border-white/10 bg-[#101410] p-5 transition-all duration-500 hover:-translate-y-1 hover:border-[#A3FF12]/40"
              >

                {/* Equal Height Preview */}
                <div className="relative h-[230px] shrink-0 overflow-hidden rounded-[17px] border border-white/[0.06] bg-[#080A08] md:h-[240px]">
                  <ProjectVisual type={project.visual} />

                  <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-white/10 bg-[#080A08]/80 px-3 py-1.5 backdrop-blur-md">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A3FF12]" />
                    <span className="text-[9px] font-semibold uppercase tracking-[0.12em] text-gray-300">
                      {project.featured
                        ? 'Featured Project'
                        : project.category}
                    </span>
                  </div>

                  <span className="absolute bottom-4 right-4 text-xs font-medium tracking-[0.2em] text-white/30">
                    / {project.number}
                  </span>
                </div>

                {/* Equal Structure Content */}
                <div className="flex flex-1 flex-col px-2 pb-3 pt-7">

                  <div className="flex min-h-[25px] flex-wrap items-center justify-between gap-2">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A3FF12]">
                      {project.category}
                    </p>

                    {project.status && (
                      <span className="rounded-full border border-[#A3FF12]/20 px-3 py-1 text-[9px] uppercase tracking-wider text-[#A3FF12]">
                        {project.status}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 min-h-[56px] text-xl font-bold leading-snug tracking-tight text-white transition-colors duration-300 group-hover:text-[#A3FF12]">
                    {project.title}
                  </h3>

                  <p className="mt-3 min-h-[84px] text-sm leading-7 text-gray-400">
                    {project.description}
                  </p>

                  {/* Technology Tags */}
                  <div className="mt-5 flex min-h-[64px] flex-wrap content-start gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="h-fit rounded-full border border-white/10 bg-white/[0.02] px-3 py-2 text-[10px] font-medium text-gray-300 transition-colors md:text-xs"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* Footer aligned at bottom */}
                  <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5">
                    <div className="flex items-center gap-2">
                      <Icon size={16} className="text-[#A3FF12]" />
                      <span className="text-[10px] uppercase tracking-[0.12em] text-gray-500">
                        Project {project.number}
                      </span>
                    </div>

                    <a
                      href="https://github.com/souravpanda-05"
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Explore ${project.title} on GitHub`}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-white transition-colors hover:text-[#A3FF12]"
                    >
                      Explore
                      <ArrowUpRight
                        size={16}
                        className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                      />
                    </a>
                  </div>

                </div>
              </motion.article>
            )
          })}

        </div>

        {/* Gallery Footer */}
        <div className="mt-16 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
            More ideas. More possibilities.
          </p>

          <a
            href="https://github.com/souravpanda-05"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-[#A3FF12]/30 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#A3FF12] transition-all hover:bg-[#A3FF12] hover:text-black"
          >
            Explore GitHub
            <ArrowUpRight size={16} />
          </a>
        </div>

      </div>
    </section>
  )
}
export default Projects
