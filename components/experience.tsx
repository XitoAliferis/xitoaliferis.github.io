"use client"

import { useRef, useState, type CSSProperties } from "react"
import { monthIndex, periodDates, studyWorkPeriods, timelineLanes } from "@/lib/study-work"
import styles from "./study-work.module.css"

const firstYear = Math.min(...studyWorkPeriods.map(({ start }) => start[0]))
const firstMonth = monthIndex([firstYear, 1])

export function StudyWorkTimeline({ asOfYear }: { asOfYear: number }) {
  const lastYear = Math.max(asOfYear, ...studyWorkPeriods.map(({ start, end }) => (end ?? start)[0]))
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i)
  const chartMonths = years.length * 12
  const [selectedId, setSelectedId] = useState("waterloo")
  const selected = studyWorkPeriods.find((period) => period.id === selectedId)!
  const completeRecord = useRef<HTMLDetailsElement>(null)

  return (
    <>
      <p id="timeline-instructions" className={styles.instructions}>
        Select a period to read its dates and contribution.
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
                  .map((period) => {
                    const start = monthIndex(period.start) - firstMonth
                    const finish = period.end ? monthIndex(period.end) + 1 - firstMonth : chartMonths
                    return (
                      <button
                        key={period.id}
                        type="button"
                        className={styles.interval}
                        data-at-end={finish === chartMonths || undefined}
                        data-ongoing={!period.end || undefined}
                        aria-label={`${period.label}, ${period.title}, ${periodDates(period)}`}
                        aria-pressed={period.id === selected.id}
                        aria-controls="timeline-selection"
                        style={
                          {
                            "--start": `${(100 * start) / chartMonths}%`,
                            "--span": `${(100 * (finish - start)) / chartMonths}%`,
                          } as CSSProperties
                        }
                        onClick={() => setSelectedId(period.id)}
                      >
                        <span className={styles.intervalLabel}>{period.label}</span>
                        <span className={styles.bar} aria-hidden="true" />
                      </button>
                    )
                  })}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div id="timeline-selection" className={styles.selection} aria-live="polite" aria-atomic="true">
        <p className={styles.dates}>{periodDates(selected)}</p>
        <div>
          <h3>{selected.title}</h3>
          <p className={styles.affiliation}>{selected.organization}</p>
          <p>{selected.summary}</p>
        </div>
        <a
          className="editorial-link"
          href={`#record-${selected.id}`}
          onClick={() => {
            if (completeRecord.current) completeRecord.current.open = true
          }}
        >
          {selected.lane === "Education" ? "Education details" : "Role details"}
        </a>
      </div>
      <details ref={completeRecord} className={styles.complete}>
        <summary>All degrees and positions</summary>
        {timelineLanes.map((lane) => (
          <section key={lane} aria-label={`${lane} records`} className={styles.recordGroup}>
            <h3>{lane}</h3>
            {studyWorkPeriods
              .filter((period) => period.lane === lane)
              .map((period) => (
                <article key={period.id} id={`record-${period.id}`} tabIndex={-1} className={styles.record}>
                  <p className={styles.dates}>{periodDates(period)}</p>
                  <div>
                    <h4>{period.title}</h4>
                    <p className={styles.affiliation}>{period.organization}</p>
                    <p>{period.summary}</p>
                    {period.details.map((detail) => (
                      <p key={detail}>{detail}</p>
                    ))}
                    {period.tools && <p className={styles.tools}>{period.tools.join(", ")}</p>}
                  </div>
                </article>
              ))}
          </section>
        ))}
      </details>
    </>
  )
}
