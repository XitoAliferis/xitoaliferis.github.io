export const timelineLanes = ["Education", "Industry", "Research", "Teaching"] as const

type YearMonth = readonly [year: number, month: number]
export type StudyWorkPeriod = {
  id: string
  lane: (typeof timelineLanes)[number]
  label: string
  title: string
  organization: string
  start: YearMonth
  end?: YearMonth
  summary: string
  details: string[]
  tools?: string[]
}

export const studyWorkPeriods: StudyWorkPeriod[] = [
  {
    id: "miami",
    lane: "Education",
    label: "Miami",
    title: "University of Miami",
    organization: "College of Engineering",
    start: [2021, 9],
    end: [2022, 5],
    summary: "I studied computer engineering for my first year before transferring to Western.",
    details: [
      "I transferred with a 3.95/4.0 GPA. I earned a place on the Dean’s List and the Provost’s Honor Roll both terms, and on the President’s Honor Roll in fall 2021.",
    ],
  },
  {
    id: "western",
    lane: "Education",
    label: "Western",
    title: "Western University",
    organization: "Department of Electrical and Computer Engineering",
    start: [2022, 9],
    end: [2026, 6],
    summary: "I earned a Bachelor of Engineering Science in Software Engineering with Distinction.",
    details: [
      "I graduated in June 2026 with a 90.11% average and made the Dean’s Honor List in all four years. My coursework included artificial intelligence, human–computer interface design, algorithms and data structures, and microprocessors.",
    ],
  },
  {
    id: "waterloo",
    lane: "Education",
    label: "Waterloo",
    title: "University of Waterloo",
    organization: "David R. Cheriton School of Computer Science",
    start: [2026, 9],
    summary:
      "I’m pursuing a thesis-based Master of Mathematics in Computer Science under Professor Robin Cohen’s supervision.",
    details: ["I study full time and expect to finish in August 2028."],
  },
  {
    id: "bdo",
    lane: "Industry",
    label: "BDO Lixar",
    title: "Software Developer Intern",
    organization: "BDO Lixar",
    start: [2022, 6],
    end: [2022, 9],
    summary: "I prepared CSV and JSON data for machine-learning and text-analysis tasks.",
    details: [
      "I used NLTK to split text into tokens and stem words, then built TF-IDF features and visualized word frequencies.",
    ],
    tools: ["Python", "NLTK", "Scikit-learn", "TF-IDF"],
  },
  {
    id: "med-eng",
    lane: "Industry",
    label: "Med-Eng",
    title: "Software Engineering Intern",
    organization: "Med-Eng",
    start: [2023, 5],
    end: [2023, 8],
    summary: "I built Windows and Android tools for device setup and synchronized recording.",
    details: [
      "The C# Windows application used scrcpy and ADB to configure devices and stream video. The Kotlin companion app transferred live audio for synchronized playback.",
    ],
    tools: ["C#", "Kotlin", "Android", "ADB"],
  },
  {
    id: "1valet",
    lane: "Industry",
    label: "1VALET",
    title: "Software Developer Intern",
    organization: "1VALET",
    start: [2024, 5],
    end: [2024, 8],
    summary: "I connected 1VALET’s smart-building notifications to Alexa.",
    details: [
      "I integrated an Alexa Skill with the C#/.NET backend so a delivery or a visitor at the door could trigger a notification through Alexa.",
    ],
    tools: ["C#", ".NET", "Alexa SDK", "REST APIs"],
  },
  {
    id: "motech",
    lane: "Research",
    label: "MoTech",
    title: "Undergraduate Research Student, Railway Predictive Maintenance",
    organization: "MoTech Group, Western University · Dr. Yili Tang",
    start: [2025, 5],
    end: [2025, 8],
    summary:
      "I processed about four million wheel-profile detector readings for our team’s first-place entry in the INFORMS RAS Problem Solving Competition.",
    details: [
      "I grouped readings by wheel installation so that a replacement wheel started a new history. I combined wheel measurements with impact, truck hunting, and mileage records to build monthly features.",
      "I benchmarked models for wheel failure prediction. We evaluated tree models on records collected after the training period.",
      "In follow-up work for the manuscript, I ran TreeSHAP and masked groups of features to test which inputs a five-class XGBoost model relied on. The analysis covered 344 features and 54,146 validation records.",
    ],
    tools: ["Python", "XGBoost", "TreeSHAP", "pandas", "NumPy"],
  },
  {
    id: "vision",
    lane: "Research",
    label: "Vision lab",
    title: "Undergraduate Research Student, Neuromorphic Vision",
    organization: "Western University · Dr. Roy Eagleson",
    start: [2026, 5],
    end: [2026, 8],
    summary: "I built a spiking network in fixed-point VHDL to detect motion in eight directions.",
    details: [
      "The 640-neuron network passed all 484 controlled simulation trials, covering stationary inputs and movements of one cell. Logan Hersen and I coauthored the poster on this work.",
      "I checked a separate Kria KV260 FPGA prototype against Python and GHDL reference outputs on 150 traffic frames.",
      "For a parallel project, I used Python, OpenCV, and COLMAP to reconstruct a 3D head mesh from photographs taken at different angles.",
    ],
    tools: ["VHDL", "GHDL", "Kria KV260", "Python", "OpenCV", "COLMAP"],
  },
  {
    id: "cs251",
    lane: "Teaching",
    label: "CS 251",
    title: "Teaching Assistant, CS 251",
    organization: "David R. Cheriton School of Computer Science, University of Waterloo",
    start: [2026, 9],
    end: [2026, 12],
    summary: "I mark assignments and exams for Computer Organization and Design.",
    details: [
      "My duties for this 150-student course include marking six assignments and marking and proctoring the midterm and final exams.",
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
