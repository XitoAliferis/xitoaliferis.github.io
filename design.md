# OpenUI design plan

## Variant 1 — Great Lakes CV

### Resolved inputs

- Topic: Xristopher Aliferis’s professional and academic CV, centred on his Waterloo computer science MMath and Western engineering background
- Offer: A concise introduction with inspectable contributions, dates, papers, working code and a downloadable CV
- Audience: Prospective academic supervisors, visiting-research hosts and technical hiring teams
- Primary user action: Inspect one piece of evidence about his work or open his CV
- Deliverable: Production Next.js homepage and static export for the existing GitHub Pages site
- Style direction: A personal Great Lakes atlas on warm paper, navy type and freshwater blue. Precise geographic forms, compact sans-serif prose, bookish serif headings and ruled captions.
- Tonal key: Light warm paper, blue ink and lake water, with a restrained soft sea-green paper feature
- Icon policy: Only geographic points, disclosure indicators or functional navigation aids
- Proof assets: Verified Natural Earth Great Lakes image and campus coordinates, attributed Davis Centre photograph, actual paper cover, working source files, real courses, publications, award records and CV
- Motion intensity: Only deliberate interactions. Zero ambient movement. Show text and links immediately.

### Composition contract

- Use the user's eleven saved details. The map is the dominant visual, with an editorial nameplate, legible university names and selectable London and Waterloo notes. Preserve the actual projection and relative positions. Use a small genuine Davis Centre photograph and a relevant profile note together in the campus caption. Credit all photographic assets and their licences. Give the name, current thesis-based MMath, natural language processing interest, Western degree and latest award enough prominence to scan.
- Provide a small personal links column, including email, CV, GitHub and LinkedIn. Keep the navigation short and the existing hash destinations usable. Use the same shell, ink, plain links, margins and horizontal rules throughout the site, with enough space between sections. Compose for 320px as deliberately as for 1280px. Every interactive object also has a reachable, plainly labelled text control.
- Pin one actual work sample after the map. A brief excerpt of what he tested accompanies the real first-page image with a paper link, code and raw outputs. The currently highlighted paper comes from the central course research record. A new selected project can replace the sample without changing the hero. In the lower record, credit the author and describe what the evidence supports.
- Combine education, research, industry and teaching in a proportional dated timeline. Include the Miami transfer, both Canadian universities and the six positions. Pick a period to read its exact dates and contribution. A phone layout stacks the years and keeps the periods selectable. Preserve complete degree/role descriptions, course subjects and presentation summaries. Each course's Project link targets the paper in Papers and presentations.
- Projects and evidence opens with the selected Working languages matrix and direct sources at each intersection. Keep code, talk and CV evidence distinct, including group vs individual contributions. Preserve the full searchable or browsable existing projects list with every original external link. Include the seven documented intersections under five technical languages. Use everyday labels with no proficiency scores.
- Keep all papers, manuscripts, reports and talks in one section. Retain links, full titles, statuses and outcomes. Put the thesis proposal in its own lower section with proposed aims distinguished from completed work. Keep the existing community model experiments in general terms. Include Robin Cohen as the sole thesis supervisor and preserve the existing training record. Recognition and support gives amounts, team attribution and public evidence for awards. Public CV metadata, profile links, email and resume PDF remain accurate; never publish private application or transcript files.
- The website is one durable academic identity, not a particular experiment. No mock gallery controls, decorative chapter numbers, endless skill badges, fabricated events, generic big claims or unrelated animation. No third-party embeds required to view or use the page.
- Quality gates: build the production export, check normal/keyboard and phone interactions, old anchors, images and PDF sources. Inspect first viewport, timeline, evidence matrix, publications and mobile navigation. Merge the verified branch into main, push and deploy using npm run deploy, then inspect the served Pages site.

### Filled generation prompt

Create one high-concept page for Xristopher Aliferis’s professional and academic CV, centred on his Waterloo computer science MMath and Western engineering background.

