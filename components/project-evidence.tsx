"use client"

import { useState, type CSSProperties } from "react"
import { languages, type Language, type Project } from "@/lib/projects"
import styles from "./projects.module.css"

const strand: Record<Language, string> = {
  Python: styles.python,
  "C++": styles.cpp,
  Go: styles.go,
  VHDL: styles.vhdl,
  JavaScript: styles.javascript,
  GDScript: styles.gdscript,
  "C#": styles.csharp,
}

export function ProjectEvidence({ projects }: { projects: Project[] }) {
  const [expanded, setExpanded] = useState<string | null>(projects[0]?.id ?? null)
  const columns = languages.filter((language) => projects.some((project) => project.language === language))

  return (
    <div className={styles.evidence} style={{ "--columns": columns.length } as CSSProperties}>
      <div className={styles.columnTitles} aria-hidden="true">
        <span>Project</span>
        {columns.map((language) => <span key={language}>{language}</span>)}
      </div>
      <div className={styles.matrix}>
        <div className={styles.rails} aria-hidden="true">
          {columns.map((language) => <i key={language} className={strand[language]} />)}
        </div>
        {projects.map((project) => {
          const open = expanded === project.id
          const detailsId = `project-${project.id}`
          return (
            <article key={project.id} className={strand[project.language]}>
              <div className={styles.row}>
                <button
                  className={styles.projectName}
                  type="button"
                  aria-expanded={open}
                  aria-controls={detailsId}
                  onClick={() => setExpanded(open ? null : project.id)}
                >
                  <span aria-hidden="true">{open ? "−" : "+"}</span>
                  <span>{project.title}<span className="sr-only">, {project.language}</span></span>
                </button>
                <a
                  className={styles.knot}
                  href={project.source.href}
                  style={{ gridColumn: columns.indexOf(project.language) + 2 }}
                  aria-label={`${project.source.label} for ${project.title}`}
                >
                  <span className={styles.mobileLanguage}>{project.language} · </span>
                  {project.source.label} <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div id={detailsId} className={styles.selection} hidden={!open}>
                <div className={styles.context}>
                  <p>{project.year} · {project.context}</p>
                  <p>{project.tools.join(" · ")}</p>
                </div>
                <div>
                  {project.image && <img src={project.image} alt="" loading="lazy" className={styles.thumb} />}
                  <p>{project.contribution}</p>
                  <div className={styles.sourceLinks}>
                    {project.links.map((link) => (
                      <a key={link.href} href={link.href} aria-label={`${link.label} for ${project.title}`}>{link.label}</a>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
