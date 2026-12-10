"use client"

import { useEffect, useState } from "react"
import { coursework, type Course, type CourseworkTerm, type SchoolId } from "@/lib/coursework"
import styles from "./coursework.module.css"

const schools = Object.keys(coursework) as SchoolId[]

function CourseList({ courses }: { courses: Course[] }) {
  return (
    <ul className={styles.list}>
      {courses.map((course) => (
        <li key={course.code}>
          <span className={styles.code}>{course.code}</span>
          <div className={styles.subject}>
            <span className={styles.title}>{course.title}</span>
            {course.year && <span className={styles.duration}>Full year, {course.year}</span>}
            {course.description && <p>{course.description}</p>}
            {course.project && <a href={course.project.href}>{course.project.label}</a>}
          </div>
          {course.grade !== undefined && (
            <span className={styles.grade}><span className="sr-only">Grade </span>{course.grade}%</span>
          )}
        </li>
      ))}
    </ul>
  )
}

function TermCourses({ term }: { term: CourseworkTerm }) {
  const count = term.additional.length
  return (
    <>
      <CourseList courses={term.highlights} />
      {count > 0 && (
        <details className={styles.additional}>
          <summary>
            {term.additionalLabel
              ? `${term.additionalLabel} (${count})`
              : `${count} more ${count === 1 ? "course" : "courses"} from ${term.label}`}
          </summary>
          <CourseList courses={term.additional} />
        </details>
      )}
    </>
  )
}

export function Coursework() {
  const [schoolId, setSchoolId] = useState<SchoolId>("waterloo")
  const [termIndex, setTermIndex] = useState(0)
  const school = coursework[schoolId]
  const term = school.terms[termIndex]

  function selectSchool(id: SchoolId) {
    setSchoolId(id)
    setTermIndex(0)
  }

  useEffect(() => {
    function followDegree() {
      const id = schools.find((id) => window.location.hash === `#record-${id}`)
      if (id) selectSchool(id)
    }
    followDegree()
    window.addEventListener("hashchange", followDegree)
    return () => window.removeEventListener("hashchange", followDegree)
  }, [])

  return (
    <section id="coursework" className={styles.courses} aria-labelledby="coursework-title">
      <div className={styles.heading}>
        <h3 id="coursework-title">Coursework at {school.name}</h3>
        <div className={styles.controls}>
          <div>
            <label htmlFor="coursework-school">School</label>
            <select id="coursework-school" value={schoolId} onChange={(event) => selectSchool(event.target.value as SchoolId)}>
              {schools.map((id) => <option key={id} value={id}>{coursework[id].name}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="coursework-semester">Semester</label>
            <select id="coursework-semester" value={termIndex} onChange={(event) => setTermIndex(Number(event.target.value))}>
              {school.terms.map((term, index) => <option key={term.label} value={index}>{term.label}</option>)}
            </select>
          </div>
        </div>
      </div>
      <p className="sr-only" role="status">{school.name}, {term.label}</p>
      <noscript><p className={styles.staticTerm}>{term.label}</p></noscript>
      <TermCourses key={schoolId + term.label} term={term} />
      <noscript>
        {schools.filter((id) => id !== "waterloo").map((id) => (
          <details key={id} className={styles.additional}>
            <summary>Coursework at {coursework[id].name}</summary>
            {coursework[id].terms.map((record) => (
              <details key={record.label} className={styles.staticRecord}>
                <summary>{record.label}</summary>
                <TermCourses term={record} />
              </details>
            ))}
          </details>
        ))}
      </noscript>
    </section>
  )
}
