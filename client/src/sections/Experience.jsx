
import { motion } from 'framer-motion'
import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  ArrowUpRight,
} from 'lucide-react'

const experiences = [
  {
    number: '01',
    company: 'Web Bocket',
    role: 'MERN Stack Developer Intern',
    location: 'Bhubaneswar, Odisha',
    duration: 'Dec 2024 – Jun 2025',
    type: 'Internship',
    description:
      'Contributed to full-stack web application development using the MERN stack, working across frontend interfaces and backend functionality.',
    responsibilities: [
      'Developed responsive web interfaces using React.js, HTML and CSS.',
      'Built RESTful APIs using Node.js and Express.js.',
      'Worked with MongoDB for database operations.',
      'Performed debugging and application testing.',
    ],
    technologies: ['JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB'],
  },
  {
    number: '02',
    company: 'M/s Arizona Automation and Technology',
    role: 'CSV Associate Project Engineer',
    location: 'Ahmedabad, Gujarat',
    duration: 'Jun 2025 – Mar 2026',
    type: 'Full-time',
    description:
      'Supported computerized system validation activities in accordance with GxP requirements and applicable compliance practices.',
    responsibilities: [
      'Prepared, reviewed and maintained IQ, OQ and PQ documentation.',
      'Supported computerized system validation lifecycle activities.',
      'Worked on validation documentation and compliance requirements.',
      'Supported documentation related to 21 CFR Part 11.',
    ],
    technologies: ['CSV', 'GxP', 'IQ / OQ / PQ', '21 CFR Part 11'],
  },
  {
    number: '03',
    company: 'Integral Solutions',
    role: 'Computerized System Validation',
    location: 'India',
    duration: 'Oct 2026 – Present',
    type: 'Current Role',
    description:
      'Working in computerized system validation, with a focus on GxP documentation and validation-related activities.',
    responsibilities: [
      'Working on GxP documentation for computerized systems.',
      'Preparing and reviewing validation-related documents.',
      'Coordinating document discussions and review feedback.',
    ],
    technologies: ['CSV', 'GxP', 'Validation Documentation'],
  },
]

export default function Experience() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 border-t border-white/10 px-6 py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1200px]">

        {/* Section Header */}
        <div className="mb-16">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-[#A3FF12]">
            03 / Career Journey
          </p>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 className="text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
              Professional
              <br />
              <span className="text-[#A3FF12]">Experience.</span>
            </h2>

            <p className="max-w-md text-sm leading-8 text-gray-400 md:text-base">
              Experience across software development,
              computerized system validation and
              technology-driven environments.
            </p>
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="relative">

          {/* Timeline Line */}
          <div className="absolute bottom-6 left-[19px] top-6 w-px bg-gradient-to-b from-[#A3FF12]/70 via-white/20 to-transparent md:left-[27px]" />

          <div className="space-y-10 md:space-y-12">

            {experiences.map((item, index) => (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative pl-14 md:pl-20"
              >

                {/* Timeline Marker */}
                <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-[#A3FF12]/40 bg-[#080A08] shadow-[0_0_18px_rgba(163,255,18,0.08)] md:h-14 md:w-14">
                  <BriefcaseBusiness
                    size={19}
                    className="text-[#A3FF12]"
                  />
                </div>

                {/* Experience Card */}
                <div className="group rounded-2xl border border-white/10 bg-[#111411] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#A3FF12]/40 md:p-9">

                  {/* Card Top */}
                  <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A3FF12]">
                      EXPERIENCE / {item.number}
                    </span>

                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-gray-400">
                      {item.type}
                    </span>
                  </div>

                  {/* Role and Company */}
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    <div>
                      <h3 className="text-xl font-bold leading-snug text-white transition-colors group-hover:text-[#A3FF12] md:text-2xl">
                        {item.company}
                      </h3>

                      <p className="mt-2 text-sm font-medium text-gray-300 md:text-base">
                        {item.role}
                      </p>
                    </div>

                    <div className="flex flex-col gap-3 text-xs text-gray-400 sm:flex-row sm:flex-wrap lg:flex-col">
                      <span className="flex items-center gap-2">
                        <CalendarDays
                          size={15}
                          className="text-[#A3FF12]"
                        />
                        {item.duration}
                      </span>

                      <span className="flex items-center gap-2">
                        <MapPin
                          size={15}
                          className="text-[#A3FF12]"
                        />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-7 max-w-3xl text-sm leading-8 text-gray-400">
                    {item.description}
                  </p>

                  {/* Responsibilities */}
                  <div className="mt-8">
                    <h4 className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-gray-300">
                      Key Responsibilities
                    </h4>

                    <div className="grid gap-4 md:grid-cols-2">
                      {item.responsibilities.map((task) => (
                        <div
                          key={task}
                          className="flex gap-3 text-sm leading-7 text-gray-400"
                        >
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A3FF12]" />
                          {task}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mt-9 border-t border-white/10 pt-6">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
                      Technologies & Expertise
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-full border border-white/10 px-3 py-2 text-xs text-gray-300 transition hover:border-[#A3FF12]/40 hover:text-[#A3FF12]"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex justify-end">
                    <ArrowUpRight
                      size={19}
                      className="text-gray-600 transition group-hover:text-[#A3FF12]"
                    />
                  </div>

                </div>
              </motion.article>
            ))}

          </div>
        </div>

      </div>
    </section>
  )
}
