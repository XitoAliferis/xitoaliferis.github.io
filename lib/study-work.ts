import type { SchoolId } from "./coursework"

export const timelineLanes = ["Education", "Industry", "Research", "Teaching"] as const

type YearMonth = readonly [year: number, month: number]
export type StudyWorkPeriod = {
  id: string
  lane: (typeof timelineLanes)[number]
  school: SchoolId
  label: string
  compactLabel?: string
  title: string
  organization: string
  start: YearMonth
  end?: YearMonth
  details: string[]
  link?: { href: string; label: string }
}

export const studyWorkPeriods: StudyWorkPeriod[] = [
  {
    id: "miami",
    school: "miami",
    lane: "Education",
    label: "Miami",
    title: "University of Miami",
    organization: "College of Engineering",
    start: [2021, 9],
    end: [2022, 5],
    details: [
      "I studied computer engineering for a year before transferring to Western with a 3.95/4.0 GPA. I made the Dean’s List and the Provost’s Honor Roll both terms, and the President’s Honor Roll in fall 2021.",
    ],
  },
  {
    id: "western",
    school: "western",
    lane: "Education",
    label: "Western",
    title: "Western University",
    organization: "Department of Electrical and Computer Engineering",
    start: [2022, 9],
    end: [2026, 6],
    details: [
      "I graduated with Distinction in Software Engineering (Bachelor of Engineering Science), with a 90.11% average. I made the Dean’s Honor List all four years.",
    ],
  },
  {
    id: "waterloo",
    school: "waterloo",
    lane: "Education",
    label: "Waterloo",
    title: "University of Waterloo",
    organization: "David R. Cheriton School of Computer Science",
    start: [2026, 9],
    details: [
      "I’m pursuing a full-time, thesis-based Master of Mathematics in Computer Science with Professor Robin Cohen. I expect to finish in August 2028.",
      "I attend the NSERC CREATE Responsible AI seminars through Toronto Metropolitan University and completed TCPS 2 research ethics training in October 2026.",
    ],
  },
  {
    id: "bdo",
    school: "miami",
    lane: "Industry",
    label: "BDO · NLP",
    compactLabel: "BDO\nNLP",
    title: "Software Developer Intern",
    organization: "BDO Lixar",
    start: [2022, 6],
    end: [2022, 9],
    details: [
      "I prepared CSV and JSON data for machine learning and text analysis in Python. I used NLTK to tokenize and stem text, then built TF-IDF features with scikit-learn and visualized word frequencies.",
    ],
  },
  {
    id: "med-eng",
    school: "western",
    lane: "Industry",
    label: "Med-Eng · C#",
    compactLabel: "Med-Eng\nC#",
    title: "Software Engineering Intern",
    organization: "Med-Eng",
    start: [2023, 5],
    end: [2023, 8],
    details: [
      "I built a C# Windows application that used scrcpy and ADB to configure Android devices and stream video. My Kotlin companion app transferred live audio for synchronized playback.",
    ],
  },
  {
    id: "1valet",
    school: "western",
    lane: "Industry",
    label: "1VALET · Alexa",
    compactLabel: "1VALET\nAlexa",
    title: "Software Developer Intern",
    organization: "1VALET",
    start: [2024, 5],
    end: [2024, 8],
    details: [
      "I connected the smart-building backend to an Alexa Skill so a delivery or a visitor at the door could trigger a notification. I worked with C#/.NET, the Alexa SDK and REST APIs.",
    ],
  },
  {
    id: "motech",
    school: "western",
    lane: "Research",
    label: "Railway ML",
    title: "Undergraduate Research Student, Railway Predictive Maintenance",
    organization: "MoTech Group, Western University · Dr. Yili Tang",
    start: [2025, 5],
    end: [2025, 8],
    details: [
      "I grouped about four million detector readings by wheel installation so each replacement wheel started a new history. I built monthly features in Python and tested failure predictions on later records.",
      "I used TreeSHAP and masked groups of features to check which of 344 inputs an XGBoost model relied on across 54,146 validation records.",
    ],
    link: { href: "#talks-railway", label: "Railway webinar and conference talk" },
  },
  {
    id: "vision",
    school: "western",
    lane: "Research",
    label: "Neuromorphic vision",
    compactLabel: "Vision",
    title: "Undergraduate Research Student, Neuromorphic Vision",
    organization: "Western University · Dr. Roy Eagleson",
    start: [2026, 5],
    end: [2026, 8],
    details: [
      "I built a 640-neuron network in fixed-point VHDL to detect motion in eight directions. It passed all 484 controlled simulation trials with stationary inputs and movements of one cell. Logan Hersen and I coauthored the poster.",
      "I checked a separate Kria KV260 FPGA prototype against Python and GHDL reference outputs on 150 traffic frames. In parallel, I used Python, OpenCV and COLMAP to reconstruct a 3D head mesh from photographs taken at different angles.",
    ],
    link: { href: "#poster-motion", label: "Motion detection poster" },
  },
  {
    id: "nlp",
    school: "waterloo",
    lane: "Research",
    label: "Waterloo NLP",
    compactLabel: "NLP",
    title: "Graduate research in natural language processing",
    organization: "University of Waterloo · Professor Robin Cohen",
    start: [2026, 9],
    details: [
      "I study how language models follow changing instructions. In my first experiment I kept both requests visible and changed only the deadline to test which instruction the model followed.",
      "For a separate study of online communities, I combined BERT text embeddings with Node2Vec graph embeddings and repeated the evaluations across five random seeds.",
    ],
    link: { href: "#preference-expiry", label: "When Does a Preference Expire?" },
  },
  {
    id: "cs251",
    school: "waterloo",
    lane: "Teaching",
    label: "CS 251 · TA",
    compactLabel: "CS 251",
    title: "Teaching Assistant, CS 251",
    organization: "David R. Cheriton School of Computer Science, University of Waterloo",
    start: [2026, 9],
    end: [2026, 12],
    details: [
      "For the 150-student Computer Organization and Design course, I help mark six assignments, the midterm and the final. I also proctor both exams.",
    ],
  },
]

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "June", "July", "Aug", "Sept", "Oct", "Nov", "Dec"]

export function periodDates({ start, end }: StudyWorkPeriod) {
  const first = monthNames[start[1] - 1]
  if (!end) return `${first} ${start[0]} – present`
  const last = monthNames[end[1] - 1]
  return start[0] === end[0] ? `${first}–${last} ${end[0]}` : `${first} ${start[0]} – ${last} ${end[0]}`
}

export function monthIndex([year, month]: YearMonth) {
  return year * 12 + month - 1
}
