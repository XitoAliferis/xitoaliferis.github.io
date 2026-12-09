"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { FadeIn } from "@/components/motion"
import { SectionHeading } from "@/components/section-heading"
import { courseProjects } from "@/lib/course-projects"

const manuscripts = [
  {
    title: "Advancing a graph-aware social transformer for online networks: ablation studies and user preferences under changing landscapes",
    status: "Working paper in preparation",
    year: "2026",
    authors: "X. Aliferis and R. Cohen",
    detail: "Robin Cohen and I are preparing this paper for the Canadian AI conference.",
  },
  {
    title: "LLMs for Dramaturgy in Live Performances: Cautions about Bias, Misalignment and Marginalization",
    status: "Workshop submission under review",
    year: "2026",
    authors: "R. Cohen, L. Kopp, A. Kates, R. Cao, and X. Aliferis",
    detail: "Submitted to Creative AI for Live Interactive Performances (CLIP 2027), a workshop at AAAI-27.",
  },
  {
    title: "Data Processing and Model Benchmarking for Predictive Maintenance",
    status: "Unpublished internal technical report",
    year: "2025",
    authors: "X. Aliferis, Y. Tang, F. Heidari, and T. Wei",
    detail: "At Western, we combined wheel measurements, detector readings, and mileage records into a time-ordered dataset. We tested how well models trained on earlier observations predicted later maintenance outcomes.",
  },
]

const presentations = [
  {
    title: "Circuit-Derived Spiking Networks for Motion",
    appearances: [
      { kind: "Poster", venue: "Western Engineering Undergraduate Summer Research Day, London, Ontario · Joint poster with Logan Hersen", date: "Aug 18, 2026" },
    ],
  },
  {
    title: "Data Processing and Model Benchmarking for Predictive Maintenance in Railways: A Modular Pipeline Approach",
    appearances: [
      { kind: "Webinar", venue: "INFORMS Railway Applications Section, online", date: "Mar 16, 2026", link: { label: "Watch the webinar", href: "https://www.youtube.com/watch?v=JdhN4NuSU6A" } },
      { kind: "Competition talk", venue: "INFORMS Annual Meeting, Atlanta · X. Aliferis, F. Heidari, and T. Wei", date: "Oct 27, 2025", link: { label: "Conference program", href: "https://connect.informs.org/railway-applications/new-item2/presentations/2025-atlanta" } },
    ],
  },
]

export function Publications() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="publications" className="chapter">
      <div id="research" className="fieldbook-shell scroll-mt-24">
        <FadeIn>
          <SectionHeading index="03" label="Research outputs" title="Papers and presentations" />
        </FadeIn>
        <FadeIn delay={0.08}>
          <h3 className="mono-label mb-4 text-signal-bright">Papers and reports</h3>
          <div className="border-b border-rule">
            {courseProjects.map((paper) => (
              <article key={paper.id} id={paper.id} tabIndex={-1} aria-labelledby={`${paper.id}-title`} className="scroll-mt-24 border-t border-rule py-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal-bright sm:grid sm:grid-cols-[4rem_minmax(0,1fr)] sm:gap-x-6">
                <p className="mb-2 whitespace-nowrap font-mono text-xs text-paper-dim sm:pt-1">Fall 2026</p>
                <div className="lg:grid lg:grid-cols-[minmax(0,.85fr)_minmax(0,1fr)] lg:gap-10">
                  <div>
                    <h4 id={`${paper.id}-title`} className="font-semibold leading-snug text-paper sm:text-lg">{paper.title}</h4>
                    <p className="mt-2 text-sm text-signal-bright">{paper.code}</p>
                    <p className="mt-2 text-sm text-paper-dim">Xristopher Aliferis</p>
                  </div>
                  <div className="mt-4 space-y-3 text-sm leading-7 text-paper-dim lg:mt-0">
                    <p>{paper.description}</p>
                    <p>{paper.finding}</p>
                    <div className="flex flex-wrap gap-x-6 gap-y-3 pt-1">
                      <a className="editorial-link" href={paper.links.manuscript}>Read paper</a>
                      <a className="editorial-link" href={paper.links.github}>GitHub</a>
                      <a className="editorial-link" href={paper.links.supplement.href}>{paper.links.supplement.label}</a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
            {manuscripts.map((paper, index) => {
              const open = openIndex === index
              return (
                <article key={paper.title} className="border-t border-rule">
                  <h4>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenIndex(open ? null : index)}
                      className="grid w-full grid-cols-[1fr_auto] gap-x-4 gap-y-2 py-5 text-left sm:grid-cols-[4rem_1fr_auto] sm:gap-x-6"
                    >
                      <span className="col-span-2 font-mono text-xs text-paper-dim sm:col-span-1 sm:pt-1">{paper.year}</span>
                      <span>
                        <span className="block font-semibold leading-snug text-paper sm:text-lg">{paper.title}</span>
                        <span className="mt-2 block text-sm font-normal text-signal-bright">{paper.status}</span>
                      </span>
                      <span className="font-mono text-signal-bright" aria-hidden="true">{open ? "−" : "+"}</span>
                    </button>
                  </h4>
                  <AnimatePresence initial={false}>
                    {open && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                        <div className="mb-5 max-w-3xl space-y-2 border-l border-signal pl-4 text-sm leading-6 text-paper-dim sm:ml-[5.5rem]">
                          <p className="text-paper">{paper.authors}</p>
                          <p>{paper.detail}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              )
            })}
          </div>
          <h3 className="mono-label mb-4 mt-10 text-signal-bright">Presentations</h3>
          <div className="border-b border-rule">
            {presentations.map((presentation) => (
              <article key={presentation.title} className="grid gap-4 border-t border-rule py-5 md:grid-cols-2 md:gap-10">
                <h4 className="font-semibold leading-snug text-paper">{presentation.title}</h4>
                <ul className="space-y-4 text-sm leading-6 text-paper-dim">
                  {presentation.appearances.map((appearance) => (
                    <li key={appearance.kind}>
                      <span className="block text-paper">{appearance.kind} · {appearance.date}</span>
                      {appearance.venue}
                      {"link" in appearance && appearance.link && <div><a href={appearance.link.href} className="editorial-link mt-2">{appearance.link.label}</a></div>}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
