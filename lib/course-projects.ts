const expiryRepository = "https://github.com/XitoAliferis/preference-expiry"
const examplesRepository = "https://github.com/XitoAliferis/contrast-aware-worked-examples"

export const preferenceExpiry = {
  id: "preference-expiry",
  code: "CS 886",
  shortTitle: "When Does a Preference Expire?",
  term: "Fall 2026",
  paperDate: { year: 2026, month: 12 },
  course: "Topics in Language Models",
  courseSummary: "We studied how language models learn and generate text, and how to interpret and evaluate them. My talks covered finding features with sparse autoencoders and steering model outputs with activation addition.",
  title: "When Does a Preference Expire? Matched Deadline Edits Expose a Year-Blind Shortcut",
  description: "I tested four Qwen3 models on conversations that contained both a standing preference and a dated request.",
  finding: "A rule that ignored the year passed all 768 main histories. When I varied only the expiry year, Qwen3-8B in thinking mode answered all 12 questions correctly in 80.5% of 128 histories, averaged over three runs.",
  links: {
    github: expiryRepository,
    repositoryLabel: "Code and data",
    manuscript: `${expiryRepository}/blob/main/paper/paper.pdf`,
    supplement: { label: "Raw outputs", href: `${expiryRepository}/releases/tag/v1.2.0` },
  },
}

const workedExamples = {
  id: "contrast-aware-worked-examples",
  code: "CS 889",
  term: "Fall 2026",
  paperDate: { year: 2026, month: 12 },
  course: "Research Methods in HCI",
  courseSummary: "We studied experiments, interviews and usability testing. I presented Wang et al.’s smartwatch study and asked whether accepting more AI recommendations meant making better decisions. In my project talk, I demonstrated the interface for judging subreddit replies.",
  title: "Do Contrast-Aware Worked Examples Help People Apply Subreddit Rules to New Replies? A Fixed-Budget Comparison of Two Worked-Example Selection Policies",
  description: "Eleven participants learned subreddit rules from three examples chosen either for relevance and variety or also for differences between r/AskCulinary and r/Cooking.",
  finding: "On new replies, agreement with the reviewer averaged 85.4% after contrast-aware examples and 90.8% after baseline examples. The approximate 95% interval for the difference was −21.7 to +10.9 percentage points.",
  links: {
    github: examplesRepository,
    repositoryLabel: "Study materials",
    manuscript: `${examplesRepository}/blob/main/paper/paper.pdf`,
    supplement: { label: "Study walkthrough", href: `${examplesRepository}/blob/main/media/walkthrough.mp4` },
  },
}

export const courseProjects = [preferenceExpiry, workedExamples]
