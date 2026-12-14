"use client"

import { useEffect, useState, type CSSProperties } from "react"
import { Coursework } from "@/components/coursework"
import type { SchoolId } from "@/lib/coursework"
import { monthIndex, periodDates, studyWorkPeriods, timelineLanes } from "@/lib/study-work"
import styles from "./study-work.module.css"

const firstYear = Math.min(...studyWorkPeriods.map(({ start }) => start[0]))
const firstMonth = monthIndex([firstYear, 1])

const defaultPeriod = studyWorkPeriods.find((period) => period.id === "waterloo")!

export function StudyWorkTimeline({ asOfYear }: { asOfYear: number }) {
  const lastYear = Math.max(asOfYear, ...studyWorkPeriods.map(({ start, end }) => (end ?? start)[0]))
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i)
  const chartMonths = years.length * 12
  const [selection, setSelection] = useState<string | null>(null)
  const current = studyWorkPeriods.find((period) => period.id === selection) ?? defaultPeriod

  useEffect(() => {
    const sync = () => setSelection(window.location.hash.replace(/^#record-/, ""))
    sync()
    window.addEventListener("hashchange", sync)
    window.addEventListener("popstate", sync)
    return () => {
      window.removeEventListener("hashchange", sync)
      window.removeEventListener("popstate", sync)
    }
  }, [])

  function selectSchool(id: SchoolId) {
    // Keep the course selector in view while also updating the degree and browser history.
    window.history.pushState(null, "", `#record-${id}`)
    setSelection(id)
  }

  return (
    <>
      <p id="timeline-instructions" className={styles.instructions}>
        Select a degree or role for details.
      </p>
      <div
        className={styles.plot}
        role="group"
        aria-label="Education and work timeline"
        aria-describedby="timeline-instructions"
        style={{ "--year-count": years.length } as CSSProperties}
      >
        <div className={styles.axis} aria-hidden="true">
          <span className={styles.yearLabel}>Year</span>
          <div className={styles.years}>
            {years.map((year) => (
              <span key={year}>{year}</span>
            ))}
          </div>
        </div>
        <div className={styles.lanes}>
          {timelineLanes.map((lane) => (
            <div key={lane} className={styles.lane} data-lane={lane}>
              <h3>{lane}</h3>
              <div className={styles.track}>
                {studyWorkPeriods
                  .filter((period) => period.lane === lane)
                  .map((period, index, periods) => {
                    const start = monthIndex(period.start) - firstMonth
                    const finish = period.end ? monthIndex(period.end) + 1 - firstMonth : chartMonths
                    const next = periods[index + 1]
                    const adjacent = next && finish === monthIndex(next.start) - firstMonth
                    return (
                      <a
                        key={period.id}
                        href={`#record-${period.id}`}
                        className={styles.interval}
                        data-at-end={finish === chartMonths || undefined}
                        data-ongoing={!period.end || undefined}
                        data-adjacent={adjacent || undefined}
                        aria-label={`${period.label}, ${period.title}, ${periodDates(period)}`}
                        aria-current={selection !== null && period === current ? "location" : undefined}
                        style={
                          {
                            "--start": `${(100 * start) / chartMonths}%`,
                            "--span": `${(100 * (finish - start)) / chartMonths}%`,
                          } as CSSProperties
                        }
                      >
                        <span className={styles.intervalLabel}>
                          {period.compactLabel ? (
                            <>
                              <span className={styles.longLabel}>{period.label}</span>
                              <span className={styles.compactLabel}>{period.compactLabel}</span>
                            </>
                          ) : period.label}
                        </span>
                        <span className={styles.bar} aria-hidden="true" />
                      </a>
                    )
                  })}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.records} data-ready={selection !== null || undefined}>
        {studyWorkPeriods.map((period) => (
          <article
            key={period.id}
            id={`record-${period.id}`}
            className={styles.record}
            data-current={period === current || undefined}
            aria-labelledby={`period-${period.id}`}
            tabIndex={-1}
          >
            <p className={styles.dates}>{periodDates(period)}</p>
            <div>
              <h3 id={`period-${period.id}`}>{period.title}</h3>
              <p className={styles.affiliation}>{period.organization}</p>
              {period.details.map((detail) => (
                <p key={detail}>{detail}</p>
              ))}
              {period.link && <a href={period.link.href}>{period.link.label}</a>}
            </div>
          </article>
        ))}
      </div>
      <Coursework schoolId={current.school} onSchoolChange={selectSchool} />
    </>
  )
}
