"use client"

import { FadeIn } from "@/components/motion"
import { SectionHeading } from "@/components/section-heading"

const skills = [
  "Python", "C", "C++", "C#", "VHDL", "TypeScript", "PyTorch", "TensorFlow", "React", "Next.js", "Node.js", "FPGA", "MATLAB",
]

export function About() {
  return (
    <section id="about" className="chapter">
      <div className="fieldbook-shell">
        <FadeIn>
          <SectionHeading index="01" label="About" title="From engineering to online communities" />
        </FadeIn>
        <div className="grid gap-10 lg:grid-cols-[minmax(16rem,.72fr)_minmax(22rem,1fr)] lg:gap-16">
          <FadeIn direction="right">
            <div className="tech-panel border-l-2 border-l-signal p-6">
              <p className="mono-label mb-4 text-signal-bright">A question behind my thesis</p>
              <p className="text-xl font-medium leading-8 tracking-[-0.03em] text-paper">
                If I ask for shorter explanations this week, what should an assistant remember next week?
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1} className="space-y-5 text-[1rem] leading-8 text-paper-dim">
            <p>
              I’m a thesis-based MMath student in the <span className="text-paper">David R. Cheriton School of Computer Science</span> at Waterloo, supervised by Professor Robin Cohen. I earned my B.E.Sc. in Software Engineering with distinction at Western, where I worked on railway predictive maintenance and spiking networks for motion detection.
            </p>
            <p>
              My graduate work brings together natural language processing and human-computer interaction. Alongside my courses, I participate in the Responsible Artificial Intelligence seminar series through NSERC CREATE at Toronto Metropolitan University. I completed the TCPS 2 research ethics course in October 2026.
            </p>
          </FadeIn>
        </div>
        <FadeIn delay={0.17} className="mt-12 border-y border-rule px-0 py-6 md:flex md:gap-12">
          <p className="mono-label mb-4 shrink-0 text-signal-bright md:mb-0">Toolkit</p>
          <ul className="flex min-w-0 flex-wrap gap-x-3 font-mono text-xs uppercase leading-7 tracking-[0.1em] text-paper-dim" aria-label="Technical skills">
            {skills.map((skill, index) => (
              <li key={skill}>
                {skill}{index < skills.length - 1 && <span aria-hidden="true" className="ml-3 text-signal">/</span>}
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  )
}
