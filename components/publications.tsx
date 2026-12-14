import { courseProjects, preferenceExpiry, workedExamples } from "@/lib/course-projects"

type Paper = {
  id?: string
  title: string
  shortTitle: string
  date: { year: number; month?: number }
  authors: string
  status: string
  finding?: string
  methods?: string
  sources?: { href: string; label: string }[]
}

const papers: Paper[] = [
  ...courseProjects.map((project) => ({
    id: project.id,
    title: project.title,
    shortTitle: project.shortTitle,
    date: project.paperDate,
    authors: "Xristopher Aliferis",
    status: "Course paper",
    finding: project.finding,
    methods: project.description,
    sources: [
      { href: project.links.manuscript, label: "Paper (PDF)" },
      { href: project.links.github, label: project.links.repositoryLabel },
      project.id === preferenceExpiry.id
        ? { href: preferenceExpiry.links.reproduction, label: "Reproduce results" }
        : project.links.supplement,
    ],
  })),
  {
    title: "Advancing a graph-aware social transformer for online networks: ablation studies and user preferences under changing landscapes",
    shortTitle: "Modelling online communities with text and graphs",
    status: "In preparation for the Canadian AI conference",
    date: { year: 2026 },
    authors: "X. Aliferis and R. Cohen",
    finding: "I built a baseline that combines BERT text embeddings with Node2Vec graph embeddings.",
    methods: "I repeated the downstream evaluations across five random seeds while holding the pretrained graph model fixed.",
  },
  {
    title: "LLMs for Dramaturgy in Live Performances: Cautions about Bias, Misalignment and Marginalization",
    shortTitle: "Language models in live performance",
    status: "Under review at CLIP 2027, an AAAI-27 workshop",
    date: { year: 2026 },
    authors: "R. Cohen, L. Kopp, A. Kates, R. Cao, and X. Aliferis",
  },
  {
    title: "Data Processing and Model Benchmarking for Predictive Maintenance",
    shortTitle: "Predicting railway wheel maintenance",
    status: "Unpublished internal technical report",
    date: { year: 2025 },
    authors: "X. Aliferis, Y. Tang, F. Heidari, and T. Wei",
    finding: "We tested whether models trained on earlier wheel measurements could predict later maintenance.",
    methods: "I grouped about four million readings by wheel installation so a replacement wheel started a fresh history. We combined these histories with detector and mileage records, then evaluated predictions on later observations.",
    sources: [{ href: "#talks-railway", label: "Talk and webinar" }],
  },
]

// A year-only record follows the month-dated records in that year.
const chronologicalPapers = papers.toSorted(
  (a, b) => b.date.year - a.date.year || (b.date.month ?? 0) - (a.date.month ?? 0),
)

const presentations = [
  {
    id: "poster-motion",
    title: "Circuit-Derived Spiking Networks for Motion",
    appearances: [
      { kind: "Poster", venue: "Western Engineering Undergraduate Summer Research Day, London, Ontario · Joint poster with Logan Hersen", date: "Aug 18, 2026" },
    ],
  },
  {
    id: "talks-railway",
    title: "Data Processing and Model Benchmarking for Predictive Maintenance in Railways: A Modular Pipeline Approach",
    appearances: [
      {
        kind: "Webinar",
        venue: "INFORMS Railway Applications Section, online",
        date: "Mar 16, 2026",
        links: [
          { label: "Watch the webinar", href: "https://www.youtube.com/watch?v=JdhN4NuSU6A" },
          { label: "Poster and abstract (PDF)", href: "https://higherlogicdownload.s3.amazonaws.com/INFORMS/e52cec4c-eedb-4c3b-a379-8408d89f8fc9/UploadedImages/RAS_Webinars/2026-03-10-32RasWebinar.pdf" },
        ],
      },
      {
        kind: "Competition talk",
        venue: "INFORMS Annual Meeting, Atlanta · X. Aliferis, F. Heidari, and T. Wei",
        date: "Oct 27, 2025",
        links: [
          { label: "Conference program", href: "https://connect.informs.org/railway-applications/new-item2/presentations/2025-atlanta" },
        ],
      },
    ],
  },
]

// Full-history pass rates from Table 1 and section 4 of the preference-expiry paper.
const passRates = [
  { name: "Year-blind rule", original: 100, yearOnly: 0 },
  { name: "Qwen3-4B", original: 70, yearOnly: 56 },
  { name: "Qwen3-8B", original: 92.1, yearOnly: 80.5 },
]

function DeadlineResults() {
  return (
    <figure className="deadline-results">
      <table>
        <caption>Conversations with all 12 answers correct</caption>
        <thead>
          <tr>
            <th scope="col"><span className="sr-only">Rule or model</span></th>
            <th scope="col">Original</th>
            <th scope="col">Year changed</th>
          </tr>
        </thead>
        <tbody>
          {passRates.map(({ name, original, yearOnly }) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {[original, yearOnly].map((rate, index) => (
                <td key={index}>
                  {rate}%
                  <span aria-hidden="true"><i style={{ width: `${rate}%` }} /></span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <figcaption>Both models used thinking mode. Rates average three runs.</figcaption>
    </figure>
  )
}

export function Publications() {
  return (
    <section id="publications" className="chapter" aria-labelledby="papers-title">
      <div className="fieldbook-shell" id="research">
        <h2 className="chapter-title" id="papers-title">
          Papers and presentations
        </h2>
        <h3 className="sr-only">Papers and reports</h3>
        <div className="bibliography">
          {chronologicalPapers.map((paper) => (
            <article key={paper.title} id={paper.id} className="citation" tabIndex={paper.id ? -1 : undefined}>
              <p className="citation-date">{paper.date.year}</p>
              <div className="paper-entry">
                <h4>{paper.shortTitle}</h4>
                <p className="authors">{paper.authors} · {paper.status}</p>
                {paper.finding && <p className="study-text">{paper.finding}</p>}
                {paper.sources && (
                  <ul className="link-line" aria-label={`Sources for ${paper.title}`}>
                    {paper.sources.map((source) => (
                      <li key={source.href}><a href={source.href}>{source.label}</a></li>
                    ))}
                  </ul>
                )}
                <details className="citation-details">
                  <summary>{paper.methods ? "Full citation and methods" : "Full citation"}</summary>
                  <p>{paper.authors} ({paper.date.year}). <cite>{paper.title}</cite>. {paper.status}.</p>
                  {paper.methods && <p>{paper.methods}</p>}
                </details>
              </div>
              {paper.id === preferenceExpiry.id && <DeadlineResults />}
              {paper.id === workedExamples.id && (
                <a className="study-preview" href={workedExamples.links.supplement.href}>
                  <img
                    src="/work/subreddit-examples.jpg"
                    loading="lazy"
                    width="1120"
                    height="630"
                    alt="Watch the study walkthrough showing three examples from AskCulinary and Cooking"
                  />
                </a>
              )}
            </article>
          ))}
        </div>
        <h3 className="subheading spaced">Talks and posters</h3>
        {presentations.map((item) => (
          <article key={item.id} id={item.id} className="appearance" tabIndex={-1}>
            <h4>{item.title}</h4>
            <ul>
              {item.appearances.map((appearance) => (
                <li key={appearance.kind}>
                  <p className="caption">
                    {appearance.kind} · {appearance.date}
                  </p>
                  <p>{appearance.venue}</p>
                  {"links" in appearance && (
                    <div className="link-line">
                      {appearance.links.map((link) => (
                        <a key={link.href} href={link.href}>{link.label}</a>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
