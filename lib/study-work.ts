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
  details: string[]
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
    details: [
      "I studied computer engineering for a year before transferring to Western with a 3.95/4.0 GPA. I made the Dean’s List and the Provost’s Honor Roll both terms, and the President’s Honor Roll in fall 2021.",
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
    details: [
      "I graduated with Distinction in Software Engineering (Bachelor of Engineering Science), with a 90.11% average. I made the Dean’s Honor List all four years.",
      "My courses included artificial intelligence, human–computer interface design, algorithms and data structures, and microprocessors.",
    ],
  },
  {
    id: "waterloo",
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
    lane: "Industry",
    label: "BDO Lixar",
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
    lane: "Industry",
    label: "Med-Eng",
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
    lane: "Industry",
    label: "1VALET",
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
    lane: "Research",
    label: "MoTech",
    title: "Undergraduate Research Student, Railway Predictive Maintenance",
    organization: "MoTech Group, Western University · Dr. Yili Tang",
    start: [2025, 5],
    end: [2025, 8],
    details: [
      "I processed about four million wheel-profile detector readings in Python using pandas and NumPy. I grouped readings by wheel installation so each replacement wheel started a new history.",
      "I combined wheel measurements with impact, truck hunting and mileage records to build monthly features. I benchmarked wheel-failure prediction models, evaluating tree models on records collected after training.",
      "For the manuscript, I ran TreeSHAP and masked groups of features to test which inputs a five-class XGBoost model relied on. I analysed 344 features across 54,146 validation records.",
    ],
  },
  {
    id: "vision",
    lane: "Research",
    label: "Vision lab",
    title: "Undergraduate Research Student, Neuromorphic Vision",
    organization: "Western University · Dr. Roy Eagleson",
    start: [2026, 5],
    end: [2026, 8],
    details: [
      "I built a 640-neuron network in fixed-point VHDL to detect motion in eight directions. It passed all 484 controlled simulation trials with stationary inputs and movements of one cell. Logan Hersen and I coauthored the poster.",
      "I checked a separate Kria KV260 FPGA prototype against Python and GHDL reference outputs on 150 traffic frames. In parallel, I used Python, OpenCV and COLMAP to reconstruct a 3D head mesh from photographs taken at different angles.",
    ],
  },
  {
    id: "cs251",
    lane: "Teaching",
    label: "CS 251",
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
