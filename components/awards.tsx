const featured = {
  title: "David R. Cheriton Graduate Scholarship in Computer Science",
  organization: "University of Waterloo",
  year: "2027",
  amount: "CAD $10,000",
  description: "The University of Waterloo selected me in November 2026.",
  source: {
    label: "Waterloo’s scholarship criteria",
    href: "https://uwaterloo.ca/computer-science/current-graduate-students/funding-and-awards/david-r-cheriton-graduate-scholarship",
  },
}

const researchFunding = [
  {
    title: "Neuromorphic vision",
    year: "2026",
    total: "CAD $9,856",
    description: "NSERC contributed $6,000 and Dr. Roy Eagleson at Western contributed $3,856.",
    record: "https://search.open.canada.ca/grants/record/nserc-crsng%2C110_2026_2027_Q2_1952%2Ccurrent",
  },
  {
    title: "Railway predictive maintenance",
    year: "2025",
    total: "CAD $9,632",
    description: "NSERC contributed $6,000 and Dr. Yili Tang at Western contributed $3,632.",
    record: "https://search.open.canada.ca/grants/record/nserc-crsng%2C110_2025_2026_Q2_4110%2Ccurrent",
  },
]

const competition = {
  title: "First place, RAS Problem Solving Competition",
  organization: "INFORMS Railway Applications Section",
  year: "Oct 2025",
  value: "CAD $2,800 (team)",
  description: "Awarded jointly to Farzan Heidari, Tangjian Wei and me for our work on railway predictive maintenance.",
  links: [
    { label: "INFORMS competition results", href: "https://www.informs.org/Recognizing-Excellence/Community-Prizes/Railway-Applications/Rail-Applications-Section-Problem-Solving-Competition" },
    { label: "First-place certificate (PDF)", href: "/awards/informs-ras-first-place-2025.pdf" },
  ],
}

const additional = [
  {
    title: "Best .Tech Domain Name",
    organization: "Major League Hacking / Cal Hacks 12.0",
    year: "Oct 2025",
    description: "Our Roominate team won a Blue Snowball microphone and up to ten years of .Tech domain registration.",
    links: [
      { label: "Roominate’s winning entry", href: "https://devpost.com/software/roominate-vp1aqu" },
      { label: "Cal Hacks prize details", href: "https://cal-hacks-12-0.devpost.com/#prizes" },
    ],
  },
  {
    title: "UWO In-Course Scholarship (Year IV)",
    organization: "University of Western Ontario",
    year: "Oct 2025",
    value: "CAD $700",
    description: "I received this scholarship for my third-year academic results as I entered my final year of software engineering.",
    links: [
      { label: "Western scholarship terms (PDF)", href: "https://www.uwo.ca/univsec/board/minutes/2004/r0405pf_schol.pdf#page=16" },
    ],
  },
  {
    title: "Dean’s Honor List",
    organization: "University of Western Ontario",
    year: "2022–2026",
    description: "Named to the Faculty of Engineering list each academic year from 2022–23 through 2025–26.",
    links: [
      { label: "Western honor list criteria (PDF)", href: "https://www.uwo.ca/univsec/pdf/academic_policies/registration_progression_grad/deanshonors.pdf" },
    ],
  },
  {
    title: "Dean’s List, Provost’s and President’s Honor Rolls",
    organization: "University of Miami",
    year: "2021–2022",
    description: "I earned Dean’s List and Provost’s Honor Roll in fall 2021 and spring 2022, and President’s Honor Roll in fall 2021.",
    links: [
      { label: "Miami honor roll criteria", href: "https://bulletin.miami.edu/general-university-information/undergraduate-policies-and-procedures/grades/#:~:text=The%20Dean%E2%80%99s%20List%20is%20composed" },
    ],
  },
]

export function Awards() {
  return (
    <section id="awards" className="chapter" aria-labelledby="awards-title">
      <div className="fieldbook-shell">
        <h2 className="chapter-title" id="awards-title">
          Recognition and support
        </h2>
        <div className="award-record" id="cheriton-scholarship" tabIndex={-1}>
          <span className="citation-date">{featured.year}</span>
          <div>
            <h3>{featured.title}</h3>
            <p>{featured.description}</p>
            <a href={featured.source.href}>{featured.source.label}</a>
          </div>
          <strong>{featured.amount}</strong>
        </div>
        {researchFunding.map((award) => (
          <div className="award-record" key={award.year}>
            <span className="citation-date">{award.year}</span>
            <div>
              <h3>NSERC Undergraduate Student Research Award</h3>
              <p>{award.title}. {award.description}</p>
              <a href={award.record}>Public NSERC grant record</a>
            </div>
            <strong>{award.total} total</strong>
          </div>
        ))}
        <div className="award-record">
          <span className="citation-date">{competition.year}</span>
          <div>
            <h3>{competition.title}</h3>
            <p className="issuer">{competition.organization}</p>
            <p>{competition.description}</p>
            <ul className="link-line">
              {competition.links.map((link) => (
                <li key={link.href}><a href={link.href}>{link.label}</a></li>
              ))}
            </ul>
          </div>
          <strong>{competition.value}</strong>
        </div>
        <h3 className="subheading honours-heading">Other honours</h3>
        <div className="honours-list">
          {additional.map((award) => (
            <details key={award.title} className="honour">
              <summary>
                <span className="citation-date">{award.year}</span>
                <span className="honour-name">{award.title}</span>
                {award.value && <span className="honour-value">{award.value}</span>}
              </summary>
              <div className="honour-evidence">
                <p className="issuer">{award.organization}</p>
                <p>{award.description}</p>
                <ul className="link-line">
                  {award.links.map((link) => (
                    <li key={link.href}><a href={link.href}>{link.label}</a></li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
