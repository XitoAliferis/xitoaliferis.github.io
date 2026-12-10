"use client"

import { useState, type CSSProperties } from "react"
import styles from "./projects.module.css"

const languages = {
  python: { name: "Python", strand: styles.python },
  cpp: { name: "C++", strand: styles.cpp },
  go: { name: "Go", strand: styles.go },
  vhdl: { name: "VHDL", strand: styles.vhdl },
  javascript: { name: "JavaScript", strand: styles.javascript },
}

type Evidence = {
  project: string
  language: keyof typeof languages
  kind: "Code" | "Talk" | "CV"
  contribution: string
  linkText: string
  href: string
}

const evidence: Evidence[] = [
  {
    project: "LoRA / Towers of Hanoi",
    language: "python",
    kind: "Code",
    contribution:
      "I led the Towers of Hanoi benchmark in a four-person project. I wrote a Python scorer that checks each move and tracks where the disks end up.",
    linkText: "Read the scoring code",
    href: "https://github.com/XitoAliferis/CS_3346-Group_Project/blob/main/Metrics/hanoi_metrics.py",
  },
  {
    project: "Railway maintenance",
    language: "python",
    kind: "Talk",
    contribution:
      "I grouped detector readings by wheel installation and tested predictions on later observations. Farzan Heidari, Tangjian Wei and I presented this work for Team MoTech.",
    linkText: "Watch the railway webinar",
    href: "https://www.youtube.com/watch?v=JdhN4NuSU6A",
  },
  {
    project: "WeVoteLive",
    language: "cpp",
    kind: "Code",
    contribution:
      "I built the multithreaded C++ WebSocket server for our team’s live polling app. It routes votes and results to participants in the same room.",
    linkText: "Read the server code",
    href: "https://github.com/ckurland-uwo/wevotelive/blob/main/server/server.cpp",
  },
  {
    project: "Inhaler prototype",
    language: "cpp",
    kind: "Code",
    contribution:
      "Our team built an inhaler add-on with a puff counter, LED display and buzzer. The firmware changes the display and signals when the count runs low.",
    linkText: "Read the team’s firmware",
    href: "https://github.com/XitoAliferis/InahlerSolution/blob/main/inhalercodefinal.cpp",
  },
  {
    project: "PulseBook",
    language: "go",
    kind: "CV",
    contribution:
      "I contributed to the Go backend of our team’s educational order-book simulator and tested sign-in, session persistence and the learning tracker.",
    linkText: "Read the capstone entry in my CV",
    href: "/Xristopher_Aliferis_Resume.pdf#page=2",
  },
  {
    project: "Neuromorphic vision",
    language: "vhdl",
    kind: "CV",
    contribution:
      "I developed an eight-direction motion detector with 640 spiking neurons in VHDL. It passed all 484 controlled simulation cases.",
    linkText: "Read the research entry in my CV",
    href: "/Xristopher_Aliferis_Resume.pdf#page=1",
  },
  {
    project: "LinkU",
    language: "javascript",
    kind: "Code",
    contribution:
      "I worked on the app and its agents. These JavaScript helpers set and retrieve an agent’s persona and reset its conversation memory.",
    linkText: "Read the agent helpers",
    href: "https://github.com/XitoAliferis/linku-backend/blob/main/Agents/agents.js",
  },
]

export function ProjectEvidence() {
  const [selected, setSelected] = useState(0)
  const current = evidence[selected]

  return (
    <div className={styles.evidence}>
      <div className={styles.matrixIntro}>
        <h3>Working languages</h3>
        <p>Choose a project to see my contribution and its source.</p>
      </div>
      <div className={styles.columnTitles} aria-hidden="true">
        <span>Project</span>
        {Object.values(languages).map(({ name }) => (
          <span key={name}>{name}</span>
        ))}
      </div>
      <fieldset className={styles.matrix}>
        <legend className="sr-only">Project and programming language</legend>
        <div className={styles.rails} aria-hidden="true">
          {Object.values(languages).map(({ name, strand }) => (
            <i key={name} className={strand} />
          ))}
        </div>
        {evidence.map((item, index) => {
          const language = languages[item.language]
          return (
            <label
              key={item.project}
              className={`${styles.row} ${language.strand}`}
              style={{ order: index * 2 }}
            >
              <span className={styles.projectName}>{item.project}</span>
              <span className={styles.cell}>
                <input
                  type="radio"
                  name="project-evidence"
                  checked={selected === index}
                  onChange={() => setSelected(index)}
                  aria-label={`${item.project}, ${language.name}, ${item.kind}`}
                  aria-controls="selected-project-evidence"
                />
                <span className={styles.knot}>
                  <span className={styles.mobileLanguage}>{language.name} · </span>
                  {item.kind}
                </span>
              </span>
            </label>
          )
        })}
        <div
          id="selected-project-evidence"
          className={styles.selection}
          style={{ "--mobile-order": selected * 2 + 1 } as CSSProperties}
          aria-live="polite"
          aria-atomic="true"
        >
          <p className={styles.selectedName}>{current.project}</p>
          <div>
            <p>{current.contribution}</p>
            <a href={current.href}>{current.linkText}</a>
          </div>
        </div>
      </fieldset>
    </div>
  )
}
