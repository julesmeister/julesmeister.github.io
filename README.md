# Jules Lee's Portfolio

Personal portfolio for Jules Lee, featuring selected projects, professional experience, education, skills, certificates, writing, and contact information. The site has a responsive editorial layout, project and article detail pages, and a floating navigation dock.

Visit the [live portfolio](https://julesmeister.pages.dev) or browse the source in this repository.

## Stack

- React and Remix
- Vite
- CSS Modules
- Framer Motion
- Cloudflare Pages

## Development

Requires Node.js 19.9.0 or later. Install dependencies and start the local development server:

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
```

Deploy to Cloudflare Pages with:

```bash
npm run deploy
```

## Project Layout

- `app/routes/home/` contains the homepage sections and project carousel.
- `app/routes/projects.*` contains individual project pages.
- `app/routes/articles*` contains the article index and article content.
- `app/layouts/` contains shared navigation, project, and article layouts.
- `app/components/` contains reusable interface components.
- `app/assets/` contains project media, certificates, and fonts.

### Project Styling

For projects using the shared timeline, feature, image-text, or text sections, define content and presentation in `{projectName}.project.js`. Set the `theme` colors and section `layout`/spacing options there; shared styles live in `app/components/project-template/` and `app/styles/`. Avoid copying those layout rules into a project CSS module.

Use `{projectName}.module.css` only for genuinely project-specific visuals. Custom JSX pages should import shared layout styles and add only their unique rules; `ProjectImageViewer` provides the shared interaction styles when used. See the [Project Layout Guide](PROJECT_LAYOUT_GUIDE.md) for the schema and examples.

### Technology Icons

Every technology label renders through `TechIcon` in `app/components/tech-icon/`: the home grid,
the stacking cards, the TECH STACK list on project pages, and the profile skills. One file, `tech-icons.js`, controls
all of them, so fix an icon there and every view updates.

To add or fix an icon:

1. Find the brand on [Simple Icons](https://simpleicons.org). The export name is `si` plus the
   slug with a capital first letter: Apollo GraphQL is `siApollographql`, Next.js is `siNextdotjs`.
2. Confirm the installed version has it:
   `node -e "import('simple-icons').then(m => console.log(!!m.siApollographql))"`
3. Import it in `tech-icons.js` and add the lowercase label to `byName`.
4. If no brand exists, add the lowercase label to `glyphByName` with one of the built-in glyphs:
   `code`, `components`, `server`, `sparkles`, `chart`, `stack`, `plugin`, `grid`, `file`,
   `cloud`, `database`.
5. Run `npm run build`, then check the home grid, the stacking view and the project page.

Unknown labels fall back to the `</>` code glyph. Very dark brand colors render in the text color.

The portfolio's visual direction is inspired by [Switberto III L. Silvosa](https://www.switberto.com/).

See [LICENSE](LICENSE) for licensing terms.
