import { featuredWork } from "@/lib/featured-work"

export function FeaturedWork() {
  return (
    <section className="pinboard" id="featured-work" aria-labelledby="featured-title">
      <div className="fieldbook-shell pin-layout">
        <div className="pin-note">
          <p className="caption">{featuredWork.caption}</p>
          <h2 id="featured-title">{featuredWork.title}</h2>
          <p>{featuredWork.description}</p>
          <div className="link-line">
            {featuredWork.links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <a
          className="pinned-page"
          href={featuredWork.links[0].href}
          aria-label={`Open ${featuredWork.title}`}
        >
          <img loading="lazy" width="538" height="760" {...featuredWork.image} />
        </a>
      </div>
    </section>
  )
}
