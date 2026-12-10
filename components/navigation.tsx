"use client"

import { useRef } from "react"

const sections = [
  ["#education", "Study & work"],
  ["#projects", "Projects"],
  ["#publications", "Papers & talks"],
  ["#research-proposal", "Thesis"],
  ["#awards", "Awards"],
]

export function Navigation() {
  const menu = useRef<HTMLDetailsElement>(null)
  const closeMenu = () => {
    if (menu.current) menu.current.open = false
  }
  const links = sections.map(([href, title]) => (
    <a key={href} href={href} onClick={closeMenu}>
      {title}
    </a>
  ))

  return (
    <header className="sitebar">
      <nav className="fieldbook-shell sitebar-inner" aria-label="Main navigation">
        <a href="#home" className="wordmark" aria-label="Xristopher Aliferis, home" onClick={closeMenu}>
          X. Aliferis
        </a>
        <div className="wide-nav">{links}</div>
        <a className="cv-link" href="/Xristopher_Aliferis_Resume.pdf">
          CV <span aria-hidden="true">↗</span>
        </a>
        <details
          className="small-nav"
          ref={menu}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) closeMenu()
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              closeMenu()
              menu.current?.querySelector("summary")?.focus()
            }
          }}
        >
          <summary>Sections</summary>
          <div>{links}</div>
        </details>
      </nav>
    </header>
  )
}
