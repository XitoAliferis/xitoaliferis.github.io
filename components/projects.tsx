"use client"

import { useState } from "react"
import { ProjectEvidence } from "./project-evidence"
import styles from "./projects.module.css"

type ProjectType = "Research" | "Hackathon" | "Self-Directed" | "Academic"
type LinkName = "source" | "github" | "demo" | "live" | "devpost" | "documentation" | "manuscript"
interface Project {
  title: string
  description: string
  tags: string[]
  image?: string
  year: number
  type: ProjectType
  context?: string
  courseCode?: string
  recognition?: string
  links: Partial<Record<LinkName, string>>
}

const projects: Project[] = [
  {
    title: "PulseBook",
    description: "I contributed to the Go backend of our educational limit-order-book simulator. Students can place and cancel orders and watch how trades change the market. I tested sign-in, session persistence, and the learning tracker.",
    tags: ["Go", "HTTP", "JSON", "Order matching"],
    year: 2026, type: "Academic", courseCode: "SE 4450", context: "Western · Software Engineering Design II capstone, 2025–26",
    links: {},
  },
  {
    title: "LoRA Fine-Tuning for Algorithmic Reasoning",
    description: "In a four-person course project, I led the Towers of Hanoi benchmark and ran LoRA fine-tuning experiments with Qwen2.5-1.5B-Instruct. I checked whether each move was legal and compared the model’s predicted move sequences with those of a hosted 72B model.",
    tags: ["Python", "PyTorch", "LoRA", "Qwen2.5"], image: "/lora_project.png", year: 2025, type: "Research", courseCode: "CS 3346", context: "Western · Introduction to Artificial Intelligence",
    links: { demo: "https://youtu.be/mTReVHCEI8I", manuscript: "/LORA_manuscript.pdf", github: "https://github.com/XitoAliferis/CS_3346-Group_Project" },
  },
  {
    title: "Roominate",
    description: "Our Godot prototype turns completed tasks into progress on a virtual home. I integrated the AI assistants that break goals into smaller tasks and built the task-management logic and pop-up interface.",
    tags: ["Godot", "AI", "Gamification", "ASI:One", "Claude"], image: "/roominate.png", year: 2025, type: "Hackathon", context: "Cal Hacks 12.0", recognition: "MLH - Best .Tech Domain Name",
    links: { source: "https://github.com/XitoAliferis/calhacks12/blob/main/scripts/task_creation.gd", github: "https://github.com/XitoAliferis/calhacks12", demo: "https://www.youtube.com/watch?v=0LMzgVUCBIg", devpost: "https://devpost.com/software/roominate-vp1aqu" },
  },
  {
    title: "LinkU",
    description: "Our team prototyped a social app where personalized agents start conversations on users’ behalf. I worked on the app and connected profile and conversation data to Letta agents using JavaScript APIs and Supabase.",
    tags: ["JavaScript", "Node.js", "Letta", "Supabase"], image: "/linku.png", year: 2025, type: "Hackathon", context: "UC Berkeley AI Hackathon 2025",
    links: { github: "https://github.com/braindead-dev/LinkU/tree/main", demo: "https://www.youtube.com/watch?v=Au_mroIYtKA", live: "https://linku-frontend.vercel.app/", devpost: "https://devpost.com/software/linku/" },
  },
  {
    title: "WeVoteLive",
    description: "I built the multithreaded C++ WebSocket server for our live polling app. Per-connection workers and a priority dispatcher sent votes, poll updates, and results to people in the same room.",
    tags: ["C++17", "IXWebSocket", "Concurrency", "JSON"], image: "/wevotelive.png", year: 2025, type: "Academic", courseCode: "SE 3313B", context: "Western · Operating Systems for Software Engineering",
    links: { github: "https://github.com/ckurland-uwo/wevotelive", live: "https://wevotelive.azurestudios.ca/", documentation: "https://drive.google.com/file/d/179d_QhnWB-lMiRglxjdEe4TMGukLz5bj/view?usp=sharing" },
  },
  {
    title: "TradeWise", description: "A stock-analysis prototype that combines sentiment scores and technical indicators to explore price forecasts.", tags: ["Python", "TensorFlow", "Keras", "TextBlob"], image: "/tradewise.png", year: 2024, type: "Self-Directed", links: { source: "https://github.com/XitoAliferis/TradeWise/blob/main/scripts/analyseStock.py", github: "https://github.com/XitoAliferis/TradeWise" },
  },
  {
    title: "ToDo", description: "A full-stack reminders and productivity web app supporting offline mode and cross-device synchronization via Firebase and PostgreSQL.", tags: ["React", "Node.js", "Firebase", "PostgreSQL", "TailwindCSS"], image: "/todo.png", year: 2024, type: "Self-Directed", links: { source: "https://github.com/XitoAliferis/ToDo/blob/main/client/src/Components/Reminders/Reminders.jsx", github: "https://github.com/XitoAliferis/ToDo", live: "https://to-do-ashen-xi.vercel.app/" },
  },
  {
    title: "Inhaler Solution", description: "An assistive add-on device for inhalers designed for visually impaired users, integrating LED and audio feedback with a built-in puff counter.", tags: ["C++", "Embedded Systems", "Assistive Tech"], image: "/inhaler.jpg", year: 2023, type: "Academic", links: { github: "https://github.com/XitoAliferis/InahlerSolution", demo: "https://drive.google.com/file/d/1QZGND_idemANXYgP3tZE0WLQwf9iRZbP/view?usp=sharing", documentation: "https://drive.google.com/file/d/1_QP0OgfT0sJAOsP4bLkQQ1aB4gBOLZbR/view?usp=sharing" },
  },
  {
    title: "Test Subject 26", description: "A 3D roguelite game built in Unity, featuring procedural generation, turn-based combat, and a narrative-driven exploration of identity.", tags: ["C#", "Unity", "Game Design", "Procedural Generation"], image: "/testsubject26.png", year: 2022, type: "Academic", links: { source: "https://github.com/XitoAliferis/TestSubject26/blob/main/Project26/Assets/Combat/Scripts/CombatManager.cs", github: "https://github.com/XitoAliferis/TestSubject26", demo: "https://www.youtube.com/watch?v=PmzGXjRh3Kw" },
  },
]

