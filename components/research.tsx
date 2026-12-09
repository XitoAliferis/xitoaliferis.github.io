"use client"

import { FadeIn, StaggerChildren, staggerItem } from "@/components/motion"
import { motion } from "framer-motion"
import { SectionHeading } from "@/components/section-heading"

const researchQuestions = [
  {
    code: "Community norms",
    title: "Which rule applies here?",
    description: "I’ll look for subreddits that share participants and have different rules. I’ll test the same language model on each held-out comment alone, with its subreddit’s rules, and with both the rules and examples showing how the communities differ.",
    evaluation: "I’ll compare decisions with human judgments and check whether each explanation identifies and applies the relevant rule.",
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
    <section id="research-proposal" className="chapter">
      <div className="fieldbook-shell">
        <FadeIn>
          <SectionHeading
            index="04"
            label="Master’s thesis proposal"
            title={<span className="block text-balance">AI for Safer Online Communities as User Needs Change Over Time</span>}
          >
            <p>My goal is to help people understand moderation decisions and avoid accidental rule violations. I’m proposing three studies of how community rules and individual preferences shape the explanations people need.</p>
          </SectionHeading>
        </FadeIn>
        <StaggerChildren className="grid gap-px bg-rule md:grid-cols-3" staggerDelay={0.08}>
          {researchQuestions.map((question) => (
            <motion.article key={question.code} variants={staggerItem} className="bg-graphite px-6 py-7">
              <p className="mb-4 font-mono text-[0.66rem] uppercase tracking-[0.18em] text-signal-bright">{question.code}</p>
              <h3 className="text-xl font-semibold tracking-[-0.045em] text-paper">{question.title}</h3>
              <p className="mt-4 text-sm leading-7 text-paper-dim">{question.description}</p>
              <p className="mt-3 text-sm leading-7 text-paper-dim">{question.evaluation}</p>
            </motion.article>
          ))}
        </StaggerChildren>
        <FadeIn className="mt-8 border-t border-rule pt-6">
          <h3 className="text-xl font-semibold tracking-tight text-paper">Earlier experiments in community modelling</h3>
          <p className="mt-3 max-w-prose text-sm leading-7 text-paper-dim">
            For a revision of an existing model of online communities, I added a baseline that combined BERT text embeddings with Node2Vec graph embeddings. I repeated the downstream evaluations with five random seeds and kept the pretrained graph model fixed.
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