## Inputs
- Topic: Xristopher Aliferis’s professional and academic CV, centred on his Waterloo computer science MMath and Western engineering background
- Offer: A concise introduction with inspectable contributions, dates, papers, working code and a downloadable CV
- Audience: Prospective academic supervisors, visiting-research hosts and technical hiring teams
- Primary user action: Inspect one piece of evidence about his work or open his CV
- Deliverable: Production Next.js homepage and static export for the existing GitHub Pages site
- Style direction: A personal Great Lakes atlas on warm paper, navy type and freshwater blue. Precise geographic forms, compact sans-serif prose, bookish serif headings and ruled captions.
- Tonal key: Light warm paper, blue ink and lake water, with a restrained soft sea-green paper feature
- Icon policy: Only geographic points, disclosure indicators or functional navigation aids
- Proof assets: Verified Natural Earth Great Lakes image and campus coordinates, attributed Davis Centre photograph, actual paper cover, working source files, real courses, publications, award records and CV
- Motion intensity: Only deliberate interactions. Zero ambient movement. Show text and links immediately.

## Objective
Design one premium, memorable page with a dominant hero and one coherent visual world derived from the topic itself.
The result should feel specific, intentional, and action-oriented when the concept calls for action, not like a generic startup or SaaS template.

Choose the strongest clear solution.
Do not collapse the concept into a simpler generic pattern just to make execution easier.

- Treat single-file execution as a packaging constraint, not a creative constraint.
Do not reduce conceptual ambition, visual specificity, interaction richness, or production quality merely because the deliverable is concise.

## Internal concept choice
Before composing, decide internally:
- one dominant hero archetype: centered / asymmetrical / immersive
- one dominant proof mode: none / embedded gesture / single artifact
- one palette driver derived from the topic
- one tonal key: light / mid / dark / topic-derived
- one motion role: none / minimal / ambient / interactive
- one icon approach: none / minimal / expressive / topic-native
- optionally one secondary accent only if it strengthens the main direction without creating a second visual world
Do not output this planning.

## Non-negotiables
- Use a strong hero-first composition.
- Headline: 3-12 words, max 3 lines.
- Supporting copy: 1-2 short sentences, concise and specific.
- CTAs are optional. If used, include at most 1 primary and 1 secondary CTA.
- If a clear next step is central to the offer or concept, include a CTA; otherwise CTA omission is allowed.
- CTA labels must be specific to the offer and action, not generic.
- Supporting highlights are optional. If used, show them only once in a single lower support cluster beneath the hero.
- Keep the hero dominant, focused, readable, and uncluttered.
- Proof is optional. Use it only if it clearly strengthens the concept.
- If no real proof assets are provided, do not invent metrics, testimonials, customer logos, screenshots, or fake UI proof.
- Prefer depth inside the hero, proof gesture, CTA behavior, support copy, or background logic rather than adding extra sections by default.

## Composition
- Choose the clearest structure for the topic; do not default to generic two-column marketing layouts.
- A top navigation bar is optional. When used, make it native to the chosen style direction and subordinate to the hero rather than a generic boxed header.
- The hero may be fully integrated rather than framed.
- The hero does not need to become a panel, dashboard, device mockup, rounded card, or floating showcase unless the topic genuinely demands that artifact.
- Build hierarchy through scale, contrast, spacing, alignment, depth, rhythm, and composition before using frames, dividers, or containers.
- Keep supporting content clearly subordinate to the hero.
- Do not interpret structural restraint as permission to flatten the concept into a generic minimal layout.
- Do not use text-on-text layering, typographic collisions, or overlapping live text as a compositional device.

## Visual system
- Build one coherent visual world derived from the topic itself.
- Let the topic drive palette, contrast, typography, spacing, geometry, motifs, materials, and motion.
- Even restrained palettes must feel intentional and specific, not generic premium-neutral.
- The background must actively contribute mood, depth, and topic logic.
- If the topic suggests a real system language, physical behavior, or interface grammar, show that directly instead of generic abstract-tech decoration.
- Treat headline typography as part of the concept, not neutral text.
- The headline may use topic-derived color, selective emphasis, multi-tone treatment, or gradient accents when they strengthen the concept and remain readable.
- Do not default the headline to neutral black, white, or near-white unless that is clearly the strongest topic-native choice.

## Background and tonal diversity
- Premium and atmospheric design may be light, mid-tone, or dark; do not default to dark.
- Choose the tonal key from the topic, offer, audience, and style direction rather than from generic cinematic or tech aesthetics.
- Contrast may come from hue, saturation, temperature, texture, density, or scale, not only darkness.

