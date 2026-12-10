"use client"

import { useSyncExternalStore, type CSSProperties } from "react"
import { monthIndex, periodDates, studyWorkPeriods, timelineLanes } from "@/lib/study-work"
import styles from "./study-work.module.css"

const firstYear = Math.min(...studyWorkPeriods.map(({ start }) => start[0]))
const firstMonth = monthIndex([firstYear, 1])

function subscribeToHashChange(onChange: () => void) {
  window.addEventListener("hashchange", onChange)
  return () => window.removeEventListener("hashchange", onChange)
}

const getHash = () => window.location.hash
const getServerHash = () => null

export function StudyWorkTimeline({ asOfYear }: { asOfYear: number }) {
  const lastYear = Math.max(asOfYear, ...studyWorkPeriods.map(({ start, end }) => (end ?? start)[0]))
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i)
  const chartMonths = years.length * 12
  const hash = useSyncExternalStore(subscribeToHashChange, getHash, getServerHash)
  const current = studyWorkPeriods.find((period) => hash === `#record-${period.id}`)?.id ?? "waterloo"

  return (
    <>
      <p id="timeline-instructions" className={styles.instructions}>
        Select a period to read about my work or studies.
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
                      <a
                        key={period.id}
                        href={`#record-${period.id}`}
                        className={styles.interval}
                        data-at-end={finish === chartMonths || undefined}
                        data-ongoing={!period.end || undefined}
                        aria-label={`${period.label}, ${period.title}, ${periodDates(period)}`}
                        aria-current={hash !== null && period.id === current ? "location" : undefined}
                        style={
                          {
                            "--start": `${(100 * start) / chartMonths}%`,
                            "--span": `${(100 * (finish - start)) / chartMonths}%`,
                          } as CSSProperties
                        }
                      >
                        <span className={styles.intervalLabel}>{period.label}</span>
                        <span className={styles.bar} aria-hidden="true" />
                      </a>
                    )
                  })}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.records}>
        {studyWorkPeriods.map((period) => (
          <article
            key={period.id}
            id={`record-${period.id}`}
            className={styles.record}
            data-default={period.id === "waterloo" || undefined}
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
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
