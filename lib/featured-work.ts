import { preferenceExpiry } from "./course-projects"

export const featuredWork = {
  title: "When Does a Preference Expire?",
  caption: `Featured paper · ${preferenceExpiry.term}`,
  description:
    "It’s May 2021. You usually want detailed replies, but you asked for short ones through April 2020. Now change that deadline to April 2022. I tested whether four Qwen3 models would switch their answers when only the year changed.",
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
