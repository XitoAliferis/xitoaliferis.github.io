"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { FadeIn } from "@/components/motion"
import { SectionHeading } from "@/components/section-heading"

const experiences = [
  {
    role: "Teaching Assistant, CS 251",
    organization: "David R. Cheriton School of Computer Science, University of Waterloo",
    period: "Sept–Dec 2026",
    description: "I mark assignments and exams for Computer Organization and Design.",
    highlights: [
      "My duties for this 150-student course include marking six assignments and marking and proctoring the midterm and final exams.",
    ],
    tech: [],
  },
  {
    role: "Undergraduate Research Student, Neuromorphic Vision",
    organization: "University of Western Ontario · Dr. Roy Eagleson",
    period: "May–Aug 2026",
    description: "I built a spiking network in fixed-point VHDL to detect motion in eight directions.",
    highlights: [
      "The 640-neuron network passed all 484 controlled simulation trials, covering stationary inputs and movements of one cell. Logan Hersen and I coauthored the poster on this work.",
      "I checked a separate Kria KV260 FPGA prototype against Python and GHDL reference outputs on 150 traffic frames.",
      "For a parallel project, I used Python, OpenCV, and COLMAP to reconstruct a 3D head mesh from photographs taken at different angles.",
    ],
    tech: ["VHDL", "GHDL", "Kria KV260", "Python", "OpenCV", "COLMAP"],
  },
  {
    role: "Undergraduate Research Student, Railway Predictive Maintenance",
    organization: "MoTech Group, University of Western Ontario · Dr. Yili Tang",
    period: "May–Aug 2025",
    description: "I processed about four million wheel-profile detector readings for our team’s first-place entry in the INFORMS RAS Problem Solving Competition.",
    highlights: [
      "I grouped readings by wheel installation so that a replacement wheel started a new history. I combined wheel measurements with impact, truck hunting, and mileage records to build monthly features.",
      "I benchmarked models for wheel failure prediction. We evaluated tree models on records collected after the training period.",
      "In follow-up work for the manuscript, I ran TreeSHAP and masked groups of features to test which inputs a five-class XGBoost model relied on. The analysis covered 344 features and 54,146 validation records.",
    ],
    tech: ["Python", "XGBoost", "TreeSHAP", "pandas", "NumPy"],
  },
  {
    role: "Software Developer Intern",
    organization: "1VALET",
    period: "May–Aug 2024",
    description: "I connected 1VALET’s smart-building notifications to Alexa.",
    highlights: [
      "I integrated an Alexa Skill with the C#/.NET backend so a delivery or a visitor at the door could trigger a notification through Alexa.",
    ],
    tech: ["C#", ".NET", "Alexa SDK", "REST APIs"],
  },
  {
    role: "Software Engineering Intern",
    organization: "Med-Eng",
    period: "May–Aug 2023",
    description: "I built Windows and Android tools for device setup and synchronized recording.",
    highlights: [
      "The C# Windows application used scrcpy and ADB to configure devices and stream video. The Kotlin companion app transferred live audio for synchronized playback.",
    ],
    tech: ["C#", "Kotlin", "Android", "ADB"],
  },
  {
    role: "Software Developer Intern",
    organization: "BDO Lixar",
    period: "June–Sept 2022",
    description: "I prepared CSV and JSON data for machine-learning and text-analysis tasks.",
    highlights: [
      "I used NLTK to split text into tokens and stem words, then built TF-IDF features and visualized word frequencies.",
    ],
    tech: ["Python", "NLTK", "Scikit-learn", "TF-IDF"],
  },
]

export function Experience() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  return (
    <section id="experience" className="chapter">
      <div className="fieldbook-shell">
        <FadeIn>
          <SectionHeading index="05" label="Experience" title="Teaching, research, and engineering" />
        </FadeIn>
        <FadeIn delay={0.08} className="relative border-b border-rule md:ml-6">
          <div className="absolute bottom-0 left-[0.4rem] top-0 hidden w-px bg-rule md:block" aria-hidden="true" />
          {experiences.map((experience, index) => {
            const open = openIndex === index
            return (
              <article key={experience.role + experience.period} className="relative border-t border-rule md:pl-12">
                <span className={`absolute left-0 top-[2.15rem] hidden h-3 w-3 border md:block ${open ? "border-signal bg-signal" : "border-rule-strong bg-graphite"}`} aria-hidden="true" />
                <button type="button" onClick={() => setOpenIndex(open ? null : index)} aria-expanded={open} className="grid w-full gap-3 py-6 text-left md:grid-cols-[7.5rem_minmax(0,.85fr)_minmax(0,1fr)_1rem] md:items-start md:gap-5 lg:grid-cols-[9.7rem_minmax(0,.8fr)_minmax(0,1fr)_2rem] lg:gap-8">
                  <span className="font-mono text-[0.68rem] uppercase tracking-[0.15em] text-signal-bright">{experience.period}</span>
                  <span>
                    <span className="block text-lg font-semibold tracking-[-0.04em] text-paper">{experience.role}</span>
                    <span className="mt-2 block text-sm leading-6 text-paper-dim">{experience.organization}</span>
                  </span>
                  <span className="text-sm leading-6 text-paper-dim">{experience.description}</span>
                  <span className="font-mono text-lg text-signal-bright md:text-right" aria-hidden="true">{open ? "-" : "+"}</span>
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                      <div className="mb-7 grid gap-5 border-l-2 border-signal bg-graphite-soft px-5 py-5 md:ml-[11.7rem]">
                        <ul className="space-y-3 text-sm leading-7 text-paper-dim">
                          {experience.highlights.map((highlight) => (
                            <li key={highlight} className="flex gap-3"><span className="mt-3 h-px w-3 shrink-0 bg-signal" /><span>{highlight}</span></li>
                          ))}
                        </ul>
                        {experience.tech.length > 0 && (
                          <p className="font-mono text-[0.65rem] uppercase leading-6 tracking-[0.14em] text-signal-bright">{experience.tech.join(" / ")}</p>
                        )}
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
