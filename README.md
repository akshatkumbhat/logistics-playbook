# The Logistics IT Support Playbook

> An interactive, single-page learning app that takes a complete beginner to
> interview-ready for an **Application Support & Continuous Improvement
> Coordinator** role in supply-chain / manufacturing IT.

**🌐 Live demo: [akshatkumbhat.github.io/logistics-playbook](https://akshatkumbhat.github.io/logistics-playbook/)**

Everything you need to break into supply-chain IT support — in one place, so you
don't have to stitch it together from a dozen tabs. Nine guided modules cover
the job itself, ITIL/ITSM applied to logistics, the incident/problem/change/
request distinction, SLA mechanics, hands-on ServiceNow, the supply-chain
software stack and EDI lifecycle, continuous improvement, troubleshooting, and a
full interview-prep bank — each with content cards, interactive practice, and an
end-of-module quiz.

![The Logistics IT Support Playbook — dark theme](docs/screenshot-dark.png)

<details>
<summary>More screenshots (a module, light theme &amp; an interactive widget)</summary>

**A module — content cards & "why it matters"**

![Module view](docs/screenshot-module.png)

**Light theme**

![Light theme](docs/screenshot-light.png)

**Interactive SLA Priority Matrix**

![SLA Priority Matrix](docs/screenshot-sla.png)

</details>

---

## Table of contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Project structure](#project-structure)
- [Architecture & design decisions](#architecture--design-decisions)
- [Accessibility](#accessibility)
- [Content & sourcing](#content--sourcing)
- [Deployment](#deployment)
- [Roadmap / ideas](#roadmap--ideas)
- [Disclaimer](#disclaimer)
- [License](#license)

---

## Features

- **Guided 9-module path** with an in-session progress tracker and a persistent,
  collapsible sidebar (module completion indicators + global progress bar).
- **End-of-module quizzes** — instant right/wrong feedback, per-question
  explanations, a module score, retry, and a success moment on a passing score
  (≥ 65%, matching the ITIL Foundation bar).
- **Interactive Incident vs Problem vs Change vs Request sorter** — classify real
  logistics scenarios and get immediate reasoning.
- **Interactive SLA Priority Matrix** — a clickable P1–P4 grid revealing
  impact/urgency, response/resolution targets, and a logistics scenario per level.
- **Interactive supply-chain flow diagram** — click system nodes
  (ERP → WMS → TMS/YMS → Fleet) and EDI transactions (850, 940, 945, 856, 204,
  214) to see what each does and what commonly breaks.
- **ServiceNow PDI practice checklist** — checkable, expandable hands-on exercises.
- **Searchable glossary** and a **searchable interview question bank** with
  weak-answer / strong-answer breakdowns.
- **"Playbook Complete" screen** — overall quiz score, a screenshot-able interview
  readiness checklist, and the Month 1–4 roadmap with free resource links.
- **Polished dark & light themes** driven by a single token layer, with tasteful
  motion that respects `prefers-reduced-motion`.
- **Fully responsive** and keyboard-navigable, tuned for mobile study.

## Tech stack

| Area        | Choice                                             |
| ----------- | -------------------------------------------------- |
| Framework   | [React 19](https://react.dev)                      |
| Build tool  | [Vite 8](https://vite.dev)                         |
| Styling     | [Tailwind CSS v4](https://tailwindcss.com) (via `@tailwindcss/vite`) |
| Icons       | [lucide-react](https://lucide.dev)                 |
| Linting     | [oxlint](https://oxc.rs)                           |

No backend, no database, no authentication, and no runtime API calls — the app
is fully self-contained and builds to static assets.

## Getting started

**Prerequisites:** Node.js 20+ (developed on Node 24) and npm.

```bash
# install dependencies
npm install

# start the dev server with hot-module reload
npm run dev
# → http://localhost:5173

# type-free production build to ./dist
npm run build

# preview the production build locally
npm run preview
```

## Available scripts

| Script            | What it does                                      |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Start the Vite dev server with HMR.               |
| `npm run build`   | Build optimized static assets into `dist/`.       |
| `npm run preview` | Serve the production build locally for a smoke test. |
| `npm run lint`    | Run oxlint over the source.                       |

## Project structure

```
logistics-playbook/
├── index.html                 # App shell; sets the default `dark` theme class
├── vite.config.js             # Vite + React + Tailwind v4 plugins
├── src/
│   ├── main.jsx               # React entry point
│   ├── App.jsx                # State (theme, progress, quiz scores) + layout + routing
│   ├── index.css              # Theme tokens, motion keyframes, reduced-motion rules
│   ├── content.js             # Single source of content (modules, quizzes, glossary, …)
│   └── components/
│       ├── Sidebar.jsx        # Navigation, progress, theme toggle, reset
│       ├── Hero.jsx           # Landing / module grid
│       ├── ModuleView.jsx     # Renders a module: cards, interactive, quiz, prev/next
│       ├── Quiz.jsx           # End-of-module quiz
│       ├── Glossary.jsx       # Live-filtered glossary
│       ├── Roadmap.jsx        # Month 1–4 timeline
│       ├── Complete.jsx       # "Playbook Complete" summary screen
│       ├── Reveal.jsx         # Scroll-in animation wrapper (reduced-motion aware)
│       ├── ThemeToggle.jsx    # Dark/light control
│       └── interactive/       # The five bespoke widgets
│           ├── Sorter.jsx
│           ├── SlaMatrix.jsx
│           ├── FlowDiagram.jsx
│           ├── ServiceNowChecklist.jsx
│           └── InterviewBank.jsx
```

## Architecture & design decisions

- **Content is data, not markup.** Every fact, quiz, glossary entry, and roadmap
  step lives in [`src/content.js`](src/content.js). Components are presentational
  and render from that single source, which keeps the content auditable and easy
  to extend.
- **State is in memory, by design.** Progress, quiz answers, and completion are
  held in React state for the session only — the app intentionally uses **no
  `localStorage`/`sessionStorage`**. (Reloading resets progress; persistence
  could be added later if desired.)
- **Theming via a single token layer.** [`src/index.css`](src/index.css) defines
  semantic CSS variables (`--canvas`, `--surface`, `--fg`, `--accent`, …) that
  flip when the `dark` class is toggled on `<html>`. Components use semantic
  utilities (`bg-surface`, `text-fg`, `border-line`, …) so both themes stay in
  sync from one place.
- **Motion is subtle and optional.** Scroll-reveal, view transitions, and small
  pops are stripped automatically under `prefers-reduced-motion: reduce`.

## Accessibility

- Semantic headings and landmarks; ARIA roles on the progress bars, tablist
  (SLA matrix), and expandable controls.
- Fully keyboard-navigable with a visible focus ring.
- `prefers-reduced-motion` honored throughout.
- Contrast tuned for both dark and light themes.

## Content & sourcing

All learning content is drawn from a single research report on the coordinator
role and its cited public resources. Facts, examples, vendors, and links are used
as-is rather than invented; where the source is silent, gaps are marked in the
data rather than filled with fabricated detail. Resource links (PeopleCert,
Simplilearn, ServiceNow Developer, Coursera, edX, etc.) open in a new tab.

## Deployment

This repo auto-deploys to **GitHub Pages** on every push to `main` via
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the
site and publishes `dist/`. The live site:

> **https://akshatkumbhat.github.io/logistics-playbook/**

Because Pages serves from a project sub-path, `vite.config.js` sets
[`base`](https://vite.dev/config/shared-options.html#base) to
`/logistics-playbook/` for production builds (dev still serves from `/`).

The build output is plain static assets, so it can also be hosted on Netlify,
Vercel, Cloudflare Pages, or any static file server:

```bash
npm run build      # produces ./dist
```

## Roadmap / ideas

- Optional opt-in progress persistence.
- Printable/exportable readiness checklist (PDF).
- More scenario banks per module.

## Disclaimer

A free study aid built from public resources. **Not affiliated with, endorsed by,
or a substitute for** official ITIL® or ServiceNow® certification. All product
names, logos, and brands are property of their respective owners.

## License

Released under the [MIT License](LICENSE). Note that the third-party names,
courses, and resources referenced in the content belong to their respective
owners and are not covered by this license (see the [Disclaimer](#disclaimer)).
```