## Proof and concept expression
- Prefer the minimum visual evidence needed to make the idea feel specific, credible, and native to the topic.
- If the concept is strongest with typography, atmosphere, and one precise gesture, do that.
- If a stronger proof artifact is justified, use one legible, unified artifact rather than multiple fragmented panels.
- Proof may take the form of a signal, trace, contour, command line, path, specimen, structural mark, scene fragment, or other topic-native evidence.
- Typography itself may carry part of the concept or proof.
- When appropriate, use one precise typographic gesture—such as selective word emphasis, chromatic offset, gradient emphasis, distortion, signal breakup, or structural interruption—to make the concept feel more specific and alive.
- Prefer one strong typographic intervention over many scattered decorative effects.
- Avoid decorative pseudo-proof.
- Avoid turning simple ideas into framed showcases, dashboard fragments, floating panels, softened slabs, or generic marketing geometry.

## Icons and symbolic language
- Icons are optional.
- Use icons only when they improve scanability, recognition, navigation, proof clarity, or support-cluster legibility.
- Prefer topic-native icon logic over generic startup glyphs.
- Keep icon style consistent in stroke weight, geometry, corner logic, and detail level.
- Use icons primarily in clearly secondary roles unless a single topic-native symbol is central to the concept.
- Do not let icons compete with the hero headline, proof artifact, or CTA hierarchy.

## Support cluster
- If used, show supporting highlights only once, in a single lower cluster beneath the hero.
- Each highlight should be short, fast to scan, and clearly secondary.
- Supporting highlights may use concise icons or symbolic marks when helpful.
- Support-cluster elements may use subtle motion when it improves scanability, continuity, or atmosphere and remains clearly secondary.
- Card-like grouping is allowed only inside this lower support cluster.
- These modules may use at most one light surface treatment, such as a subtle stroke, tonal fill, or very soft shadow.
- Keep support modules uniform, non-nested, and visually subordinate.
- Do not use card-like structures in the hero, proof, CTA area, or elsewhere on the page.

## Motion
- Motion is optional.
- Use motion only when it supports hierarchy, continuity, feedback, atmosphere, or topic logic.
- Default to none, minimal, or ambient motion depending on what the concept actually needs.
- Motion may live in typography, background behavior, proof logic, support-cluster behavior, or interaction feedback.
- A single key word or short phrase may use subtle text-based motion such as glitch, flicker, jitter, scanline shift, chromatic split, text scramble, pulse, or reveal if it strengthens the concept.
- Keep motion controlled, readable, non-blocking, and subordinate to clarity.
- Avoid scrolljacking, attention-hijacking loops, and ornamental animation.
- Respect reduced-motion preferences.

## Accessibility and readability
- Preserve strong readability and clear hierarchy at all viewport sizes.
- Maintain sufficient contrast between text and background.
- Do not place essential text over busy imagery unless readability remains strong.
- Avoid cramped spacing, visual collisions, and weak focal hierarchy.
- Do not place badges, pills, annotations, stickers, or floating interface fragments over essential text.
- If the deliverable is code, use semantic HTML structure, visible focus states, keyboard-friendly interactions, and reduced-motion handling.
- When in doubt, preserve legibility over expressive overlap.

## Anti-drift rules
- Do not drift into bland corporate SaaS styling.
- Do not default to dashboard aesthetics, feature-grid thinking, boxed-section composition, or template-like modularity.
- Do not use disconnected motifs, random color choices, or interchangeable abstract-tech shapes.
- Do not use card-within-card composition, nested surfaces, floating panels, fake proof, or stock-looking UI.
- Keep one visual world, one dominant hero, and one clear structural logic.
- Do not allow text, labels, or interface elements to overlap, collide, or sit on top of one another.

## Output
Return only the final Production Next.js homepage and static export for the existing GitHub Pages site.

If the deliverable is code:
- Output a complete production-ready file or component.
- Keep dependencies minimal unless explicitly requested.
- Make it responsive.
- Keep support highlights in one lower support cluster only when used.

## Final self-check
Before returning, verify that the result keeps:
- one dominant hero
- one coherent visual world
- no invented proof
- no cardification outside the lower support cluster
- no generic SaaS drift
- no unnecessary structural fragmentation
- no nested containment
- no floating sub-surfaces
- all text clearly legible and comfortably spaced

### Output target

The existing Next.js homepage at app/page.tsx and its component and style files.
