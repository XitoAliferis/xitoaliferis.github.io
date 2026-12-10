"use client"

import { featuredWork } from "@/lib/featured-work"
import Image from "next/image"
import { useState } from "react"
import styles from "./hero.module.css"

const campusRecords = {
  london: {
    city: "London",
    university: "Western University",
    date: "2022–2026",
    note: "At Western, I prepared wheel-detector histories for a railway maintenance study. Farzan Heidari, Tangjian Wei and I presented the work at the 2025 INFORMS Annual Meeting.",
    linkLabel: "Conference program",
    href: "https://connect.informs.org/railway-applications/new-item2/presentations/2025-atlanta",
  },
  waterloo: {
    city: "Waterloo",
    university: "University of Waterloo",
    date: "September 2026–present",
    note: "Professor Robin Cohen supervises my thesis on language models and online communities. In fall 2026 I also marked assignments for CS 251, Computer Organization and Design.",
    linkLabel: "Teaching and research experience",
    href: "#experience",
  },
}

type Campus = keyof typeof campusRecords

export function Hero() {
  const [campus, setCampus] = useState<Campus>("waterloo")
  const selected = campusRecords[campus]

  return (
    <section id="home" className={styles.hero} aria-labelledby="profile-name">
      <div className="fieldbook-shell">
        <header className={styles.nameplate} id="about">
          <h1 id="profile-name">Xristopher Aliferis</h1>
          <p className={styles.bio}>
            I’m a thesis-based MMath student in computer science at the University of Waterloo. I study
            natural language processing. I earned my B.E.Sc. in Software Engineering with distinction at
            Western.
          </p>
          <nav className={styles.contact} aria-label="Personal links">
            <a href="/Xristopher_Aliferis_Resume.pdf">My CV</a>
            <a href="mailto:xaliferi@uwaterloo.ca">Email me</a>
            <a href="https://github.com/XitoAliferis">GitHub</a>
            <a href="https://www.linkedin.com/in/xristopher-aliferis/">LinkedIn</a>
          </nav>
          <div className={styles.highlights}>
            <p>
              <a href="#awards">2027 David R. Cheriton Graduate Scholarship in Computer Science</a> · CAD
              $10,000
            </p>
            <p className={styles.featureLink}>
              Featured <a href="#featured-work">{featuredWork.title}</a>
            </p>
          </div>
        </header>

        <div className={styles.atlasSpread}>
          <div className={styles.mapColumn}>
            <div className={styles.mapHeading}>
              <h2>Southern Ontario</h2>
              <span>Choose a campus</span>
            </div>
            <div className={styles.map} role="group" aria-label="University campuses in southern Ontario">
              <Image
                src="/atlas/ontario-map.png"
                width={1680}
                height={980}
                preload
                unoptimized
                alt="Lakes Huron, Erie and Ontario surround southern Ontario. London lies southwest of Waterloo."
              />
              {(Object.keys(campusRecords) as Campus[]).map((key) => (
                <div className={styles[key]} key={key}>
                  <button
                    type="button"
                    className={styles.marker}
                    aria-pressed={campus === key}
                    aria-controls="campus-caption"
                    onClick={() => setCampus(key)}
                  >
                    <span className={styles.dot} aria-hidden="true" />
                    <span className={styles.place}>
                      <strong>{campusRecords[key].city}</strong>
                      <span>{campusRecords[key].university}</span>
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.caption} id="campus-caption" aria-live="polite" aria-atomic="true">
            <div className={styles.location}>
              <h3>{selected.city}</h3>
              <p>{selected.date}</p>
            </div>
            <div className={styles.note}>
              <p>{selected.note}</p>
              <a href={selected.href}>
                {selected.linkLabel} <span aria-hidden="true">↗</span>
              </a>
            </div>
            {campus === "waterloo" ? (
              <figure className={styles.photo}>
                <Image
                  src="/atlas/davis-centre.jpg"
                  width={1280}
                  height={720}
                  unoptimized
                  alt="The glass façade and red columns of the Davis Centre at Waterloo."
                />
                <figcaption>
                  Davis Centre ·{" "}
                  <a href="https://commons.wikimedia.org/wiki/File:Davis_Centre_(University_of_Waterloo)_-_Waterloo,_ON.jpg">
                    JFVoll
                  </a>
                  {" · "}
                  <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
                </figcaption>
              </figure>
            ) : (
              <div className={styles.degree}>
                <p>Western University</p>
                <strong>Bachelor of Engineering Science</strong>
                <span>Software Engineering, with distinction</span>
              </div>
            )}
          </div>
        </div>
        <p className={styles.credit}>
          <a href="/atlas/credits.txt">Map sources and image credits</a>
        </p>
      </div>
    </section>
  )
}
