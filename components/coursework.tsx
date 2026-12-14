"use client"

import { useLayoutEffect, useRef, useState } from "react"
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
            <span className={styles.more}>
              {term.additionalLabel
                ? `Show ${count} ${term.additionalLabel.toLowerCase()}`
                : `Show all ${term.highlights.length + count} courses`}
            </span>
            <span className={styles.less}>
              {term.additionalLabel ? `Hide ${term.additionalLabel.toLowerCase()}` : "Show highlights only"}
            </span>
          </summary>
          <CourseList courses={term.additional} />
        </details>
      )}
    </>
  )
}

type CourseworkProps = {
  schoolId: SchoolId
  onSchoolChange: (id: SchoolId) => void
}

export function Coursework({ schoolId, onSchoolChange }: CourseworkProps) {
  const [terms, setTerms] = useState<Partial<Record<SchoolId, number>>>({})
  const school = coursework[schoolId]
  const termIndex = terms[schoolId] ?? 0
  const term = school.terms[termIndex]
  const schoolRow = useRef<HTMLFieldSetElement>(null)
  const previousTop = useRef<number | undefined>(undefined)

  // The degree record above the controls can grow or shrink when the school changes.
  useLayoutEffect(() => {
    if (previousTop.current !== undefined && schoolRow.current) {
      window.scrollBy(0, schoolRow.current.getBoundingClientRect().top - previousTop.current)
      previousTop.current = undefined
    }
  }, [schoolId])

  return (
    <details id="coursework" className={styles.courses}>
      <summary id="coursework-title">
        <span>Coursework<span className={styles.current}> at {school.name}</span></span>
        <span className={styles.overview}>{schools.map((id) => coursework[id].name).join(" · ")}</span>
      </summary>
      <div>
        <div className={styles.controls}>
          <fieldset ref={schoolRow} className={styles.schools}>
            <legend className="sr-only">School</legend>
            {schools.map((id) => (
              <label key={id}>
                <input
                  className="sr-only"
                  type="radio"
                  name="coursework-school"
                  value={id}
                  checked={schoolId === id}
                  onChange={() => {
                    previousTop.current = schoolRow.current?.getBoundingClientRect().top
                    onSchoolChange(id)
                  }}
                />
                <span>{coursework[id].name}</span>
              </label>
            ))}
          </fieldset>
          {school.terms.length === 1 ? (
            <p className={styles.singleTerm}>{term.label}</p>
          ) : (
            <fieldset className={styles.semesters}>
              <legend className="sr-only">Semester</legend>
              {school.terms.map(({ label }, index) => (
                <label key={label}>
                  <input
                    className="sr-only"
                    type="radio"
                    name="coursework-semester"
                    value={index}
                    checked={termIndex === index}
                    onChange={() => setTerms({ ...terms, [schoolId]: index })}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </fieldset>
          )}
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
      </div>
    </details>
  )
}
