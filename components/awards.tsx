"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { FadeIn } from "@/components/motion"
import { SectionHeading } from "@/components/section-heading"

const featured = {
  title: "David R. Cheriton Graduate Scholarship in Computer Science",
  organization: "University of Waterloo",
  year: "2027",
  amount: "CAD $10,000",
  description: "Waterloo selected me in November 2026, during the first term of my MMath in computer science.",
  source: {
    label: "Waterloo scholarship details",
    href: "https://uwaterloo.ca/computer-science/current-graduate-students/funding-and-awards/david-r-cheriton-graduate-scholarship",
  },
}

const researchFunding = [
  {
    title: "Neuromorphic vision",
    year: "2026",
    total: "CAD $9,856",
    description: "For my summer research with Dr. Roy Eagleson, NSERC provided $6,000 and my supervisor at Western contributed $3,856.",
    record: "https://search.open.canada.ca/grants/record/nserc-crsng%2C110_2026_2027_Q2_1952%2Ccurrent",
  },
  {
    title: "Railway predictive maintenance",
    year: "2025",
    total: "CAD $9,632",
    description: "For my summer with Dr. Yili Tang’s MoTech Group, NSERC provided $6,000 and my supervisor at Western contributed $3,632.",
    record: "https://search.open.canada.ca/grants/record/nserc-crsng%2C110_2025_2026_Q2_4110%2Ccurrent",
  },
]

const additional = [
  {
    title: "First place, RAS Problem Solving Competition",
    organization: "INFORMS Railway Applications Section",
    year: "Oct 2025",
    value: "Team prize valued at CAD $2,800",
    description: "Farzan Heidari, Tangjian Wei and I won first place for our work using railway detector data to predict maintenance needs. I presented our results at the INFORMS Annual Meeting in Atlanta.",
    links: [
      { label: "INFORMS competition results", href: "https://www.informs.org/Recognizing-Excellence/Community-Prizes/Railway-Applications/Rail-Applications-Section-Problem-Solving-Competition" },
      { label: "First-place certificate (PDF)", href: "/awards/informs-ras-first-place-2025.pdf" },
    ],
  },
  {
    title: "Best .Tech Domain Name",
    organization: "Major League Hacking / Cal Hacks 12.0",
    year: "Oct 2025",
    description: "Our Roominate team won a Blue Snowball microphone and up to ten years of .Tech domain registration.",
    links: [
      { label: "Roominate’s winning entry", href: "https://devpost.com/software/roominate-vp1aqu" },
      { label: "Cal Hacks prize details", href: "https://cal-hacks-12-0.devpost.com/#prizes" },
    ],
  },
  {
    title: "UWO In-Course Scholarship (Year IV)",
    organization: "University of Western Ontario",
    year: "Oct 2025",
    value: "CAD $700",
    description: "I received this scholarship for my third-year academic results as I entered my final year of software engineering.",
    links: [
      { label: "Western scholarship terms (PDF)", href: "https://www.uwo.ca/univsec/board/minutes/2004/r0405pf_schol.pdf#page=16" },
    ],
  },
  {
    title: "Dean’s Honor List",
    organization: "University of Western Ontario",
    year: "2022–2026",
    description: "Named to the Faculty of Engineering list each academic year from 2022–23 through 2025–26.",
    links: [
      { label: "Western honor list criteria (PDF)", href: "https://www.uwo.ca/univsec/pdf/academic_policies/registration_progression_grad/deanshonors.pdf" },
    ],
  },
  {
    title: "Dean’s List, Provost’s and President’s Honor Rolls",
    organization: "University of Miami",
    year: "2021–2022",
    description: "I earned Dean’s List and Provost’s Honor Roll in fall 2021 and spring 2022, and President’s Honor Roll in fall 2021.",
    links: [
      { label: "Miami honor roll criteria", href: "https://bulletin.miami.edu/general-university-information/undergraduate-policies-and-procedures/grades/#:~:text=The%20Dean%E2%80%99s%20List%20is%20composed" },
    ],
  },
]

function SourceLink({ href, label }: { href: string; label: string }) {
  return <a href={href} className="text-sm text-paper underline decoration-signal underline-offset-4 hover:text-signal-bright">{label}</a>
}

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
            <p className="mt-3 font-mono text-[0.67rem] uppercase tracking-[0.17em] text-signal-bright">{featured.organization} / {featured.year} award</p>
            <p className="mt-6 text-xl font-semibold text-paper">{featured.amount}</p>
            <p className="mt-2 text-sm leading-7 text-paper-dim sm:text-base">{featured.description}</p>
            <p className="mt-4"><SourceLink {...featured.source} /></p>
            <div className="absolute bottom-0 right-0 h-px w-36 bg-signal" />
          </article>
          <div className="border border-rule bg-graphite-soft p-6 sm:p-8">
            <p className="mono-label text-signal-bright">NSERC Undergraduate Student Research Awards</p>
            <div className="mt-5 space-y-5">
              {researchFunding.map((award) => (
                <article key={award.year} className="border-t border-rule pt-5">
                  <div className="flex justify-between gap-4">
                    <h3 className="text-sm font-semibold text-paper">{award.title}</h3>
                    <span className="font-mono text-[0.68rem] text-signal-bright">{award.year}</span>
                  </div>
                  <p className="mt-2 text-sm font-medium text-paper">{award.total} in summer support</p>
                  <p className="mt-1 text-sm leading-6 text-paper-dim">{award.description}</p>
                  <p className="mt-2"><SourceLink href={award.record} label={`${award.year} NSERC award record`} /></p>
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
                <button type="button" onClick={() => setOpenIndex(open ? null : index)} aria-expanded={open} className="grid w-full grid-cols-[1fr_auto] gap-x-4 gap-y-2 py-5 text-left md:grid-cols-[minmax(0,1fr)_minmax(0,.75fr)_7rem_1rem] md:items-center md:gap-5">
                  <span className="font-medium text-paper">
                    {award.title}
                    {award.value && <span className="mt-1 block text-sm font-normal text-paper-dim">{award.value}</span>}
                  </span>
                  <span className="col-start-1 text-sm text-paper-dim md:col-start-auto">{award.organization}</span>
                  <span className="col-start-1 font-mono text-[0.67rem] uppercase tracking-[0.15em] text-signal-bright md:col-start-auto">{award.year}</span>
                  <span className="col-start-2 row-start-1 font-mono text-signal-bright md:col-start-auto md:row-start-auto md:text-right" aria-hidden="true">{open ? "−" : "+"}</span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <div className="mb-5 max-w-3xl border-l border-signal pl-4 text-sm leading-7 text-paper-dim">
                        <p>{award.description}</p>
                        <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                          {award.links.map((link) => <li key={link.href}><SourceLink {...link} /></li>)}
                        </ul>
                      </div>
                    </motion.div>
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
