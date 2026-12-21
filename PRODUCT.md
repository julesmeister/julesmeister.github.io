# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Hiring managers and recruiters evaluating Jules Lee as a developer. They skim quickly, often on a laptop, and are deciding whether to reach out. Each project page should let them see what was built, Jules's role and the proof within a few screens, then lead to contact.

## Product Purpose
A personal portfolio for Jules Lee (Jetpack Compose, Kotlin, Flutter/FlutterFlow, Salesforce, React, Next.js, video editing). It shows selected projects, experience, education, skills, certificates, writing and contact details. Individual project pages are case studies of shipped or built apps. Success means a visitor understands a project and Jules's contribution quickly and contacts him.

## Capabilities and Constraints
- Remix + Vite + React, CSS Modules, Framer Motion, three.js; deployed to Cloudflare Pages.
- Most project pages are data-driven: a typed `{name}.project.js` rendered by `ProjectTemplate` (timeline, features, image-text and text sections). Some older pages are custom JSX with their own CSS. See PROJECT_LAYOUT_GUIDE.md.
- About 18 project routes under `app/routes/projects.*`.
- Content comes from the existing project definitions and assets. Do not invent claims, metrics or testimonials.
- Scope of the project-page redesign (confirmed): every project page, including the custom JSX ones.

## Brand Commitments
Confirmed to keep from the current look: the light green accent on a pale paper background (accent #4d742d on #f4f6f2, with the existing dark theme variant), sharp cut-corner cards with thin hairline borders, and the floating dock navigation with the "Let's connect" button. Other elements (type, layout, section structure) are open to redesign.

## Evidence on Hand
Real project definitions, screenshots and diagrams under `app/assets/` and `app/routes/projects.*`; certificates and articles elsewhere on the site.

## Product Principles
- A skimmer should get what was built, the role and the proof without scrolling through walls of screenshots.
- Content on a project page should fit laptop screen heights and avoid long empty stretches.
- Real work and real screenshots lead; chrome recedes.
