"use client"

import { useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { FadeIn } from "@/components/motion"
import { SectionHeading } from "@/components/section-heading"
import { courseProjects } from "@/lib/course-projects"

const degrees = [
  {
    school: "University of Miami",
    degree: "Undergraduate study in Computer Engineering",
    program: "College of Engineering",
    years: "2021–2022",
    phase: "Transfer study",
    detail: "I transferred to Western after my first year with a 3.95/4.0 GPA. I earned a place on the Dean’s List and the Provost’s Honor Roll both terms, and on the President’s Honor Roll in Fall 2021.",
  },
  {
    school: "University of Western Ontario",
    degree: "Bachelor of Engineering Science with Distinction",
    program: "Software Engineering / Electrical and Computer Engineering",
    years: "Sept. 2022 – June 2026",
    phase: "B.E.Sc. complete",
    detail: "I graduated in June 2026 with a 90.11% average and made the Dean’s Honor List in all four years. My coursework included artificial intelligence, human–computer interface design, algorithms and data structures, and microprocessors.",
  },
  {
    school: "University of Waterloo",
    degree: "Master of Mathematics in Computer Science",
    program: "David R. Cheriton School of Computer Science",
    years: "Sept. 2026 – present",
    phase: "MMath in progress",
    detail: "I’m pursuing a full-time thesis under Professor Robin Cohen’s supervision. I expect to finish in August 2028.",
  },
]

export function Education() {
  const [openIndex, setOpenIndex] = useState<number | null>(2)
  const reduceMotion = useReducedMotion()
  return (
    <section id="education" className="chapter">
      <div className="fieldbook-shell">
        <FadeIn>
          <SectionHeading index="02" label="Education" title="Courses and degrees" />
        </FadeIn>
        <section id="coursework" aria-labelledby="coursework-title" className="mb-12">
          <h3 id="coursework-title" className="mb-5 text-xl font-semibold tracking-tight text-paper">
            Fall 2026 coursework <span className="font-normal text-paper-dim">/ Waterloo</span>
          </h3>
          <ul className="border-b border-rule">
            {courseProjects.map((project) => (
              <li key={project.code} className="grid gap-2 border-t border-rule py-5 sm:grid-cols-[5rem_1fr] sm:gap-x-5 lg:grid-cols-[5rem_minmax(13rem,.65fr)_1fr]">
                <span className="font-mono text-sm text-signal-bright">{project.code}</span>
                <h4 className="font-semibold leading-6 text-paper">{project.course}</h4>
                <p className="max-w-prose text-sm leading-6 text-paper-dim sm:col-start-2 lg:col-start-3">
                  {project.courseSummary}{" "}
                  <a href={`#${project.id}`} className="text-paper underline decoration-signal underline-offset-4 hover:text-signal-bright">
                    Project<span className="sr-only"> for {project.code}</span>
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </section>
        <FadeIn delay={0.08}>
          <div className="mb-8 hidden items-center px-8 md:flex" aria-hidden="true">
            <div className="h-[2px] flex-1 bg-signal-dim" /><div className="h-3 w-3 bg-signal" />
            <div className="h-[2px] flex-1 bg-signal" /><div className="h-3 w-3 bg-signal" />
            <div className="h-[2px] flex-1 bg-signal" /><div className="h-4 w-4 border-2 border-signal bg-graphite" />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {degrees.map((degree, index) => {
              const open = openIndex === index
              const current = index === degrees.length - 1
              return (
                <article key={degree.school} className={`relative border p-5 transition-colors ${current ? "border-signal/60 bg-signal/5" : "border-rule bg-graphite-soft"}`}>
                  <div className="mb-5 flex justify-between font-mono text-[0.64rem] uppercase tracking-[0.17em]">
                    <span className="text-signal-bright">0{index + 1} / {degree.phase}</span>
                  </div>
                  <p className="font-mono text-[0.67rem] uppercase tracking-[0.14em] text-paper-dim">{degree.years}</p>
                  <h3 className="mt-4 text-xl font-semibold tracking-[-0.05em] text-paper">{degree.school}</h3>
                  <p className="mt-3 min-h-[3rem] text-sm leading-6 text-paper-dim">{degree.degree}<br />{degree.program}</p>
                  <button type="button" onClick={() => setOpenIndex(open ? null : index)} aria-expanded={open} className="mt-5 flex w-full justify-between border-t border-rule pt-4 font-mono text-[0.66rem] uppercase tracking-[0.16em] text-paper-dim hover:text-paper">
                    <span>{open ? "Hide details" : "Show details"}<span className="sr-only"> for {degree.school}</span></span><span aria-hidden="true" className="text-signal-bright">{open ? "−" : "+"}</span>
                  </button>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={reduceMotion ? { duration: 0 } : undefined} className="mt-4 overflow-hidden border-l border-signal pl-4 text-sm leading-7 text-paper-dim">
                        {degree.detail}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </article>
              )
            })}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