const filters: Array<"All" | ProjectType> = ["All", "Research", "Self-Directed", "Hackathon", "Academic"]
const labels: Record<LinkName, string> = {
  source: "Source file",
  github: "GitHub",
  demo: "Demo",
  live: "Live site",
  devpost: "Devpost",
  documentation: "Documentation",
  manuscript: "Paper",
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All")
  const filtered = projects.filter(
    (project) => filter === "All" || project.type === filter || (filter === "Academic" && project.courseCode),
  )

  return (
    <section id="projects" className="chapter" aria-labelledby="projects-title">
      <div className="fieldbook-shell">
        <h2 id="projects-title" className="chapter-title">
          Projects and evidence
        </h2>
        <ProjectEvidence />
        <details className={styles.archive}>
          <summary>Browse {projects.length} project profiles</summary>
          <div className={styles.filters} role="group" aria-label="Filter project archive">
            {filters.map((choice) => (
              <button
                type="button"
                key={choice}
                aria-pressed={filter === choice}
                onClick={() => setFilter(choice)}
              >
                {choice}
              </button>
            ))}
          </div>
          <div className={styles.archiveList}>
            {filtered.map((project) => (
              <article key={project.title} className={styles.archiveProject}>
                <div className={styles.projectTop}>
                  <h3>{project.title}</h3>
                  <span>{project.year}</span>
                </div>
                <p className={styles.context}>
                  {[project.courseCode, project.context ?? project.type].filter(Boolean).join(" · ")}
                </p>
                {project.image && <img className={styles.thumb} src={project.image} alt="" loading="lazy" />}
                <p className={styles.description}>{project.description}</p>
                {project.recognition && <p className={styles.recognition}>{project.recognition}</p>}
                <p className={styles.tags}>{project.tags.join(" · ")}</p>
                {Object.keys(project.links).length > 0 && (
                  <div className={styles.sourceLinks}>
                    {(Object.entries(project.links) as [LinkName, string][]).map(([name, href]) => (
                      <a
                        key={name}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${labels[name]} for ${project.title}`}
                      >
                        {labels[name]}
                      </a>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
          <p className={styles.toolkit}>
            My broader toolkit includes C, C#, TypeScript, PyTorch, TensorFlow, React, Next.js, Node.js and
            MATLAB, along with FPGA development.
          </p>
        </details>
      </div>
    </section>
  )
}
