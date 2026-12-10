import { courseProjects } from "./course-projects"

type PublishedGrade = 90 | 91 | 92 | 93 | 94 | 95 | 96 | 97 | 98 | 99 | 100

export type Course = {
  code: string
  title: string
  grade?: PublishedGrade
  year?: string
  description?: string
  project?: { href: string; label: string }
}

export type CourseworkTerm = {
  label: string
  highlights: Course[]
  additional: Course[]
  additionalLabel?: string
}

type School = {
  name: string
  terms: CourseworkTerm[]
}

export type SchoolId = "waterloo" | "western" | "miami"

const course = (code: string, title: string, grade?: PublishedGrade): Course => ({ code, title, grade })

// These courses spanned both semesters. Keep one record and identify the duration in either view.
const business = { ...course("BUSINESS 1299E", "Business for Engineers"), year: "2022–23" }
const statics = { ...course("ENGSCI 1022Y", "Engineering Statics", 90), year: "2022–23" }
const foundations = { ...course("ENGSCI 1050", "Foundations of Engineering Practice"), year: "2022–23" }
const capstone = {
  ...course("SE 4450", "Software Engineering Design II", 98),
  year: "2025–26",
  project: { href: "/Xristopher_Aliferis_Resume.pdf#page=2", label: "PulseBook capstone in my CV (p. 2)" },
}

const projectLabels: Record<string, string> = {
  "preference-expiry": "Project on preference expiry",
  "contrast-aware-worked-examples": "Project on teaching subreddit rules",
}

export const coursework: Record<SchoolId, School> = {
  waterloo: {
    name: "Waterloo",
    terms: [
      {
        label: "Fall 2026",
        highlights: courseProjects.map((project) => ({
          code: project.code,
          title: project.course,
          description: project.courseSummary,
          project: { href: `#${project.id}`, label: projectLabels[project.id] ?? project.title },
        })),
        additional: [
          course("ACINTY 640", "Academic Integrity Module"),
          course("GS", "Continuing Graduate Studies"),
        ],
        additionalLabel: "Other enrolments",
      },
    ],
  },
  western: {
    name: "Western",
    terms: [
      {
        label: "Winter 2026",
        highlights: [
          course("ECE 3390B", "Hardware/Software Co-Design", 99),
          course("COMPSCI 3388B", "Computer Graphics I", 96),
          course("SE 4455B", "Cloud Computing", 95),
        ],
        additional: [capstone, course("COMPSCI 4483B", "Game Design")],
      },
      {
        label: "Fall 2025",
        highlights: [
          {
            ...course("COMPSCI 3346A", "Introduction to Artificial Intelligence", 98),
            project: { href: "/LORA_manuscript.pdf", label: "Paper on testing LoRA with the Tower of Hanoi" },
          },
          capstone,
          course("SE 4452A", "Software Testing and Maintenance", 96),
        ],
        additional: [
          course("SE 4472A", "Information Security", 92),
          course("ELI 4110F", "The Ethical Engineer", 95),
          course("CGS 1023F", "Introduction to Global Development", 91),
        ],
      },
      {
        label: "Winter 2025",
        highlights: [
          course("SE 3353B", "Human-Computer Interface Design", 92),
          course("ECE 3375B", "Microprocessors and Microcomputers", 100),
          course("SE 3350B", "Software Engineering Design I", 100),
        ],
        additional: [
          {
            ...course("SE 3313B", "Operating Systems for Software Engineering", 96),
            project: {
              href: "https://github.com/ckurland-uwo/wevotelive/blob/main/server/server.cpp",
              label: "WeVoteLive server code",
            },
          },
          course("SE 3314B", "Computer Networks Applications", 94),
          course("PHYSICS 2300B", "Quantum Computation"),
        ],
      },
      {
        label: "Fall 2024",
        highlights: [
          course("SE 3310A", "Theoretical Foundations of Software Engineering", 96),
          course("SE 3309A", "Database Management Systems", 90),
          course("ECE 4436A", "Networking", 97),
        ],
        additional: [
          course("SE 3316A", "Web Technologies", 95),
          course("SE 3352A", "Software Requirements and Analysis", 98),
          course("SE 3351A", "Software Project and Process Management", 93),
        ],
      },
      {
        label: "Winter 2024",
        highlights: [
          course("SE 2250B", "Software Construction", 94),
          course("SE 2203B", "Software Design"),
          course("ECE 2238B", "Introduction to Electrical Engineering", 92),
        ],
        additional: [
          course("NMM 2276B", "Applied Mathematics for Electrical and Mechanical Engineering III"),
          course("WRITING 2130G", "Building Better (Communication) Bridges: Rhetoric and Professional Communication for Engineers"),
        ],
      },
      {
        label: "Fall 2023",
        highlights: [
          course("SE 2205A", "Algorithms and Data Structures", 92),
          course("SE 2202A", "Scripting Programming Language Fundamentals", 92),
          course("ECE 2277A", "Digital Logic Systems", 90),
        ],
        additional: [
          course("MATH 2151A", "Discrete Structures for Engineering", 90),
          course("NMM 2270A", "Applied Mathematics for Engineering II"),
          course("STATS 2141A", "Applied Probability and Statistics for Engineers"),
        ],
      },
      {
        label: "Winter 2023",
        highlights: [
          course("NMM 1411B", "Linear Algebra with Numerical Analysis for Engineers"),
          course("NMM 1414B", "Calculus for Engineers II"),
          foundations,
        ],
        additional: [course("PHYSICS 1402B", "Physics for Engineering Students II"), statics, business],
      },
      {
        label: "Fall 2022",
        highlights: [foundations, statics, course("ENGSCI 1021A", "Properties of Materials in Engineering")],
        additional: [course("CHEM 1302A", "Discovering Chemical Energetics"), business],
      },
    ],
  },
  miami: {
    name: "Miami",
    terms: [
      {
        label: "Spring 2022",
        highlights: [
          course("ECE 218", "Data Structures"),
          course("MTH 161", "Calculus I"),
          course("PHY 221", "University Physics I"),
        ],
        additional: [course("ENG 107", "English Composition II: Science and Technology")],
      },
      {
        label: "Fall 2021",
        highlights: [
          course("ECE 118", "Introduction to Programming"),
          course("ECE 111", "Introduction to Engineering I"),
          course("MTH 108", "Precalculus Mathematics II"),
        ],
        additional: [
          course("ENG 105", "English Composition I"),
          course("UMX 100", "The University of Miami Experience"),
        ],
      },
    ],
  },
}
