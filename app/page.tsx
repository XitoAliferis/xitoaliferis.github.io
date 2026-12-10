import { FeaturedWork } from "@/components/featured-work"
import { Awards } from "@/components/awards"
import { Education } from "@/components/education"
import { Footer } from "@/components/footer"
import { Hero } from "@/components/hero"
import { Navigation } from "@/components/navigation"
import { Projects } from "@/components/projects"
import { Publications } from "@/components/publications"
import { Research } from "@/components/research"

export default function Home() {
  return (
    <>
      <a className="skip-nav" href="#main">
        Skip to content
      </a>
      <Navigation />
      <main id="main" tabIndex={-1}>
        <Hero />
        <FeaturedWork />
        <Education />
        <Projects />
        <Publications />
        <Research />
        <Awards />
      </main>
      <Footer />
    </>
  )
}
