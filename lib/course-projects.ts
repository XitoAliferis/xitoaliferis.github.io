const expiryRepository = "https://github.com/XitoAliferis/preference-expiry"
const examplesRepository = "https://github.com/XitoAliferis/contrast-aware-worked-examples"

export const preferenceExpiry = {
  id: "preference-expiry",
  code: "CS 886",
  shortTitle: "When Does a Preference Expire?",
  term: "Fall 2026",
  course: "Topics in Language Models",
  courseSummary: "We studied how language models are trained, how they generate text, and how to interpret and evaluate them. My two talks covered finding interpretable features with sparse autoencoders and steering model outputs with activation addition. For my project, I tested whether models recognized when a user’s temporary preference had expired.",
  title: "When Does a Preference Expire? Matched Deadline Edits Expose a Year-Blind Shortcut",
  description: "I tested four Qwen3 models on a choice between short and detailed replies. Both instructions stayed visible. Changing only the deadline could change which instruction applied.",
  finding: "A rule that ignored the year passed all 768 main histories. When only the expiry year changed, thinking-enabled Qwen3-8B got all 12 answers right in 80.5% of 128 histories, averaged over three runs.",
  links: {
    github: expiryRepository,
    manuscript: `${expiryRepository}/blob/main/paper/paper.pdf`,
    supplement: { label: "Raw outputs", href: `${expiryRepository}/releases/tag/v1.2.0` },
  },
}

const workedExamples = {
  id: "contrast-aware-worked-examples",
  code: "CS 889",
  term: "Fall 2026",
  course: "Research Methods in HCI",
  courseSummary: "We studied how to design experiments, conduct interviews, and test the usability of interactive systems. I presented Wang et al.’s study of how smartwatches explain AI recommendations and discussed whether accepting more suggestions meant making better decisions. In my project talk, I demonstrated how I tested whether worked examples help people apply subreddit rules to new replies.",
  title: "Do Contrast-Aware Worked Examples Help People Apply Subreddit Rules to New Replies? A Fixed-Budget Comparison of Two Worked-Example Selection Policies",
  description: "I compared two ways to choose three examples for learning the rules of r/AskCulinary and r/Cooking. One selected examples for relevance and variety. The other also favoured replies the communities would judge differently.",
  finding: "On new replies judged with the written rules alone, average agreement with the reviewer was 85.4% after contrast-aware examples and 90.8% after baseline examples. In this 11-person comparison, the approximate 95% interval for the difference ranged from −21.7 to +10.9 percentage points.",
  links: {
    github: examplesRepository,
    manuscript: `${examplesRepository}/blob/main/paper/paper.pdf`,
    supplement: { label: "Study walkthrough", href: `${examplesRepository}/blob/main/media/walkthrough.mp4` },
  },
}

export const courseProjects = [preferenceExpiry, workedExamples]
