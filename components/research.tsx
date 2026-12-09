"use client"

import { FadeIn, StaggerChildren, staggerItem } from "@/components/motion"
import { motion } from "framer-motion"
import { SectionHeading } from "@/components/section-heading"
import { courseProjects } from "@/lib/course-projects"

const researchQuestions = [
  {
    code: "Community norms",
    title: "Which rule applies here?",
    description: "Building on Olha Wloch’s GASTON thesis, I plan to use shared participation to find related subreddits with different rules. I’ll give the same language model a held-out comment alone, with local rules, or with rules and examples that illustrate the differences.",
    evaluation: "I’ll compare decisions with human judgments and check whether each explanation identifies and applies the relevant rule.",
    reading: { label: "Read the GASTON thesis", href: "https://hdl.handle.net/10012/22835" },
  },
  {
    code: "Preference changes",
    title: "When should a request expire?",
    description: "I plan to pair conversations in which someone asks for shorter explanations for a week or from now on. At each test date, the model will see only messages available by then. I’ll compare full conversations, retrieved messages, and a memory that gives temporary requests an expiry date.",
    evaluation: "Tests before, during, and after the week will show whether the model picks up a change, lets it expire, and retains a lasting preference.",
  },
  {
    code: "Human-computer interaction",
    title: "Do examples help people learn the rules?",
    description: "In a proposed two-session study, participants would try rules alone and rules with examples in different orders. Then they would judge fresh comments using only the rules. I’d compare accuracy, confidence, and willingness to participate.",
    evaluation: "Short diaries and interviews would help identify which preferences change as people browse and post, and when they expect a request to expire.",
  },
]

export function Research() {
  return (
    <section id="research" className="chapter">
      <div className="fieldbook-shell">
        <FadeIn>
          <SectionHeading index="03" label="Research" title="Research papers" />
        </FadeIn>
        <div className="border-b border-rule">
          {courseProjects.map((paper) => (
            <article key={paper.id} id={paper.id} tabIndex={-1} aria-labelledby={`${paper.id}-title`} className="scroll-mt-24 border-t border-rule py-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal-bright md:grid md:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] md:gap-12">
              <div>
                <p className="mono-label mb-3">Fall 2026 · {paper.code}</p>
                <h3 id={`${paper.id}-title`} className="text-xl font-semibold leading-snug tracking-tight text-paper sm:text-2xl">{paper.title}</h3>
                <p className="mt-2 text-sm text-paper-dim">Xristopher Aliferis</p>
              </div>
              <div className="mt-4 space-y-3 text-sm leading-7 text-paper-dim md:mt-0">
                <p>{paper.description}</p>
                <p>{paper.finding}</p>
                <div className="flex flex-wrap gap-x-6 gap-y-3 pt-1">
                  <a className="editorial-link" href={paper.links.manuscript}>Read paper</a>
                  <a className="editorial-link" href={paper.links.github}>GitHub</a>
                  <a className="editorial-link" href={paper.links.supplement.href}>{paper.links.supplement.label}</a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div id="research-proposal" className="mb-8 mt-16 max-w-3xl scroll-mt-24">
          <p className="mono-label mb-3 text-signal-bright">Master’s research proposal</p>
          <h3 className="text-2xl font-semibold leading-tight tracking-tight text-paper sm:text-3xl">AI for Safer Online Communities as User Needs Change Over Time</h3>
          <p className="mt-4 leading-7 text-paper-dim">My goal is to help people understand moderation decisions and avoid accidental rule violations. I’m proposing three studies of how community rules and individual preferences shape the explanations people need.</p>
        </div>
        <StaggerChildren className="grid gap-px bg-rule md:grid-cols-3" staggerDelay={0.08}>
          {researchQuestions.map((question) => (
            <motion.article key={question.code} variants={staggerItem} className="bg-graphite px-6 py-7">
              <p className="mb-4 font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal-bright">{question.code}</p>
              <h4 className="text-xl font-semibold tracking-[-0.045em] text-paper">{question.title}</h4>
              <p className="mt-4 text-sm leading-7 text-paper-dim">{question.description}</p>
              <p className="mt-3 text-sm leading-7 text-paper-dim">{question.evaluation}</p>
              {question.reading && <a href={question.reading.href} className="editorial-link mt-5">{question.reading.label}</a>}
            </motion.article>
          ))}
        </StaggerChildren>
        <FadeIn className="mt-8 border-t border-rule pt-6">
          <h3 className="text-xl font-semibold tracking-tight text-paper">Earlier experiments with GASTON</h3>
          <p className="mt-3 max-w-prose text-sm leading-7 text-paper-dim">
            For a later revision of GASTON, I added a baseline that combined BERT text embeddings with Node2Vec graph embeddings. I repeated downstream evaluations across five random seeds while holding the pretrained graph model fixed.
          </p>
          <a className="editorial-link mt-4" href="https://arxiv.org/abs/2602.02524v1">Original preprint by Wloch, Hebert, Cohen and Golab</a>
        </FadeIn>
      </div>
    </section>
  )
}
