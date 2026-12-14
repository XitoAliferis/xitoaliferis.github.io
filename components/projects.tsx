"use client"

import { useState } from "react"
import { projects, type ProjectCategory } from "@/lib/projects"
import { ProjectEvidence } from "./project-evidence"
import styles from "./projects.module.css"

type Filter = "Selected" | "All" | ProjectCategory
const filters: Filter[] = ["Selected", "All", "Research", "Academic", "Hackathon", "Self-directed"]

export function Projects() {
  const [filter, setFilter] = useState<Filter>("Selected")
  const visible = projects.filter((project) => {
    if (filter === "Selected") return project.selected
    return filter === "All" || project.categories.includes(filter)
  })

  return (
    <section id="projects" className="chapter" aria-labelledby="projects-title">
      <div className="fieldbook-shell">
        <h2 id="projects-title" className="chapter-title">Projects</h2>
        <div className={styles.matrixIntro}>
          <h3>Working languages</h3>
          <p>Expand a project for details or follow a source directly.</p>
        </div>
        <div className={styles.filters} role="group" aria-label="Filter projects">
          {filters.map((choice) => (
            <button
              key={choice}
              type="button"
              aria-pressed={filter === choice}
              onClick={() => setFilter(choice)}
            >
              {choice === "All" ? `All ${projects.length}` : choice}
            </button>
          ))}
          <span role="status" className="sr-only">{visible.length} projects shown</span>
        </div>
        <ProjectEvidence key={filter} projects={visible} />
        {filter === "All" && (
          <p className={styles.toolkit}>
            I’ve also worked with C, TypeScript, MATLAB, Next.js and FPGA development tools.
          </p>
        )}
      </div>
    </section>
  )
}
