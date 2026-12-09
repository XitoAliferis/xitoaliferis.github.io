"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { FadeIn } from "@/components/motion"
import { SectionHeading } from "@/components/section-heading"

const featured = {
  title: "David R. Cheriton Graduate Scholarship in Computer Science",
  organization: "University of Waterloo",
  year: "2027",
  description: "Waterloo notified me in November 2026 that I had received this $10,000 CAD scholarship for the 2027 award year.",
}

const researchFunding = [
  {
    title: "NSERC Undergraduate Student Research Award",
    year: "2026",
    description: "Supported my summer research on neuromorphic vision with Dr. Roy Eagleson at Western.",
  },
  {
    title: "NSERC Undergraduate Student Research Award",
    year: "2025",
    description: "Supported my work on predictive maintenance for railways with Dr. Yili Tang at Western’s MoTech Group.",
  },
]

const additional = [
  {
    title: "First place, RAS Problem Solving Competition",
    organization: "INFORMS Railway Applications Section",
    year: "Oct 2025",
    description: "Our team won first place for a pipeline that used railway detector data to predict maintenance needs. We presented the work at the INFORMS Annual Meeting in Atlanta.",
  },
  {
    title: "Best .Tech Domain Name",
    organization: "Major League Hacking / Cal Hacks 12.0",
    year: "Oct 2025",
    description: "Our Roominate team received the Major League Hacking prize at Cal Hacks 12.0.",
  },
  {
    title: "UWO In-Course Scholarship (Year IV)",
    organization: "University of Western Ontario",
    year: "Oct 2025",
    description: "I received this scholarship for my third-year academic results as I entered my final year of software engineering.",
  },
  {
    title: "Dean’s Honor List",
    organization: "University of Western Ontario",
    year: "2022–2026",
    description: "Named to the Faculty of Engineering list each academic year from 2022–23 through 2025–26.",
  },
  {
    title: "Dean’s List, Provost’s and President’s Honor Rolls",
    organization: "University of Miami",
    year: "2021–2022",
    description: "I earned Dean’s List and Provost’s Honor Roll in fall 2021 and spring 2022, and President’s Honor Roll in fall 2021.",
  },
]

export function Awards() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  return (
    <section id="awards" className="chapter">
      <div className="fieldbook-shell">
        <FadeIn>
          <SectionHeading index="06" label="Honors" title="Recognition and support" />
        </FadeIn>
        <FadeIn delay={0.08} className="grid gap-5 lg:grid-cols-[1.05fr_.95fr]">
          <article className="relative overflow-hidden border border-signal/60 bg-signal/5 p-6 sm:p-8">
            <p className="mono-label text-signal-bright">Graduate scholarship</p>
            <h3 className="mt-6 text-[clamp(1.45rem,2.5vw,2rem)] font-semibold leading-tight tracking-[-0.055em] text-paper">{featured.title}</h3>
            <p className="mt-3 font-mono text-[0.67rem] uppercase tracking-[0.17em] text-signal-bright">{featured.organization} / {featured.year}</p>
            <p className="mt-6 text-sm leading-7 text-paper-dim sm:text-base">{featured.description}</p>
            <div className="absolute bottom-0 right-0 h-px w-36 bg-signal" />
          </article>
          <div className="border border-rule bg-graphite-soft p-6 sm:p-8">
            <p className="mono-label text-signal-bright">Research funding / NSERC USRA</p>
            <div className="mt-5 space-y-5">
              {researchFunding.map((award) => (
                <article key={award.year} className="border-t border-rule pt-5">
                  <div className="flex justify-between gap-4">
                    <h3 className="text-sm font-semibold text-paper">{award.title}</h3>
                    <span className="font-mono text-[0.68rem] text-signal-bright">{award.year}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-paper-dim">{award.description}</p>
                </article>
              ))}
            </div>
          </div>
        </FadeIn>
        <FadeIn delay={0.13} className="mt-5 border-b border-rule">
          <p className="mono-label border-t border-rule py-5 text-signal-bright">Competitions and academic honors</p>
          {additional.map((award, index) => {
            const open = openIndex === index
            return (
              <article key={award.title} className="border-t border-rule">
                <button type="button" onClick={() => setOpenIndex(open ? null : index)} aria-expanded={open} className="grid w-full gap-2 py-5 text-left md:grid-cols-[minmax(0,1fr)_minmax(0,.75fr)_7rem_1rem] md:items-center md:gap-5">
                  <span className="font-medium text-paper">{award.title}</span>
                  <span className="text-sm text-paper-dim">{award.organization}</span>
                  <span className="font-mono text-[0.67rem] uppercase tracking-[0.15em] text-signal-bright">{award.year}</span>
                  <span className="font-mono text-signal-bright md:text-right" aria-hidden="true">{open ? "-" : "+"}</span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="mb-5 max-w-3xl overflow-hidden border-l border-signal pl-4 text-sm leading-7 text-paper-dim">
                      {award.description}
                    </motion.p>
                  )}
                </AnimatePresence>
              </article>
            )
          })}
        </FadeIn>
      </div>
    </section>
  )
}
