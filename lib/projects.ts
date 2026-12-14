import { preferenceExpiry, workedExamples } from "./course-projects"

export const languages = ["Python", "C++", "Go", "VHDL", "JavaScript", "GDScript", "C#"] as const
export type Language = (typeof languages)[number]
export type ProjectCategory = "Research" | "Academic" | "Hackathon" | "Self-directed"

type ProjectLink = { label: string; href: string }

export type Project = {
  id: string
  title: string
  language: Language
  categories: ProjectCategory[]
  selected?: boolean
  year: number
  context: string
  contribution: string
  tools: string[]
  image?: string
  source: ProjectLink
  links: ProjectLink[]
}

const hanoi = "https://github.com/XitoAliferis/CS_3346-Group_Project"
const polling = "https://github.com/ckurland-uwo/wevotelive"
const roominate = "https://github.com/XitoAliferis/calhacks12"
const tradeWise = "https://github.com/XitoAliferis/TradeWise"
const todo = "https://github.com/XitoAliferis/ToDo"
const inhaler = "https://github.com/XitoAliferis/InahlerSolution"
const game = "https://github.com/XitoAliferis/TestSubject26"

export const projects: Project[] = [
  {
    id: preferenceExpiry.id,
    title: "Preference expiry",
    language: "Python",
    categories: ["Research", "Academic"],
    selected: true,
    year: preferenceExpiry.paperDate.year,
    context: `Waterloo · ${preferenceExpiry.code}`,
    contribution: "I built a benchmark for four Qwen3 models and a Python tool that checks the saved outputs, scores the responses and reproduces the results on a CPU.",
    tools: ["Qwen3", "LLM evaluation"],
    source: { label: "Code", href: `${preferenceExpiry.links.github}/blob/main/preference_expiry/replay.py` },
    links: [
      { label: "Research findings", href: `#${preferenceExpiry.id}` },
      { label: "Paper (PDF)", href: preferenceExpiry.links.manuscript },
      { label: preferenceExpiry.links.repositoryLabel, href: preferenceExpiry.links.github },
      { label: "Reproduce the results", href: preferenceExpiry.links.reproduction },
    ],
  },
  {
    id: workedExamples.id,
    title: "Subreddit rule examples",
    language: "Python",
    categories: ["Research", "Academic"],
    year: workedExamples.paperDate.year,
    context: `Waterloo · ${workedExamples.code}`,
    contribution: "I built a study interface for testing how people apply the rules of two cooking communities. I released the example bank and scripts for reproducing the two selection policies.",
    tools: ["Human-computer interaction", "Example selection"],
    image: "/work/subreddit-examples.jpg",
    source: { label: "Code", href: `${workedExamples.links.github}/tree/main/study` },
    links: [
      { label: "Research findings", href: `#${workedExamples.id}` },
      { label: "Paper (PDF)", href: workedExamples.links.manuscript },
      { label: workedExamples.links.repositoryLabel, href: workedExamples.links.github },
      workedExamples.links.supplement,
    ],
  },
  {
    id: "hanoi",
    title: "LoRA / Towers of Hanoi",
    language: "Python",
    categories: ["Research", "Academic"],
    selected: true,
    year: 2025,
    context: "Western · CS 3346 · LoRA Fine-Tuning for Algorithmic Reasoning",
    contribution: "I led the Towers of Hanoi benchmark in a four-person project. I fine-tuned Qwen2.5-1.5B-Instruct, wrote a scorer that checked each move and tracked the disks, and compared the sequences with a hosted 72B model.",
    tools: ["PyTorch", "LoRA", "Qwen2.5"],
    image: "/lora_project.png",
    source: { label: "Code", href: `${hanoi}/blob/main/Metrics/hanoi_metrics.py` },
    links: [
      { label: "Paper (PDF)", href: "/LORA_manuscript.pdf" },
      { label: "Demo", href: "https://youtu.be/mTReVHCEI8I" },
      { label: "GitHub", href: hanoi },
    ],
  },
  {
    id: "railway",
    title: "Railway maintenance",
    language: "Python",
    categories: ["Research"],
    selected: true,
    year: 2025,
    context: "Western · MoTech Group",
    contribution: "I grouped about four million wheel detector readings by wheel installation and tested predictions on later observations. Farzan Heidari, Tangjian Wei and I presented our work at INFORMS.",
    tools: ["pandas", "NumPy", "XGBoost", "TreeSHAP"],
    source: { label: "Talk", href: "https://www.youtube.com/watch?v=JdhN4NuSU6A" },
    links: [
      { label: "Research experience", href: "#record-motech" },
      { label: "Presentations", href: "#talks-railway" },
      { label: "First-place certificate (PDF)", href: "/awards/informs-ras-first-place-2025.pdf" },
    ],
  },
  {
    id: "wevotelive",
    title: "WeVoteLive",
    language: "C++",
    categories: ["Academic"],
    selected: true,
    year: 2025,
    context: "Western · SE 3313B · Operating Systems for Software Engineering",
    contribution: "I built the multithreaded C++ WebSocket server for our live polling app. Per-connection workers and a priority dispatcher sent votes, updates and results to people in the same room.",
    tools: ["C++17", "IXWebSocket", "Concurrency", "JSON"],
    image: "/wevotelive.png",
    source: { label: "Code", href: `${polling}/blob/main/server/server.cpp` },
    links: [
      { label: "GitHub", href: polling },
      { label: "Documentation", href: "https://drive.google.com/file/d/179d_QhnWB-lMiRglxjdEe4TMGukLz5bj/view?usp=sharing" },
    ],
  },
  {
    id: "pulsebook",
    title: "PulseBook",
    language: "Go",
    categories: ["Academic"],
    selected: true,
    year: 2026,
    context: "Western · SE 4450 · Software Engineering Design II capstone, 2025–26",
    contribution: "I contributed to the Go backend of our educational limit-order-book simulator. Students can place and cancel orders and watch trades change the market. I tested sign-in, session persistence and the learning tracker.",
    tools: ["HTTP", "JSON", "Order matching"],
    source: { label: "CV", href: "/Xristopher_Aliferis_Resume.pdf#page=2" },
    links: [],
  },
  {
    id: "vision",
    title: "Neuromorphic vision",
    language: "VHDL",
    categories: ["Research"],
    selected: true,
    year: 2026,
    context: "Western · Dr. Roy Eagleson",
    contribution: "I developed an eight-direction motion detector with 640 spiking neurons in fixed-point VHDL. It passed all 484 controlled simulation cases. Logan Hersen and I coauthored the research poster.",
    tools: ["GHDL", "Motion detection"],
    source: { label: "CV", href: "/Xristopher_Aliferis_Resume.pdf#page=1" },
    links: [
      { label: "Research experience", href: "#record-vision" },
      { label: "Poster citation", href: "#poster-motion" },
    ],
  },
  {
    id: "linku",
    title: "LinkU",
    language: "JavaScript",
    categories: ["Hackathon"],
    selected: true,
    year: 2025,
    context: "UC Berkeley AI Hackathon",
    contribution: "Our team prototyped a social app where personalized agents start conversations on users’ behalf. I connected profile and conversation data to Letta agents and worked on helpers that manage an agent’s persona and memory.",
    tools: ["Node.js", "Letta", "Supabase"],
    image: "/linku.png",
    source: { label: "Code", href: "https://github.com/XitoAliferis/linku-backend/blob/main/Agents/agents.js" },
    links: [
      { label: "Demo", href: "https://www.youtube.com/watch?v=Au_mroIYtKA" },
      { label: "GitHub", href: "https://github.com/braindead-dev/LinkU/tree/main" },
      { label: "Devpost", href: "https://devpost.com/software/linku/" },
      { label: "App sign-in", href: "https://linku-frontend.vercel.app/" },
    ],
  },
  {
    id: "roominate",
    title: "Roominate",
    language: "GDScript",
    categories: ["Hackathon"],
    year: 2025,
    context: "Cal Hacks 12.0 · MLH Best .Tech Domain Name",
    contribution: "Our Godot prototype turns completed tasks into progress on a virtual home. I integrated the AI assistants that break goals into smaller tasks and built the task-management logic and pop-up interface.",
    tools: ["Godot", "ASI:One", "Claude"],
    image: "/roominate.png",
    source: { label: "Code", href: `${roominate}/blob/main/scripts/task_creation.gd` },
    links: [
      { label: "Demo", href: "https://www.youtube.com/watch?v=0LMzgVUCBIg" },
      { label: "GitHub", href: roominate },
      { label: "Devpost", href: "https://devpost.com/software/roominate-vp1aqu" },
    ],
  },
  {
    id: "tradewise",
    title: "TradeWise",
    language: "Python",
    categories: ["Self-directed"],
    year: 2024,
    context: "Independent project",
    contribution: "I combined sentiment scores and technical indicators in a prototype for exploring stock price forecasts.",
    tools: ["TensorFlow", "Keras", "TextBlob"],
    image: "/tradewise.png",
    source: { label: "Code", href: `${tradeWise}/blob/main/scripts/analyseStock.py` },
    links: [{ label: "GitHub", href: tradeWise }],
  },
  {
    id: "todo",
    title: "ToDo",
    language: "JavaScript",
    categories: ["Self-directed"],
    year: 2024,
    context: "Independent project",
    contribution: "I built a reminders app with offline support and cross-device synchronization through Firebase and PostgreSQL.",
    tools: ["React", "Node.js", "Firebase", "PostgreSQL", "Tailwind CSS"],
    image: "/todo.png",
    source: { label: "Code", href: `${todo}/blob/main/client/src/Components/Reminders/Reminders.jsx` },
    links: [
      { label: "GitHub", href: todo },
      { label: "App sign-in", href: "https://to-do-ashen-xi.vercel.app/" },
    ],
  },
  {
    id: "inhaler",
    title: "Inhaler Solution",
    language: "C++",
    categories: ["Academic"],
    year: 2023,
    context: "Assistive technology project",
    contribution: "Our team built an inhaler add-on for visually impaired users. The firmware tracks puffs, updates an LED display and sounds a buzzer when the count runs low.",
    tools: ["Embedded systems", "Assistive technology"],
    image: "/inhaler.jpg",
    source: { label: "Code", href: `${inhaler}/blob/main/inhalercodefinal.cpp` },
    links: [
      { label: "GitHub", href: inhaler },
      { label: "Demo", href: "https://drive.google.com/file/d/1QZGND_idemANXYgP3tZE0WLQwf9iRZbP/view?usp=sharing" },
      { label: "Documentation", href: "https://drive.google.com/file/d/1_QP0OgfT0sJAOsP4bLkQQ1aB4gBOLZbR/view?usp=sharing" },
    ],
  },
  {
    id: "test-subject-26",
    title: "Test Subject 26",
    language: "C#",
    categories: ["Academic"],
    year: 2022,
    context: "Game design project",
    contribution: "A 3D roguelite game built in Unity with procedural level generation, turn-based combat and a story about identity.",
    tools: ["Unity", "Game design", "Procedural generation"],
    image: "/testsubject26.png",
    source: { label: "Code", href: `${game}/blob/main/Project26/Assets/Combat/Scripts/CombatManager.cs` },
    links: [
      { label: "GitHub", href: game },
      { label: "Demo", href: "https://www.youtube.com/watch?v=PmzGXjRh3Kw" },
    ],
  },
]
