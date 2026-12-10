import { Coursework } from "@/components/coursework"
import { StudyWorkTimeline } from "@/components/experience"

export function Education() {
  return (
    <section id="education" className="chapter" aria-labelledby="education-title">
      <div id="experience" className="fieldbook-shell">
        <h2 id="education-title" className="chapter-title">
          Study and work
        </h2>
        <StudyWorkTimeline asOfYear={new Date().getUTCFullYear()} />
        <Coursework />
      </div>
    </section>
  )
}
