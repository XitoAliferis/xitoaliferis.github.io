import { courseProjects } from "@/lib/course-projects"

type Paper = {
  id?: string
  title: string
  date: { year: number; month?: number }
  authors: string
  status?: string
  detail?: string
  sources?: { href: string; label: string }[]
}

const papers: Paper[] = [
  ...courseProjects.map((project) => ({
    id: project.id,
    title: project.title,
    date: project.paperDate,
    authors: "Xristopher Aliferis · Course paper",
    detail: `${project.description} ${project.finding}`,
    sources: [
      { href: project.links.manuscript, label: "Paper (PDF)" },
      { href: project.links.github, label: project.links.repositoryLabel },
      project.links.supplement,
    ],
  })),
  {
    title: "Advancing a graph-aware social transformer for online networks: ablation studies and user preferences under changing landscapes",
    status: "In preparation for the Canadian AI conference",
    date: { year: 2026 },
    authors: "X. Aliferis and R. Cohen",
    detail: "I combined BERT text embeddings with Node2Vec graph embeddings as a baseline and repeated the evaluations across five random seeds with the pretrained graph model held fixed.",
  },
  {
    title: "LLMs for Dramaturgy in Live Performances: Cautions about Bias, Misalignment and Marginalization",
    status: "Under review at CLIP 2027 (Creative AI for Live Interactive Performances), an AAAI-27 workshop",
    date: { year: 2026 },
    authors: "R. Cohen, L. Kopp, A. Kates, R. Cao, and X. Aliferis",
  },
  {
    title: "Data Processing and Model Benchmarking for Predictive Maintenance",
    status: "Unpublished internal technical report",
    date: { year: 2025 },
    authors: "X. Aliferis, Y. Tang, F. Heidari, and T. Wei",
    detail: "At Western, we combined wheel measurements, detector readings, and mileage records into a time-ordered dataset. We tested how well models trained on earlier observations predicted later maintenance outcomes.",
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
          {chronologicalPapers.map((paper) => (
            <article key={paper.title} id={paper.id} className="citation" tabIndex={paper.id ? -1 : undefined}>
              <p className="citation-date">{paper.date.year}</p>
              <div>
                <h4>{paper.title}</h4>
                <p className="authors">{paper.authors}</p>
                {paper.status && <p className="paper-status">{paper.status}</p>}
                {paper.detail && <p className="study-text">{paper.detail}</p>}
                {paper.sources && (
                  <ul className="link-line" aria-label={`Sources for ${paper.title}`}>
                    {paper.sources.map((source) => (
                      <li key={source.href}><a href={source.href}>{source.label}</a></li>
                    ))}
                  </ul>
                )}
              </div>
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
