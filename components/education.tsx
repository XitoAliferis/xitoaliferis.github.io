import { StudyWorkTimeline } from "@/components/experience"
import { courseProjects } from "@/lib/course-projects"
import styles from "./study-work.module.css"

export function Education() {
  return (
    <section id="education" className="chapter" aria-labelledby="education-title">
      <div id="experience" className="fieldbook-shell">
        <h2 id="education-title" className="chapter-title">
          Education and experience
        </h2>
        <StudyWorkTimeline asOfYear={new Date().getUTCFullYear()} />
        <section id="coursework" className={styles.courses} aria-labelledby="coursework-title">
          <h3 id="coursework-title">Fall 2026 coursework at Waterloo</h3>
          <ul>
            {courseProjects.map((project) => (
              <li key={project.code}>
                <div className={styles.courseName}>
                  <span>{project.code}</span>
                  <h4>{project.course}</h4>
                </div>
                <div>
                  <p>{project.courseSummary}</p>
                  <a className="editorial-link" href={`#${project.id}`}>
                    Project<span className="sr-only"> for {project.code}</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  )
}
