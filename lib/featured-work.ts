import { preferenceExpiry } from "./course-projects"

export const featuredWork = {
  title: preferenceExpiry.shortTitle,
  caption: `Featured paper · ${preferenceExpiry.term}`,
  description:
    "I gave four language models a choice between short and detailed replies, then changed just the deadline. A rule that ignored the year passed all 768 main test histories. It failed when the year was the only thing I changed.",
  image: {
    src: "/work/preference-expiry.jpg",
    alt: "First page of my paper, When Does a Preference Expire?",
  },
  links: [
    { label: "Read the paper", href: preferenceExpiry.links.manuscript },
    { label: "Code and data", href: preferenceExpiry.links.github },
    preferenceExpiry.links.supplement,
  ],
}
