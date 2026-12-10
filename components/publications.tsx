import { courseProjects } from "@/lib/course-projects"

const manuscripts = [
  {
    title: "Advancing a graph-aware social transformer for online networks: ablation studies and user preferences under changing landscapes",
    status: "Working paper in preparation",
    year: "2026",
    authors: "X. Aliferis and R. Cohen",
    detail: "Robin Cohen and I are preparing this paper for the Canadian AI conference.",
  },
  {
    title: "LLMs for Dramaturgy in Live Performances: Cautions about Bias, Misalignment and Marginalization",
    status: "Workshop submission under review",
    year: "2026",
    authors: "R. Cohen, L. Kopp, A. Kates, R. Cao, and X. Aliferis",
    detail: "Submitted to Creative AI for Live Interactive Performances (CLIP 2027), a workshop at AAAI-27.",
  },
  {
    title: "Data Processing and Model Benchmarking for Predictive Maintenance",
    status: "Unpublished internal technical report",
    year: "2025",
    authors: "X. Aliferis, Y. Tang, F. Heidari, and T. Wei",
    detail: "At Western, we combined wheel measurements, detector readings, and mileage records into a time-ordered dataset. We tested how well models trained on earlier observations predicted later maintenance outcomes.",
  },
]

const presentations = [
  {
    title: "Circuit-Derived Spiking Networks for Motion",
    appearances: [
      { kind: "Poster", venue: "Western Engineering Undergraduate Summer Research Day, London, Ontario · Joint poster with Logan Hersen", date: "Aug 18, 2026" },
    ],
  },
  {
    title: "Data Processing and Model Benchmarking for Predictive Maintenance in Railways: A Modular Pipeline Approach",
    appearances: [
      { kind: "Webinar", venue: "INFORMS Railway Applications Section, online", date: "Mar 16, 2026", link: { label: "Watch the webinar", href: "https://www.youtube.com/watch?v=JdhN4NuSU6A" } },
      { kind: "Competition talk", venue: "INFORMS Annual Meeting, Atlanta · X. Aliferis, F. Heidari, and T. Wei", date: "Oct 27, 2025", link: { label: "Conference program", href: "https://connect.informs.org/railway-applications/new-item2/presentations/2025-atlanta" } },
    ],
  },
]

export function Publications() {
  return (
    <section id="publications" className="chapter" aria-labelledby="papers-title">
      <div className="fieldbook-shell" id="research">
        <h2 className="chapter-title" id="papers-title">
          Papers and presentations
        </h2>
        <h3 className="subheading">Papers and reports</h3>
        <div className="bibliography">
          {courseProjects.map((paper) => (
            <article key={paper.id} id={paper.id} className="citation" tabIndex={-1}>
              <div className="citation-date course-citation">
                <span>{paper.term}</span>
                <span className="date-divider" aria-hidden="true">
                  {" "}
                  ·{" "}
                </span>
                <span>{paper.code}</span>
              </div>
              <div>
                <h4>
                  <a href={paper.links.manuscript}>{paper.title}</a>
                </h4>
                <p className="authors">Xristopher Aliferis</p>
                <details className="evidence-detail">
                  <summary>Study and findings</summary>
                  <div>
                    <p>{paper.description}</p>
                    <p>{paper.finding}</p>
                  </div>
                </details>
                <div className="link-line">
                  <a href={paper.links.manuscript}>Paper</a>
                  <a href={paper.links.github}>GitHub</a>
                  <a href={paper.links.supplement.href}>{paper.links.supplement.label}</a>
                </div>
              </div>
            </article>
          ))}
          {manuscripts.map((paper) => (
            <article key={paper.title} className="citation">
              <p className="citation-date">{paper.year}</p>
              <div>
                <h4>{paper.title}</h4>
                <p className="authors">{paper.authors}</p>
                <details className="evidence-detail">
                  <summary>{paper.status}</summary>
                  <div>
                    <p>{paper.detail}</p>
                  </div>
                </details>
              </div>
            </article>
          ))}
        </div>
        <h3 className="subheading spaced">Talks and posters</h3>
        {presentations.map((item) => (
          <article key={item.title} className="appearance">
            <h4>{item.title}</h4>
            <ul>
              {item.appearances.map((appearance) => (
                <li key={appearance.kind}>
                  <p className="caption">
                    {appearance.kind} · {appearance.date}
                  </p>
                  <p>{appearance.venue}</p>
                  {"link" in appearance && appearance.link && (
                    <a href={appearance.link.href}>{appearance.link.label}</a>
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
