const expiryRepository = "https://github.com/XitoAliferis/preference-expiry"
const examplesRepository = "https://github.com/XitoAliferis/contrast-aware-worked-examples"

export const preferenceExpiry = {
  id: "preference-expiry",
  code: "CS 886",
  shortTitle: "A year-blind shortcut in language model evaluation",
  term: "Fall 2026",
  paperDate: { year: 2026, month: 12 },
  course: "Topics in Language Models",
  courseSummary: "We studied how language models learn and generate text, and how to interpret and evaluate them. My talks covered finding features with sparse autoencoders and steering model outputs with activation addition.",
  title: "When Does a Preference Expire? Matched Deadline Edits Expose a Year-Blind Shortcut",
  description: "I kept a standing preference and a temporary request visible to four Qwen3 models. Each conversation had 12 questions covering two deadlines, three query dates and two orders of the instructions. I averaged each model’s pass rate over three decoding seeds.",
  finding: "A rule that ignored the year passed all 768 original cases. When I varied only the expiry year, it failed all 128 cases. Qwen3-8B with thinking enabled still passed 80.5% on average.",
  links: {
    github: expiryRepository,
    repositoryLabel: "Code and data",
    manuscript: "/work/preference-expiry.pdf",
    reproduction: `${expiryRepository}/blob/main/docs/paper-results.md`,
    supplement: { label: "Raw outputs", href: `${expiryRepository}/releases/tag/v1.2.0` },
  },
}

export const workedExamples = {
  id: "contrast-aware-worked-examples",
  shortTitle: "Learning subreddit rules from examples",
  code: "CS 889",
  term: "Fall 2026",
  paperDate: { year: 2026, month: 12 },
  course: "Research Methods in HCI",
  courseSummary: "We studied experiments, interviews and usability testing. I presented Wang et al.’s smartwatch study and asked whether accepting more AI recommendations meant making better decisions. In my project talk, I demonstrated the interface for judging subreddit replies.",
  title: "Do Contrast-Aware Worked Examples Help People Apply Subreddit Rules to New Replies? A Fixed-Budget Comparison of Two Worked-Example Selection Policies",
  description: "I compared two ways to select three examples for r/AskCulinary and r/Cooking. Both favoured relevance and variety. One also favoured examples the communities judged differently. On new replies, agreement with one reviewer averaged 85.4% after contrast-aware examples and 90.8% after baseline examples. The approximate 95% interval for the difference was −21.7 to +10.9 percentage points.",
  finding: "Eleven people tried applying subreddit rules to new replies. Showing more examples where the communities disagreed gave no clear advantage in this small study.",
  links: {
    github: examplesRepository,
    repositoryLabel: "Study materials",
    manuscript: "/work/contrast-aware-worked-examples.pdf",
    supplement: { label: "Study walkthrough", href: `${examplesRepository}/blob/main/media/walkthrough.mp4` },
  },
}

export const courseProjects = [preferenceExpiry, workedExamples]
