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
    note: "I traced individual railway wheels through about four million detector readings. Our team won first place at INFORMS for predicting maintenance needs.",
    linkLabel: "Our railway study",
    href: "#talks-railway",
    photo: {
      src: "/atlas/amit-chakma-engineering-building.jpg",
      width: 700,
      height: 361,
      alt: "The glass corner of the Amit Chakma Engineering Building overlooking Western Road at dusk.",
      name: "Amit Chakma Engineering Building",
      credit: "Western News",
      url: "https://news.westernu.ca/2018/10/new-3c-opens-friday/",
    },
  },
  waterloo: {
    city: "Waterloo",
    university: "University of Waterloo",
    date: "September 2026–present",
    note: "Professor Robin Cohen supervises my thesis. I found a shortcut in my NLP benchmark when a rule that ignored the year passed all 768 original test cases.",
    linkLabel: "How I tested it",
    href: "#featured-work",
    photo: {
      src: "/atlas/davis-centre.jpg",
      width: 1280,
      height: 720,
      alt: "The glass façade and red columns of the Davis Centre at Waterloo.",
      name: "Davis Centre",
      credit: "JFVoll",
      url: "https://commons.wikimedia.org/wiki/File:Davis_Centre_(University_of_Waterloo)_-_Waterloo,_ON.jpg",
    },
  },
}

type Campus = keyof typeof campusRecords
const campuses = Object.keys(campusRecords) as Campus[]

export function Hero() {
  const [campus, setCampus] = useState<Campus>("waterloo")

  return (
    <section id="home" className={styles.hero} aria-labelledby="profile-name">
      <div className="fieldbook-shell">
        <header className={styles.nameplate} id="about">
          <h1 id="profile-name">Xristopher Aliferis</h1>
          <p className={styles.bio}>
            I’m a thesis-based MMath student in computer science at the University of Waterloo.
            I study how language models follow instructions and where they go wrong.
            I earned my B.E.Sc. in Software Engineering with distinction at Western.
          </p>
          <nav className={styles.contact} aria-label="Personal links">
            <a href="mailto:xaliferi@uwaterloo.ca">Email me</a>
            <a href="https://github.com/XitoAliferis">GitHub</a>
            <a href="https://www.linkedin.com/in/xristopher-aliferis/">LinkedIn</a>
          </nav>
          <div className={styles.highlights}>
            <p className={styles.featureLink}>
              Featured work <a href="#featured-work">{featuredWork.title}</a>
            </p>
            <p>
              Most recent scholarship:{" "}
              <a href="#cheriton-scholarship">2027 David R. Cheriton Graduate Scholarship</a>
              {" · "}CAD&nbsp;$10,000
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
              {campuses.map((key) => (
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
                      <strong>
                        {key === "london" ? (
                          <svg
                            className={styles.shield}
                            viewBox="148 96 159 198"
                            width="159"
                            height="198"
                            aria-hidden="true"
                            focusable="false"
                          >
                            <defs>
                              <clipPath id="western-shield-outline">
                                <path d="M149.5 108.5 Q227.5 87 305.5 108.5 V188 C305.5 237 274 274 227.5 292.8 C181 274 149.5 237 149.5 188 Z" />
                              </clipPath>
                            </defs>
                            <image href="/atlas/western-shield.png" width="447" height="447" clipPath="url(#western-shield-outline)" />
                          </svg>
                        ) : (
                          <Image
                            src="/atlas/waterloo-shield.png"
                            width={250}
                            height={327}
                            alt=""
                            unoptimized
                            className={styles.shield}
                          />
                        )}
                        {campusRecords[key].city}
                      </strong>
                      <span>{campusRecords[key].university}</span>
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.caption} id="campus-caption" aria-live="polite" aria-atomic="true">
            {campuses.map((key) => {
              const { city, date, note, href, linkLabel, photo } = campusRecords[key]
              return (
                <div key={key} className={styles.campus} inert={campus !== key}>
                  <div className={styles.location}>
                    <h3>{city}</h3>
                    <p>{date}</p>
                  </div>
                  <div className={styles.note}>
                    <p>{note}</p>
                    <a href={href}>{linkLabel} <span aria-hidden="true">↓</span></a>
                  </div>
                  <figure className={styles.photo}>
                    <Image src={photo.src} width={photo.width} height={photo.height} unoptimized alt={photo.alt} />
                    <figcaption>
                      {photo.name} · <a href={photo.url}>{photo.credit}</a>
                      {key === "waterloo" && (
                        <> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></>
                      )}
                    </figcaption>
                  </figure>
                </div>
              )
            })}
          </div>
        </div>
        <p className={styles.credit}>
          <a href="/atlas/credits.txt">Map sources and image credits</a>
        </p>
      </div>
    </section>
  )
}
